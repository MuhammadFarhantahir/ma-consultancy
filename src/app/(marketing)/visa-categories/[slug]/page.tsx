import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import VisaTypeCard from "@/components/VisaTypeCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { getCountries } from "@/lib/catalog";
import { getIcon } from "@/lib/icons";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return {
    title: `${c.name} Services from Pakistan`,
    description: c.metaDescription,
  };
}

export default async function CategoryPage({ params }: Params) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();

  const CategoryIcon = getIcon(c.icon);
  const byCountry = (await getCountries())
    .map((d) => ({
      destination: d,
      types: d.visaTypes.filter((v) => v.category === c.category),
    }))
    .filter((x) => x.types.length > 0);

  const otherCategories = CATEGORIES.filter((x) => x.slug !== c.slug);

  return (
    <main>
      {/* Hero */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 text-center sm:px-6 sm:pt-20">
          <Reveal>
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-navy-900 text-white">
              <CategoryIcon className="size-8" strokeWidth={1.5} aria-hidden />
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
              {c.name} Services
            </h1>
          </Reveal>
          <span
            className="mx-auto mt-5 block h-1 w-16 rounded-full bg-red-600"
            aria-hidden
          />
          <Reveal delay={200}>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              {c.blurb}
            </p>
          </Reveal>
          <Reveal delay={280}>
            <div className="mt-8 flex justify-center">
              <WhatsAppButton
                text={`Hi MA Consultant! I'm interested in a ${c.name.toLowerCase()}. Can you guide me?`}
              >
                Talk to a consultant — free
              </WhatsAppButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Per-country routes */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        {byCountry.map(({ destination: d, types }, i) => (
          <Reveal key={d.slug} delay={i * 60}>
            <div className={i > 0 ? "mt-16" : ""}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                  <span className="text-3xl" aria-hidden>
                    {d.flag}
                  </span>
                  {d.name}
                </h2>
                <Link
                  href={`/destinations/${d.slug}/`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
                >
                  All {d.shortName} visas
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {types.map((v) => (
                  <VisaTypeCard key={v.id} visa={v} country={d} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        {c.category === "family" && (
          <p className="mt-10 rounded-xl bg-ivory px-6 py-4 text-sm leading-relaxed text-slate-600">
            Family and partner routes also exist for Europe and New Zealand
            (dependent visas, family reunification) — requirements vary by
            country, so we cover them in your free consultation rather than
            listing generic figures here.
          </p>
        )}

        <p className="mt-8 text-center text-xs text-slate-500">
          Fees and processing times are indicative and change with government
          policy — we confirm current figures in your free consultation.
        </p>
      </section>

      {/* Other categories */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-3">
          {otherCategories.map((o) => {
            const OIcon = getIcon(o.icon);
            return (
            <Link
              key={o.slug}
              href={`/visa-categories/${o.slug}/`}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ivory text-navy-900">
                <OIcon className="size-5.5" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="font-sans text-sm font-bold text-navy-900">
                {o.name}
              </span>
              <ArrowRight
                className="ml-auto size-4 text-red-600 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            );
          })}
        </div>
      </section>

      <div className="mt-20">
        <CtaBand
          title={`Ready to start your ${c.name.toLowerCase()} application?`}
          waText={`Hi MA Consultant! I want to apply for a ${c.name.toLowerCase()}. What's the first step?`}
        />
      </div>
    </main>
  );
}
