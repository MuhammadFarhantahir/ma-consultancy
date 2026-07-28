import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DestinationCard from "@/components/DestinationCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { getCountries } from "@/lib/catalog";
import { GDP_PER_CAPITA, formatGdp } from "@/lib/gdp";

export const metadata: Metadata = {
  title: "All Destinations — Ranked by GDP per Capita",
  description:
    "Every destination MA Consultant handles from Pakistan, ranked by GDP per capita — student, work, visit and family visas across Europe, the Americas, Asia, the Gulf and beyond.",
};

export default async function DestinationsPage() {
  const countries = await getCountries();

  // Highest earning potential first; unknowns fall to the end.
  const ranked = [...countries].sort((a, b) => {
    const ga = GDP_PER_CAPITA[a.slug];
    const gb = GDP_PER_CAPITA[b.slug];
    if (ga == null && gb == null) return a.name.localeCompare(b.name);
    if (ga == null) return 1;
    if (gb == null) return -1;
    return gb - ga;
  });

  const totalVisas = countries.reduce((n, c) => n + c.visaTypes.length, 0);
  const top = ranked.slice(0, 12);
  const rest = ranked.slice(12);

  return (
    <main>
      {/* Hero */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 text-center sm:px-6 sm:pt-20">
          <Reveal>
            <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-red-600">
              <span className="h-px w-10 bg-red-600" aria-hidden />
              Destinations
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
              {countries.length} countries,{" "}
              <span className="font-script text-[1.15em] font-normal text-red-600">
                ranked by income.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              {totalVisas.toLocaleString()} visa pathways, ordered from the
              highest GDP per capita down — so you can see where your earning
              potential is strongest before you pick a route.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Top 12 as full cards */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Highest earning potential"
            title="The top 12 destinations"
            subtitle="Ranked by nominal GDP per capita — the wealthiest economies we handle."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 70}>
              <DestinationCard destination={c} rank={i + 1} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* The rest, as a dense ranked table */}
      {rest.length > 0 && (
        <section className="mx-auto mt-20 max-w-4xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="The full list"
              title={`All ${countries.length} destinations`}
              subtitle="Every country we handle, continuing down the GDP-per-capita ranking."
            />
          </Reveal>
          <Reveal delay={120}>
            <ul className="mt-12 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {rest.map((c, i) => {
                const gdp = formatGdp(c.slug);
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/destinations/${c.slug}/`}
                      className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-ivory"
                    >
                      <span className="w-7 shrink-0 font-display text-sm font-bold text-slate-400">
                        {i + 13}
                      </span>
                      <span className="text-xl" aria-hidden>
                        {c.flag}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-sans text-sm font-bold text-navy-900">
                          {c.name}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {c.visaTypes.length} visa{" "}
                          {c.visaTypes.length === 1 ? "route" : "routes"}
                          {c.region ? ` · ${c.region}` : ""}
                        </span>
                      </span>
                      {gdp && (
                        <span className="hidden shrink-0 text-right sm:block">
                          <span className="block font-sans text-sm font-bold text-navy-900">
                            {gdp}
                          </span>
                          <span className="block text-[0.65rem] uppercase tracking-wider text-slate-400">
                            GDP / capita
                          </span>
                        </span>
                      )}
                      <ArrowRight
                        className="size-4 shrink-0 text-red-600 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <p className="mt-5 text-center text-xs text-slate-500">
            GDP per capita figures are approximate nominal estimates (2025) and
            are shown as a guide to earning potential only.
          </p>
        </section>
      )}

      <div className="mt-24">
        <CtaBand
          title="Not sure which country fits you?"
          subtitle="Send one WhatsApp message and a senior consultant will map your profile to the destinations where you actually stand a chance — free."
          waText="Hi MA Consultant! I'm not sure which country suits my profile. Can you help me choose?"
        />
      </div>
    </main>
  );
}
