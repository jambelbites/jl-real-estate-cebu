import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/data/site";

export const runtime = "nodejs";

const fieldLimits = {
  name: 120,
  email: 254,
  phone: 40,
  propertyType: 80,
  message: 3000,
} as const;
const allowedPropertyTypes = new Set([
  "House & Lot",
  "Condominium",
  "Townhouse",
  "Residential Lots",
  "Not sure yet",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (contentLength > 10_000) {
    return NextResponse.json({ error: "Your inquiry is too long." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid inquiry." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return NextResponse.json({ error: "Please submit a valid inquiry." }, { status: 400 });
  }

  if (typeof payload.company === "string" && payload.company.trim()) {
    return NextResponse.json({ error: "Unable to process this inquiry." }, { status: 400 });
  }

  const fields = Object.keys(fieldLimits) as Array<keyof typeof fieldLimits>;
  const values = Object.fromEntries(
    fields.map((field) => [
      field,
      typeof payload[field] === "string" ? payload[field].trim() : "",
    ]),
  ) as Record<(typeof fields)[number], string>;

  if (
    fields.some(
      (field) => !values[field] || values[field].length > fieldLimits[field],
    ) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ||
    !allowedPropertyTypes.has(values.propertyType)
  ) {
    return NextResponse.json(
      { error: "Please check the required fields and try again." },
      { status: 400 },
    );
  }

  const sender = process.env.GMAIL_USER;
  const appPassword = process.env.GMAIL_APP_PASSWORD;
  if (!sender || !appPassword) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet. Please email jl.realestate.cebu@gmail.com directly.",
      },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: sender, pass: appPassword },
  });

  try {
    const result = await transporter.sendMail({
      from: { name: "John Loyd Cañete — Property Inquiry", address: sender },
      to: siteConfig.contact.email,
      replyTo: values.email,
      subject: `Website property inquiry from ${values.name.replace(/[\r\n]/g, " ")}`,
      text: [
        "New property inquiry from the website",
        "",
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Contact number: ${values.phone}`,
        `Preferred property type: ${values.propertyType}`,
        "",
        "Message:",
        values.message,
      ].join("\n"),
    });

    const accepted = result.accepted.some(
      (address) => address.toLowerCase() === siteConfig.contact.email.toLowerCase(),
    );
    if (!accepted) {
      throw new Error("Gmail did not accept the inquiry recipient.");
    }

    return NextResponse.json({ message: "Your inquiry was sent successfully." });
  } catch (error) {
    console.error(
      "Inquiry email delivery failed:",
      error instanceof Error ? error.message : "Unknown mail delivery error",
    );
    return NextResponse.json(
      { error: "We could not send your inquiry. Please try again or email us directly." },
      { status: 502 },
    );
  }
}
