import type { CateringService } from "@/lib/types";
import type { ImageKey } from "./images";

type Service = Omit<CateringService, "image"> & { image: ImageKey };

/** Descriptions are editable marketing copy, not verified operational claims. */
export const services: Service[] = [
  {
    id: "weddings",
    title: "Wedding Catering",
    eventType: "wedding",
    summary: "Muhurtham breakfast to the grand banana-leaf feast, planned around your ceremony timings.",
    detail:
      "A wedding menu follows the rhythm of the day: a tiffin spread before the muhurtham, a leaf-served lunch with the full progression of rice, sambar, rasam, kootu, poriyal and payasam, and an evening snack counter. Menus are discussed with you course by course.",
    highlights: ["Muhurtham tiffin and lunch", "Traditional leaf service", "Sweets and payasam courses"],
    image: "wedding-stage",
  },
  {
    id: "receptions",
    title: "Reception Catering",
    eventType: "reception",
    summary: "Live counters and a buffet of regional favourites for an evening that flows.",
    detail:
      "Receptions suit a more relaxed format: live dosa and snack counters, a plated or buffet dinner and a dessert station. We can balance classic South Indian dishes with lighter options for a mixed guest list.",
    highlights: ["Live counter options", "Buffet or plated dinner", "Dessert stations"],
    image: "reception-table",
  },
  {
    id: "family",
    title: "Family Functions",
    eventType: "family",
    summary: "Birthdays, housewarmings, engagements and festival gatherings, served the way home tastes.",
    detail:
      "For gatherings where everyone sits down together, a full traditional meal is hard to beat. We can scale a leaf-served menu to the size of your family and the space you have.",
    highlights: ["Full traditional meals", "Scaled to your space", "Vegetarian-first menus"],
    image: "banana-leaf-meal",
  },
  {
    id: "corporate",
    title: "Corporate and Bulk Booking",
    eventType: "corporate",
    summary: "Office lunches, celebrations and large orders, served as a buffet or packed.",
    detail:
      "For a working lunch, a team celebration, a community event or annadhanam, we can plan a South Indian breakfast, lunch or dinner as a buffet or as packed meals. Quantities and availability are confirmed per request.",
    highlights: ["Buffet or packed meals", "Breakfast, lunch or dinner", "Large-quantity cooking"],
    image: "corporate-buffet",
  },
];

export const homeServices: { id: string; title: string; text: string; image: ImageKey; eventType: string }[] = [
  {
    id: "weddings",
    title: "Wedding Catering",
    text: "From the muhurtham tiffin to the grand leaf-served feast, menus planned course by course around your ceremony.",
    image: "wedding-stage",
    eventType: "wedding",
  },
  {
    id: "receptions",
    title: "Reception Catering",
    text: "Live counters, a generous buffet and dessert stations for an evening of good food and conversation.",
    image: "reception-table",
    eventType: "reception",
  },
  {
    id: "family",
    title: "Family Functions",
    text: "Housewarmings, birthdays and festival gatherings, served the way a family meal should taste.",
    image: "banana-leaf-meal",
    eventType: "family",
  },
  {
    id: "corporate",
    title: "Corporate and Bulk Booking",
    text: "Reliable, well-timed South Indian meals for office celebrations, training days and large gatherings.",
    image: "corporate-buffet",
    eventType: "corporate",
  },
];
