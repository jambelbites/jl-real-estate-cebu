import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-visual" aria-hidden="true">
        <Image
          className="hero-image"
          src="/images/hero-architecture.png"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-image-shade" />
      </div>
      <div className="hero-copy section-shell">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            {siteConfig.role} · {siteConfig.location}
          </p>
          <h1 id="hero-title">
            Find Your Place.
            <br />
            <em>Build Your Future.</em>
          </h1>
          <p className="hero-description">
            Helping you find the right property, make confident decisions, and turn your dream of
            owning a home into reality.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#properties">
              Explore properties <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#contact">
              Contact me <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="affiliation-line">
            Proudly affiliated with <strong>{siteConfig.affiliation}</strong>
          </p>
        </Reveal>
      </div>
      <a className="hero-scroll" href="#properties" aria-label="Scroll to properties">
        <span>Scroll to discover</span>
        <ArrowDownRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
