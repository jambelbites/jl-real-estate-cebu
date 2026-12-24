import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function FloatingMessenger() {
  const configured = Boolean(siteConfig.contact.messenger);

  return (
    <a
      className="floating-messenger"
      href={siteConfig.contact.messenger || "#contact"}
      target={configured ? "_blank" : undefined}
      rel={configured ? "noreferrer" : undefined}
      aria-label={configured ? `Contact ${siteConfig.name} on Messenger` : "Go to contact details"}
      title={configured ? `Message ${siteConfig.name} on Messenger` : "Configure Messenger in data/site.ts"}
    >
      <MessageCircle size={21} aria-hidden="true" />
    </a>
  );
}
