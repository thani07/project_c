"use client";

import { Check } from "lucide-react";
import { courses, dishesFor, meals } from "@/data/menu";
import type { Dispatch, SetStateAction } from "react";
import { cn } from "@/lib/cn";
import type { MealId, MealSelection } from "@/lib/types";

/** Tick the meals you need, then tap dishes for each one. Everything here is optional. */
export function MealPicker({ value, onChange }: { value: MealSelection; onChange: Dispatch<SetStateAction<MealSelection>> }) {
  const toggleMeal = (id: MealId) => {
    onChange((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = [];
      return next;
    });
  };
  const toggleDish = (meal: MealId, dish: string) => {
    onChange((prev) => {
      const list = prev[meal] ?? [];
      return { ...prev, [meal]: list.includes(dish) ? list.filter((d) => d !== dish) : [...list, dish] };
    });
  };

  return (
    <div>
      <div role="group" aria-label="Meals needed" className="grid gap-3 sm:grid-cols-3">
        {meals.map((m) => (
          <label
            key={m.id}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-[3px] border bg-white px-4 py-3 text-base font-semibold text-charcoal",
              value[m.id] ? "border-maroon" : "border-line hover:border-maroon",
            )}
          >
            <input type="checkbox" checked={Boolean(value[m.id])} onChange={() => toggleMeal(m.id)} className="size-5 accent-maroon" />
            {m.label}
          </label>
        ))}
      </div>

      {meals.filter((m) => value[m.id]).map((m) => {
        const chosen = value[m.id] ?? [];
        const dishes = dishesFor(m.id);
        return (
          <section key={m.id} aria-label={`${m.label} dishes`} className="mt-5 rounded-[var(--radius-card)] border border-line bg-white/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg text-maroon">{m.label} dishes</h3>
              <p className="text-sm text-ink-soft">{chosen.length ? `${chosen.length} selected` : "Tap the dishes you like"}</p>
            </div>
            {courses.map((c) => {
              const items = dishes.filter((d) => d.course === c.id);
              if (!items.length) return null;
              return (
                <div key={c.id} role="group" aria-label={`${m.label}: ${c.label}`} className="mt-4">
                  <p className="text-sm font-semibold text-charcoal">{c.label}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {items.map((d) => {
                      const on = chosen.includes(d.id);
                      return (
                        <button
                          key={d.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleDish(m.id, d.id)}
                          className={cn(
                            "inline-flex min-h-11 items-center gap-1.5 rounded-[3px] border px-3 text-sm transition-colors",
                            on ? "border-leaf bg-leaf text-ivory" : "border-line bg-white text-charcoal hover:border-leaf",
                          )}
                        >
                          {on && <Check className="size-4" aria-hidden="true" />}
                          {d.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}
