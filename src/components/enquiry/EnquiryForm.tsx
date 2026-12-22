"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Copy, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button, ButtonAnchor } from "@/components/ui/Button";
import { FormField, inputClass } from "./FormField";
import { MealPicker } from "./MealPicker";
import { WhatsAppCTA } from "./WhatsAppCTA";
import { siteConfig } from "@/config/site";
import { eventTypes, guestRanges } from "@/data/events";
import { meals, menuItems } from "@/data/menu";
import { packages } from "@/data/packages";
import { buildEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { MealSelection } from "@/lib/types";
import { todayISO, validateEnquiry, type EnquiryErrors, type EnquiryValues } from "@/lib/validation";

const empty: EnquiryValues = {
  name: "", eventType: "", eventDate: "", guests: "", packageId: "", location: "", notes: "",
};

const fieldOrder: (keyof EnquiryValues)[] = [
  "name", "eventType", "eventDate", "guests", "location", "notes",
];

export function EnquiryForm() {
  const params = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  const initialEvent = params.get("event") ?? "";
  const initialPackage = params.get("package") ?? "";
  const initialMeal = meals.find((m) => m.id === params.get("meal"))?.id;
  const initialItems = (params.get("items") ?? "")
    .split(",")
    .filter((id) => initialMeal && menuItems.some((m) => m.id === id && m.meals.includes(initialMeal)));

  const [values, setValues] = useState<EnquiryValues>({
    ...empty,
    eventType: eventTypes.some((e) => e.id === initialEvent) ? initialEvent : "",
    packageId: packages.some((p) => p.id === initialPackage) || initialPackage === "custom" ? initialPackage : "",
  });
  const [mealChoice, setMealChoice] = useState<MealSelection>(initialMeal ? { [initialMeal]: initialItems } : {});
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [minDate] = useState(() => todayISO());
  const [snapshot, setSnapshot] = useState<EnquiryValues | null>(null);

  useEffect(() => {
    if (sent) bannerRef.current?.focus();
  }, [sent]);

  const set = <K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const label = (list: readonly { id: string; label: string }[], id: string) => list.find((x) => x.id === id)?.label ?? "";
  const chosenMeals = meals
    .filter((m) => mealChoice[m.id])
    .map((m) => ({
      label: m.label,
      dishes: menuItems.filter((d) => mealChoice[m.id]?.includes(d.id)).map((d) => d.name),
    }));

  const packageNameFor = (id: string) => (id === "custom" ? "Custom menu" : packages.find((p) => p.id === id)?.name);
  const chosenPackage = packageNameFor(values.packageId);

  const summaryFor = (v: EnquiryValues) =>
    buildEnquiryMessage({
      name: v.name.trim(),
      eventType: label(eventTypes, v.eventType),
      eventDate: v.eventDate,
      guests: v.guests,
      packageName: packageNameFor(v.packageId),
      meals: chosenMeals,
      location: v.location.trim(),
      notes: v.notes.trim(),
    });

  const liveSummary = useMemo(
    () => (snapshot ? summaryFor(snapshot) : ""),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [snapshot, mealChoice],
  );

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    const firstBad = fieldOrder.find((k) => found[k]);
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }
    // Opened straight from the tap, so browsers don't treat it as a pop-up.
    const url = buildWhatsAppUrl(summaryFor(values));
    if (url) window.open(url, "_blank", "noopener,noreferrer");
    setSnapshot(values);
    setSent(true);
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(liveSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  if (sent && snapshot) {
    const mailto = siteConfig.contact.email
      ? `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Catering enquiry")}&body=${encodeURIComponent(liveSummary)}`
      : null;
    return (
      <div ref={bannerRef} tabIndex={-1} role="status" className="rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-soft)] outline-none sm:p-10">
        <WhatsAppIcon className="size-10 text-leaf" />
        <h2 className="mt-4 font-display text-3xl text-charcoal">One last step: press send in WhatsApp</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          WhatsApp should have opened with your details below already written. Press the send button there and {siteConfig.name} will
          receive your enquiry. If it didn&apos;t open, tap the button below. Your date is not reserved until our team confirms it.
        </p>

        <pre className="mt-6 max-h-64 overflow-auto whitespace-pre-wrap rounded bg-ivory-deep p-4 font-sans text-sm text-charcoal">{liveSummary}</pre>

        <div className="mt-6 flex flex-wrap gap-3">
          <WhatsAppCTA message={liveSummary} label="Open WhatsApp again" variant="primary" />
          {mailto && (
            <ButtonAnchor href={mailto} variant="secondary"><Mail className="size-4" aria-hidden="true" />Email these details</ButtonAnchor>
          )}
          <Button type="button" variant="secondary" onClick={copySummary}>
            <Copy className="size-4" aria-hidden="true" />
            {copied ? "Copied" : "Copy details"}
          </Button>
        </div>
        <p className="mt-4 text-sm text-ink-soft" role="status">{copied ? "Details copied to your clipboard." : ""}</p>
        <button
          type="button"
          onClick={() => { setSent(false); setValues(empty); setMealChoice({}); setSnapshot(null); }}
          className="mt-6 text-sm font-semibold text-maroon underline underline-offset-4"
        >
          Start a new enquiry
        </button>
      </div>
    );
  }

  const err = (k: keyof EnquiryValues) => errors[k];
  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="form-note" className="space-y-8">
      {hasErrors && (
        <p role="alert" className="text-sm font-medium text-maroon">Please fix the highlighted fields below.</p>
      )}

      {chosenPackage && (
        <p className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded border border-gold/60 bg-white px-4 py-3 text-charcoal">
          <span>Package: <strong>{chosenPackage}</strong></span>
          <button type="button" onClick={() => set("packageId", "")} className="py-1 text-sm font-semibold text-maroon underline underline-offset-4">
            Remove
          </button>
        </p>
      )}

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-display text-xl text-maroon">Your event</legend>
        <FormField id="name" label="Your name" required error={err("name")} className="sm:col-span-2">
          {(a) => <input {...a} name="name" type="text" autoComplete="name" className={inputClass} value={values.name} onChange={(e) => set("name", e.target.value)} />}
        </FormField>
        <FormField id="eventType" label="Event type" required error={err("eventType")}>
          {(a) => (
            <select {...a} name="eventType" className={inputClass} value={values.eventType} onChange={(e) => set("eventType", e.target.value)}>
              <option value="">Select an event</option>
              {eventTypes.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          )}
        </FormField>
        <FormField id="eventDate" label="Event date" required error={err("eventDate")} hint="An approximate date is fine; it isn't reserved until confirmed.">
          {(a) => <input {...a} name="eventDate" type="date" min={minDate} suppressHydrationWarning className={inputClass} value={values.eventDate} onChange={(e) => set("eventDate", e.target.value)} />}
        </FormField>
        <FormField id="guests" label="Number of guests" required error={err("guests")}>
          {(a) => (
            <select {...a} name="guests" className={inputClass} value={values.guests} onChange={(e) => set("guests", e.target.value)}>
              <option value="">Select a range</option>
              {guestRanges.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          )}
        </FormField>
        <FormField id="location" label="Venue or location" required error={err("location")}>
          {(a) => <input {...a} name="location" type="text" autoComplete="off" placeholder="Hall name or city" className={inputClass} value={values.location} onChange={(e) => set("location", e.target.value)} />}
        </FormField>
      </fieldset>

      <fieldset>
        <legend className="font-display text-xl text-maroon">Meals and dishes</legend>
        <p className="mb-4 mt-1 text-sm text-ink-soft">Tick the meals you need, then tap the dishes you like. Not sure yet? Skip this and we will help you choose.</p>
        <MealPicker value={mealChoice} onChange={setMealChoice} />
      </fieldset>

      <FormField id="notes" label="Anything else?" optional error={err("notes")} hint="Timings, special dishes or dietary needs.">
        {(a) => <textarea {...a} name="notes" rows={3} className={inputClass} value={values.notes} onChange={(e) => set("notes", e.target.value)} />}
      </FormField>

      <div>
        <Button type="submit" className="w-full sm:w-auto">
          <WhatsAppIcon className="size-4" />
          Send Enquiry on WhatsApp
        </Button>
        <p id="form-note" className="mt-3 text-sm text-ink-soft">
          This opens WhatsApp with your details filled in. Nothing is sent until you press send there. See our{" "}
          <Link href="/privacy" className="text-maroon underline underline-offset-4">Privacy Policy</Link>.
        </p>
      </div>
    </form>
  );
}
