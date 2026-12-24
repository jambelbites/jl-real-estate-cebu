import { siteConfig } from "@/data/site";

const socialLinks = [
  ["Facebook", siteConfig.contact.facebook],
  ["Messenger", siteConfig.contact.messenger],
  ["WhatsApp", siteConfig.contact.whatsapp],
] as const;

export default function Footer() {
  return (
    <footer className="site-footer">
      <a className="wordmark" href="#home">
        {siteConfig.brand}
      </a>
      <p>
        {siteConfig.role} · {siteConfig.location}
        <br />
        Affiliated with {siteConfig.affiliation}
      </p>
      <p className="footer-disclaimer">
        Prices, availability, and property details may change. Please confirm current information
        directly with John Loyd.
      </p>
      <div className="footer-socials" aria-label="Social media">
        {socialLinks.some(([, href]) => href) ? (
          socialLinks.map(
            ([label, href]) =>
              href && (
                <a href={href} key={label} target="_blank" rel="noreferrer">
                  {label}
                </a>
              ),
          )
        ) : (
          <span>Social links to be added</span>
        )}
      </div>
      <span className="copyright">© {new Date().getFullYear()} {siteConfig.name}</span>
    </footer>
  );
}
