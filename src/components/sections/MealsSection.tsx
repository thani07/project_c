import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mealIcons } from "@/components/menu/mealIcons";
import { dishesFor, meals } from "@/data/menu";
import type { MealId } from "@/lib/types";

/** The dishes shown with a picture. Every other dish of the meal is named underneath. */
const highlights: Record<MealId, string[]> = {
  breakfast: ["idli-sambar", "poori", "medu-vadai", "uttapam", "rava-upma", "filter-coffee"],
  lunch: ["wedding-feast", "veg-biryani", "lemon-rice", "avial", "beans-poriyal", "payasam"],
  dinner: ["crisp-dosa", "appam", "vadai-snack", "murukku", "gulab-jamun", "assorted-sweets"],
};

/** Breakfast, lunch and dinner side by side, with every dish visible without a click. */
export function MealsSection() {
  return (
    <section id="meals" aria-labelledby="meals-title" className="scroll-mt-20 bg-ivory-deep/60 py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          id="meals-title"
          eyebrow="What we serve"
          title="Breakfast, Lunch and Dinner"
          intro="South Indian dishes for every time of the day. Choose a meal to see its full menu."
        />
        <ul className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-6">
          {meals.map((meal, i) => {
            const Icon = mealIcons[meal.id];
            const dishIds = highlights[meal.id];
            const dishes = dishesFor(meal.id);
            const shown = dishIds.flatMap((id) => dishes.find((d) => d.id === id) ?? []);
            const others = dishes.filter((d) => !dishIds.includes(d.id));
            const href = `/menu?meal=${meal.id}#dishes`;
            return (
              <Reveal as="li" key={meal.id} delay={i * 80} className="flex">
                <article className="flex w-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-ivory shadow-[var(--shadow-lift)]">
                  <Link href={href} className="img-zoom relative block aspect-[16/11] overflow-hidden bg-charcoal text-ivory" data-on-dark>
                    <Photo name={meal.cover} sizes="(min-width:1024px) 33vw, 100vw" />
                    <span className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/35 to-transparent" />
                    <span className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-3">
                      <h3 className="flex items-center gap-3 font-display text-3xl font-semibold sm:text-4xl">
                        <Icon className="size-8 text-gold" strokeWidth={1.6} aria-hidden="true" />
                        {meal.label}
                      </h3>
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-gold px-3 py-1 text-xs font-semibold text-charcoal">{dishes.length} dishes</span>
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-5">
                      {shown.map((d) => (
                        <li key={d.id}>
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-ivory-deep">
                            {d.image && <Photo name={d.image} sizes="(min-width:1024px) 15vw, 45vw" />}
                          </div>
                          <p className="mt-2 text-sm font-semibold leading-snug text-charcoal">{d.name}</p>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex-1 border-t border-line pt-4">
                      <p className="text-sm font-semibold text-maroon">Also on the {meal.label.toLowerCase()} menu</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{others.map((d) => d.name).join(", ")}</p>
                    </div>
                    <ButtonLink href={href} className="mt-6 w-full">See {meal.label} Menu</ButtonLink>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
