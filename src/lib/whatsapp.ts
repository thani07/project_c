import { siteConfig } from "@/config/site";

/** Digits only, no leading zeros or "+", as wa.me requires. */
export function normaliseWhatsAppNumber(raw: string): string {
  return raw.replace(/\D/g, "").replace(/^0+/, "");
}

export function isWhatsAppConfigured(number: string = siteConfig.contact.whatsappNumber): boolean {
  const n = normaliseWhatsAppNumber(number);
  return n.length >= 8 && n.length <= 15;
}

/**
 * Builds a https://wa.me/<number>?text=<encoded> URL.
 * Returns null when no WhatsApp number is configured, so callers can hide the action
 * instead of sending enquiries to an arbitrary contact.
 */
export function buildWhatsAppUrl(message: string, number: string = siteConfig.contact.whatsappNumber): string | null {
  if (!isWhatsAppConfigured(number)) return null;
  return `https://wa.me/${normaliseWhatsAppNumber(number)}?text=${encodeURIComponent(message)}`;
}

/** First message for a visitor who taps WhatsApp without filling in the form, based on the page they are on. */
export function infoMessage(pathname: string): string {
  const topic: Record<string, string> = {
    "/menu": "your breakfast, lunch and dinner menu",
    "/services": "your catering services",
    "/gallery": "the food and events in your gallery",
  };
  return `Hello ${siteConfig.name}, can I get more info on ${topic[pathname] ?? "your catering"}?`;
}

/** "2027-01-22" becomes "22 January 2027", so day and month can't be mixed up. */
function readableDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export interface EnquirySummaryInput {
  name?: string;
  eventType?: string;
  eventDate?: string;
  guests?: string;
  packageName?: string;
  /** One entry per meal, with the dish names picked for it. */
  meals?: { label: string; dishes: string[] }[];
  location?: string;
  notes?: string;
}

export function buildEnquiryMessage(i: EnquirySummaryInput): string {
  const fields = [
    i.name && `Name: ${i.name}`,
    i.eventType && `Event: ${i.eventType}`,
    i.eventDate && `Date: ${readableDate(i.eventDate)}`,
    i.guests && `Guests: ${i.guests}`,
    i.packageName && `Package: ${i.packageName}`,
    ...(i.meals ?? []).map((m) => `${m.label}: ${m.dishes.length ? m.dishes.join(", ") : "dishes to be discussed"}`),
    i.location && `Venue / location: ${i.location}`,
    i.notes && `Notes: ${i.notes}`,
  ].filter(Boolean);
  const intro = `Hello ${siteConfig.name}, I would like to enquire about catering.`;
  return fields.length ? `${intro}\n\n${fields.join("\n")}` : intro;
}
