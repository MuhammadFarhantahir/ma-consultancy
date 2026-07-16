import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@/lib/destinations";

type Props = {
  destination: Destination;
  /** "large" = bento hero cell, "compact" = small strip card. */
  size?: "large" | "default" | "compact";
};

export default function DestinationCard({
  destination: d,
  size = "default",
}: Props) {
  const pad =
    size === "large" ? "p-8 sm:p-10" : size === "compact" ? "p-5" : "p-7";

  return (
    <Link
      href={`/destinations/${d.slug}/`}
      style={{ "--glow": d.glow } as CSSProperties}
      className={`glass group relative flex flex-col justify-between overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_28px_90px_-24px_var(--glow)] ${pad}`}
    >
      {/* Country tint */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${d.gradient} opacity-[0.14] transition-opacity duration-300 group-hover:opacity-30`}
        aria-hidden
      />
      {/* Giant flag watermark */}
      <span
        className={`pointer-events-none absolute -right-4 -bottom-6 select-none opacity-15 transition-all duration-500 group-hover:scale-110 group-hover:opacity-25 ${
          size === "large" ? "text-[9rem]" : "text-[6.5rem]"
        }`}
        aria-hidden
      >
        {d.flag}
      </span>

      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <span
            className={size === "large" ? "text-5xl" : "text-4xl"}
            aria-hidden
          >
            {d.flag}
          </span>
          <span className="glass grid size-10 place-items-center rounded-full text-zinc-300 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white">
            <ArrowUpRight className="size-4.5" aria-hidden />
          </span>
        </div>
        <h3
          className={`mt-5 font-bold tracking-tight text-white ${
            size === "large" ? "text-3xl" : "text-xl"
          }`}
        >
          {d.name}
        </h3>
        {size !== "compact" && (
          <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
            {d.tagline}
          </p>
        )}
      </div>

      {size !== "compact" && (
        <div className="relative mt-8 flex flex-wrap gap-2">
          {d.stats.slice(0, size === "large" ? 3 : 2).map((s) => (
            <span
              key={s.label}
              className="glass rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300"
            >
              <span className="font-bold text-white">{s.value}</span>{" "}
              {s.label.toLowerCase()}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
