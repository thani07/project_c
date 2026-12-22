import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Ornament } from "@/components/ui/SectionHeading";
import { mealIcons } from "@/components/menu/mealIcons";
import { meals } from "@/data/menu";
import { enquiryHref } from "@/lib/enquiry";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-charcoal text-ivory" data-on-dark>
      <div className="absolute inset-0 -z-10">
        {/* Mobile: photo on top, copy on solid charcoal below. Desktop: photo on the right, fading into the copy. */}
        <div className="absolute inset-x-0 top-0 h-[24rem] sm:h-[30rem] lg:inset-y-0 lg:left-[34%] lg:h-auto">
          <Photo name="hero-feast" sizes="(min-width:1024px) 66vw, 100vw" preload quality={85} focal="62% 50%" />
          <div className="absolute -inset-0.5 bg-gradient-to-t from-charcoal from-[1%] via-charcoal/20 via-40% to-transparent lg:bg-gradient-to-r lg:via-charcoal/15 lg:via-35%" />
        </div>
      </div>

      <div className="container-page flex flex-col pb-12 pt-[20rem] sm:pb-16 sm:pt-[26rem] lg:min-h-[42rem] lg:justify-center lg:py-20">
        <div className="max-w-2xl lg:max-w-[34rem]">
          <p className="eyebrow !text-gold">South Indian Catering</p>
          <h1
            id="hero-title"
            className="mt-5 font-display text-[2.75rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4rem]"
          >
            Every Feast Begins with <span className="italic text-gold">Tradition.</span>
          </h1>
          <Ornament className="my-7 w-44" />
          <p className="max-w-lg text-lg leading-relaxed text-ivory/90 sm:text-xl">
            Authentic South Indian flavours, lovingly prepared for your most memorable celebrations.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href="/menu" variant="light">Explore Our Menu</ButtonLink>
            <ButtonLink href={enquiryHref()} variant="outline-light">Plan Your Event</ButtonLink>
          </div>
          <ul className="mt-9 grid grid-cols-3 gap-2 border-t border-gold/50 pt-6 sm:gap-4" aria-label="Menus by meal">
            {meals.map((m) => {
              const Icon = mealIcons[m.id];
              return (
                <li key={m.id}>
                  <Link
                    href={`/menu?meal=${m.id}#dishes`}
                    className="flex flex-col items-center gap-1.5 rounded-[var(--radius-card)] border border-gold bg-gold px-2 py-3 text-center font-semibold text-charcoal transition-colors hover:border-ivory hover:bg-ivory sm:flex-row sm:justify-center sm:gap-2.5"
                  >
                    <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                    <span className="font-display text-base sm:text-lg">{m.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
