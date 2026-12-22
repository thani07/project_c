export interface EnquiryValues {
  name: string;
  eventType: string;
  eventDate: string;
  guests: string;
  packageId: string;
  location: string;
  notes: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

function todayISO(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function validateEnquiry(v: EnquiryValues, now = new Date()): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!v.eventType) e.eventType = "Please choose an event type.";
  if (!v.eventDate) e.eventDate = "Please choose your event date.";
  else if (v.eventDate < todayISO(now)) e.eventDate = "The event date can't be in the past.";
  if (!v.guests) e.guests = "Please choose an approximate guest count.";
  if (v.location.trim().length < 3) e.location = "Please tell us the venue or city.";
  if (v.notes.length > 1500) e.notes = "Please keep this under 1500 characters.";
  return e;
}

export { todayISO };
