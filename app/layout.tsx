import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/data/site";
import "./globals.css";

const description =
  "Discover your ideal property in Cebu with John Loyd Cañete, a real estate professional affiliated with Filipino Homes.";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "John Loyd Cañete | Real Estate Agent in Cebu, Philippines",
  description,
  keywords: [
    "Real Estate Agent Cebu",
    "Properties for Sale Cebu",
    "House and Lot Cebu",
    "Condominium Cebu",
    "Cebu Real Estate",
    "Filipino Homes",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: "John Loyd Cañete | Real Estate Agent in Cebu, Philippines",
    description,
    type: "website",
    locale: "en_PH",
    images: [{ url: "/images/hero-architecture.png", alt: "Architecture in Cebu" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "John Loyd Cañete | Real Estate Agent in Cebu, Philippines",
    description,
    images: ["/images/hero-architecture.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F2EB",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ivory text-charcoal antialiased">{children}</body>
    </html>
  );
}
