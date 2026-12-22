import type { EventType } from "@/lib/types";

export const eventTypes: EventType[] = [
  { id: "wedding", label: "Wedding" },
  { id: "reception", label: "Reception" },
  { id: "family", label: "Family function" },
  { id: "corporate", label: "Corporate and bulk booking" },
];

export const guestRanges = ["Under 100", "100–250", "250–500", "500+"] as const;
