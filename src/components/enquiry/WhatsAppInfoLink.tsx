"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { buildWhatsAppUrl, infoMessage } from "@/lib/whatsapp";

/** WhatsApp logo that opens a chat with a "can I get more info on ..." message for the current page. */
export function WhatsAppInfoLink() {
  const href = buildWhatsAppUrl(infoMessage(usePathname()));
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="inline-flex size-10 shrink-0 items-center justify-center text-[#25d366] transition-colors hover:text-[#6be59a]"
    >
      <WhatsAppIcon className="size-5" />
    </a>
  );
}
