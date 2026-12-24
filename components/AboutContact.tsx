"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Facebook, Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import Reveal from "@/components/Reveal";

const socials = [
  { label: "Facebook", href: siteConfig.contact.facebook, Icon: Facebook },
  { label: "Messenger", href: siteConfig.contact.messenger, Icon: MessageCircle },
  { label: "WhatsApp", href: siteConfig.contact.whatsapp, Icon: MessageCircle },
];

export default function AboutContact() {
  const [formNotice, setFormNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || isSubmitting) return;

    setIsSubmitting(true);
    setFormNotice("Sending your inquiry…");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result: { message?: string; error?: string } = await response.json();
      if (!response.ok) {
        setFormNotice(result.error ?? "Your inquiry could not be sent. Please try again.");
        return;
      }

      form.reset();
      setFormNotice(result.message ?? "Your inquiry was sent successfully.");
    } catch {
      setFormNotice("Unable to reach the inquiry service. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="about-contact section-shell" id="about" aria-labelledby="about-title">
      <div className="about-top">
        <Reveal className="portrait-frame">
          <Image
            src="/images/agent-portrait.jpg"
            alt="John Loyd Cañete, real estate professional affiliated with Filipino Homes"
            fill
            sizes="(max-width: 760px) 100vw, 36vw"
          />
          <span className="portrait-note">John Loyd Cañete · Filipino Homes</span>
        </Reveal>
        <Reveal className="about-copy" delay={0.08}>
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Your real estate partner
          </p>
          <h2 id="about-title">
            More Than Just Finding a Property.
            <br />
            <em>Finding Your Place.</em>
          </h2>
          <p className="about-description">
            Hi, I&apos;m John Loyd Cañete, a real estate agent affiliated with Filipino Homes, helping
            individuals and families discover property opportunities in Cebu and beyond. My goal
            is to make your property journey simple, informed, and worthwhile.
          </p>
          <div className="about-meta">
            <span>{siteConfig.location}</span>
            <span>{siteConfig.affiliation}</span>
          </div>
          <ul className="service-list">
            <li>Guidance for home buyers</li>
            <li>Property search and viewings</li>
            <li>Clear, informed next steps</li>
          </ul>
          <div className="review-list" aria-label="Client reviews">
            {testimonials.length ? (
              testimonials.map((testimonial) => (
                <blockquote className="review-card" key={testimonial.name}>
                  <p>“{testimonial.quote}”</p>
                  <cite>{testimonial.name}</cite>
                </blockquote>
              ))
            ) : (
              <div className="review-placeholder">
                <p className="review-kicker">Client feedback · placeholder</p>
                <p>Genuine reviews will be added here when shared with permission.</p>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      <div className="contact-panel" id="contact">
        <Reveal className="contact-copy">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Start a conversation
          </p>
          <h2>Let&apos;s Find Your <em>Dream Property.</em></h2>
          <p className="contact-intro">
            Share what you&apos;re looking for, or reach John Loyd through a configured contact channel.
          </p>
          <div className="contact-methods">
            <p>
              <Phone size={15} aria-hidden="true" />
              {siteConfig.contact.phone ? (
                <a href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`}>
                  {siteConfig.contact.phone}
                </a>
              ) : (
                <span>Phone details to be added</span>
              )}
            </p>
            <p>
              <Mail size={15} aria-hidden="true" />
              {siteConfig.contact.email ? (
                <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
              ) : (
                <span>Email address to be added</span>
              )}
            </p>
          </div>
          <div className="social-links" aria-label="Social contact links">
            {socials.map(({ label, href, Icon }) =>
              href ? (
                <a href={href} key={label} target="_blank" rel="noreferrer">
                  <Icon size={15} aria-hidden="true" /> {label}
                </a>
              ) : (
                <span className="social-unconfigured" key={label} title={`${label} link not configured`}>
                  <Icon size={15} aria-hidden="true" /> {label}
                </span>
              ),
            )}
          </div>
          <a
            className="messenger-link"
            href={siteConfig.contact.messenger || "#contact-form"}
            target={siteConfig.contact.messenger ? "_blank" : undefined}
            rel={siteConfig.contact.messenger ? "noreferrer" : undefined}
          >
            <MessageCircle size={17} aria-hidden="true" />
            {siteConfig.contact.messenger ? "Message on Messenger" : "Messenger link to be configured"}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal className="inquiry-wrap" delay={0.08}>
          <p className="form-heading">Tell me what you have in mind</p>
          <form className="inquiry-form" id="contact-form" onSubmit={handleSubmit}>
            <label className="form-honeypot" aria-hidden="true">
              <span>Leave this field empty</span>
              <input name="company" type="text" tabIndex={-1} autoComplete="off" />
            </label>
            <label>
              <span>Name</span>
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              <span>Contact number</span>
              <input name="phone" type="tel" autoComplete="tel" required />
            </label>
            <label>
              <span>Preferred property type</span>
              <select name="propertyType" defaultValue="" required>
                <option value="" disabled>
                  Choose one
                </option>
                <option>House &amp; Lot</option>
                <option>Condominium</option>
                <option>Townhouse</option>
                <option>Residential Lots</option>
                <option>Not sure yet</option>
              </select>
            </label>
            <label className="message-field">
              <span>Message</span>
              <textarea name="message" rows={3} required />
            </label>
            <button className="button button-dark form-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send an inquiry"}
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <p className="form-disclaimer">
              Your inquiry will be emailed to {siteConfig.contact.email}.
            </p>
            <p className="form-notice" role="status" aria-live="polite">
              {formNotice}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
