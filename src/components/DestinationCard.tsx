import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CatalogCountry } from "@/lib/catalog";

type Props = {
  destination: CatalogCountry;
  size?: "default" | "compact";
  /** Position in a ranked list — shows a small numbered badge. */
  rank?: number;
};

export default function DestinationCard({
  destination: d,
  size = "default",
  rank,
}: Props) {
  return (
    <Link
      href={`/destinations/${d.slug}/`}
      className={`group relative flex h-full flex-col rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-900/20 hover:shadow-[0_24px_60px_-24px_rgba(22,48,94,0.35)] ${
        size === "compact" ? "p-5" : "p-7"
      }`}
    >
      {rank != null && (
        <span
          className="absolute right-4 top-4 z-10 grid size-8 place-items-center rounded-full bg-navy-900 font-display text-xs font-bold text-white shadow-md"
          aria-hidden
        >
          {rank}
        </span>
      )}
      {d.image && size !== "compact" && (
        <div className="relative -mx-7 -mt-7 mb-6 h-44 overflow-hidden rounded-t-3xl">
          <img
            src={d.image}
            alt={`${d.name} landmark`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span
            className="absolute left-3 top-3 grid size-9 place-items-center rounded-full bg-white/95 text-lg shadow-md"
            aria-hidden
          >
            {d.flag}
          </span>
        </div>
      )}
      <div className="flex items-center gap-4">
        {(!d.image || size === "compact") && (
          <span
            className={`grid shrink-0 place-items-center rounded-xl bg-ivory ${
              size === "compact" ? "size-11 text-2xl" : "size-14 text-3xl"
            }`}
            aria-hidden
          >
            {d.flag}
          </span>
        )}
        <h3
          className={`font-bold tracking-tight text-navy-900 ${
            size === "compact" ? "text-base" : "text-xl"
          }`}
        >
          {d.name}
        </h3>
      </div>

      {size !== "compact" && (
        <>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
            {d.tagline}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
            {d.stats.slice(0, 2).map((s) => (
              <span key={s.label}>
                <span className="font-bold text-navy-900">{s.value}</span>{" "}
                {s.label.toLowerCase()}
              </span>
            ))}
          </div>
        </>
      )}

      <span
        className={`inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 transition-colors group-hover:text-red-700 ${
          size === "compact" ? "mt-3" : "mt-4"
        }`}
      >
        Explore
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      </span>
    </Link>
  );
}
