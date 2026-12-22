import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ButtonAnchor } from "@/components/ui/Button";
import { buildWhatsAppUrl, infoMessage } from "@/lib/whatsapp";

/**
 * Renders nothing until a WhatsApp number is set in src/config/site.ts, so
 * enquiries are never routed to a number we invented.
 */
export function WhatsAppCTA({
  message = infoMessage("/"),
  label = "Chat on WhatsApp",
  variant = "secondary",
  className,
}: {
  message?: string;
  label?: string;
  variant?: "primary" | "secondary" | "light" | "outline-light";
  className?: string;
}) {
  const href = buildWhatsAppUrl(message);
  if (!href) return null;
  return (
    <ButtonAnchor href={href} target="_blank" rel="noopener noreferrer" variant={variant} className={className}>
      <WhatsAppIcon className="size-4" />
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </ButtonAnchor>
  );
}
