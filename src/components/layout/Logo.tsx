import Image from "next/image";
import Link from "next/link";
import emblem from "../../../public/brand/emblem.png";
import { cn } from "@/lib/cn";

/** Peacock and vel emblem with the business name beside it. `tone="light"` is the larger version for dark backgrounds. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <Link
      href="/"
      aria-label="SR Catering, home"
      className={cn("inline-flex shrink-0 items-center", light ? "gap-5" : "gap-3 max-[374px]:gap-2", className)}
    >
      <Image
        src={emblem}
        alt=""
        sizes={light ? "160px" : "84px"}
        quality={85}
        loading={light ? "lazy" : "eager"}
        className={cn("w-auto", light ? "h-28" : "h-14 max-[374px]:h-11 lg:h-16")}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-semibold tracking-tight",
            light ? "text-[2.25rem] text-ivory" : "text-[1.65rem] text-maroon",
          )}
        >
          SR
        </span>
        <span
          className={cn(
            "mt-1 font-semibold uppercase",
            light ? "text-xs tracking-[0.42em] text-gold" : "text-[0.625rem] tracking-[0.42em] text-gold-deep max-[374px]:tracking-[0.2em]",
          )}
        >
          Catering
        </span>
      </span>
    </Link>
  );
}
