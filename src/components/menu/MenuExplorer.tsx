"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { DietMark, MenuCard } from "./MenuCard";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { courses, dishesFor, meals } from "@/data/menu";
import { cn } from "@/lib/cn";
import { enquiryHref } from "@/lib/enquiry";
import type { Meal, MealId } from "@/lib/types";

/** Pick a meal, then see its dishes grouped by course. The choice lives in ?meal= so it can be linked to;
 *  add #dishes to open at the dishes instead of the meal photos. */
export function MenuExplorer() {
  // The fallback is the real menu, so the dishes (and the #dishes target) are in the page before any script runs.
  return (
    <Suspense fallback={<MealMenu meal={meals[0]} />}>
      <MealMenuFromUrl />
    </Suspense>
  );
}

function MealMenuFromUrl() {
  const params = useSearchParams();
  return <MealMenu meal={meals.find((m) => m.id === params.get("meal")) ?? meals[0]} />;
}

function MealMenu({ meal }: { meal: Meal }) {
  const dishesRef = useRef<HTMLHeadingElement>(null);
  const dishes = dishesFor(meal.id);
  const groups = courses
    .map((c) => {
      const items = dishes.filter((d) => d.course === c.id);
      return { ...c, photographed: items.filter((d) => d.image), listed: items.filter((d) => !d.image) };
    })
    .filter((g) => g.photographed.length + g.listed.length > 0);

  // Hold the #dishes position when the menu for the chosen meal replaces the first render.
  useEffect(() => {
    if (window.location.hash === "#dishes") dishesRef.current?.scrollIntoView();
  }, []);

  const choose = (id: MealId) => {
    window.history.replaceState(null, "", `?meal=${id}`);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    dishesRef.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div>
      <h2 className="text-center font-display text-3xl text-charcoal sm:text-4xl">Which meal are you planning?</h2>
      <p className="mt-3 text-center text-base text-ink-soft sm:text-lg">Tap a photo to see its dishes.</p>
      <div role="group" aria-label="Choose a meal" className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-5">
        {meals.map((m) => {
          const active = m.id === meal.id;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => choose(m.id)}
              className={cn(
                "img-zoom relative isolate h-36 overflow-hidden rounded-[var(--radius-card)] bg-charcoal text-left text-ivory shadow-[var(--shadow-lift)] sm:h-72 lg:h-80",
                active && "outline-4 outline-offset-4 outline-maroon",
              )}
            >
              <Photo name={m.cover} sizes="(min-width:640px) 33vw, 100vw" />
              <span className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/45 to-charcoal/5" />
              <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5 sm:flex-col sm:items-stretch sm:gap-4">
                <span>
                  <span className="block font-display text-3xl font-semibold lg:text-4xl">{m.label}</span>
                  <span className="mt-1 block text-sm text-ivory/90">{dishesFor(m.id).length} dishes</span>
                </span>
                <span
                  className={cn(
                    "flex shrink-0 items-center justify-center gap-2 rounded-[3px] px-4 py-2.5 text-sm font-semibold",
                    active ? "bg-maroon text-ivory" : "bg-ivory text-maroon",
                  )}
                >
                  {active && <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />}
                  {active ? "Showing now" : "View dishes"}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        Showing {dishes.length} {meal.label.toLowerCase()} dishes
      </p>
      <div className="pt-14 sm:pt-16">
        <h2 ref={dishesRef} id="dishes" className="font-display text-4xl font-semibold text-charcoal sm:text-5xl">{meal.label} dishes</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{meal.intro}</p>
      </div>

      <div className="mt-10 space-y-16">
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`course-${g.id}`}>
            <h3 id={`course-${g.id}`} className="mb-8 border-b border-line pb-3 font-display text-2xl text-maroon sm:text-3xl">
              {g.label}
            </h3>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {g.photographed.map((item) => (
                <li key={item.id}>
                  <MenuCard item={item} meal={meal.id} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                </li>
              ))}
            </ul>
            {g.listed.length > 0 && (
              <div className={cn(g.photographed.length > 0 && "mt-12")}>
                {g.photographed.length > 0 && <h4 className="eyebrow">Also available</h4>}
                <ul className="mt-3 grid gap-x-10 md:grid-cols-2">
                  {g.listed.map((item) => (
                    <li key={item.id} className="flex items-start gap-4 border-b border-line py-5">
                      <span className="pt-1"><DietMark diet={item.diet} /></span>
                      <div className="flex-1">
                        <p className="font-display text-lg text-charcoal">{item.name}</p>
                        <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                        <Link
                          href={enquiryHref({ meal: meal.id, items: [item.id] })}
                          className="mt-3 inline-block border-b border-gold pb-0.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-maroon hover:border-maroon"
                        >
                          Enquire<span className="sr-only"> about {item.name}</span>
                        </Link>
                      </div>
                      {item.samplePrice && (
                        <p className="shrink-0 pt-1 text-right text-sm font-semibold text-maroon">
                          ₹{item.samplePrice}
                          <span className="block text-[0.625rem] font-normal uppercase tracking-wider text-ink-soft">sample</span>
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="mt-16 border-t border-line pt-10 text-center">
        <p className="font-display text-2xl text-charcoal">See another meal</p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          {meals.filter((m) => m.id !== meal.id).map((m) => (
            <Button key={m.id} type="button" variant="secondary" onClick={() => choose(m.id)}>{m.label} dishes</Button>
          ))}
        </div>
      </div>
    </div>
  );
}
