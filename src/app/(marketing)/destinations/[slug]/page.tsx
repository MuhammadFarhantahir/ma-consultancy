import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DestinationCard from "@/components/DestinationCard";
import Faq from "@/components/Faq";
import LandmarksArt from "@/components/LandmarksArt";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import VisaTypeCard from "@/components/VisaTypeCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getCountries, getCountry } from "@/lib/catalog";
import { getIcon } from "@/lib/icons";
import { PROCESS_STEPS } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const d = await getCountry(slug);
  if (!d) return {};
  return {
    title: `${d.shortName} Visa Consultants in Pakistan — Student, Work & Visit Visas`,
    description: d.metaDescription,
  };
}

export default async function DestinationPage({ params }: Params) {
  const { slug } = await params;
  const d = await getCountry(slug);
  if (!d) notFound();

  const others = (await getCountries()).filter((x) => x.slug !== d.slug);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ivory">
        <LandmarksArt className="absolute inset-x-0 bottom-0 h-44 text-navy-900/[0.07] sm:h-56" />
        <div className="relative mx-auto max-w-6xl px-4 pb-28 pt-14 sm:px-6 sm:pt-20">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-red-600">
              <span className="h-px w-10 bg-red-600" aria-hidden />
              Destination · {d.shortName} {d.flag}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
              {d.name} visas,{" "}
              <span className="font-script text-[1.1em] font-normal text-red-600">
                from Pakistan.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              {d.tagline}
            </p>
          </Reveal>
          <Reveal delay={280}>
            <div className="mt-8 flex flex-wrap gap-3">
              {d.stats.map((s) => (
                <span
                  key={s.label}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm"
                >
                  <span className="font-bold text-navy-900">{s.value}</span>{" "}
                  {s.label.toLowerCase()}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                text={`Hi MA Consultant! I'm interested in ${d.shortName} visas. Can you guide me?`}
              >
                Talk {d.shortName} options — free
              </WhatsAppButton>
              <Link
                href="/assessment/"
                className="inline-flex items-center gap-2.5 rounded-full border border-navy-900/25 bg-white px-7 py-3.5 text-sm font-semibold text-navy-900 transition-all duration-300 hover:scale-[1.02] hover:bg-ivory"
              >
                <Sparkles className="size-4.5" aria-hidden />
                Check my eligibility
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visa types */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Pathways"
            title={`Every ${d.shortName} route we handle`}
            subtitle="Tap any pathway to ask a consultant about it directly on WhatsApp."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {d.visaTypes.map((v, i) => (
            <Reveal key={v.name} delay={i * 80}>
              <VisaTypeCard visa={v} country={d} />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">
          Fees and processing times are indicative and change with government
          policy — we confirm current figures in your free consultation.
        </p>
      </section>

      {/* Why this country */}
      <section className="mt-20 bg-ivory py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow={`Why ${d.shortName}`}
              title={`What makes ${d.name} worth it`}
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {d.highlights.map((h, i) => {
              const Icon = getIcon(h.icon);
              return (
                <Reveal key={h.title} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-white">
                      <Icon className="size-5.5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <h3 className="mt-4 font-sans text-base font-bold text-navy-900">
                      {h.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {h.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact process */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From first message to boarding pass"
          />
        </Reveal>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div>
                <span className="grid size-10 place-items-center rounded-full bg-navy-900 font-display text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3.5 font-sans text-sm font-bold text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {s.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto mt-20 max-w-3xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title={`${d.shortName} questions, answered`}
          />
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-12">
            <Faq items={d.faqs} />
          </div>
        </Reveal>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </section>

      {/* Other destinations */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="Keep exploring" title="Other destinations" />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o, i) => (
            <Reveal key={o.slug} delay={i * 80}>
              <DestinationCard destination={o} size="compact" />
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mt-20">
        <CtaBand
          title={`Ready for ${d.name}?`}
          subtitle="One WhatsApp message gets you a senior consultant's honest read on your chances — free."
          waText={`Hi MA Consultant! I want to start my ${d.shortName} visa process. What's the first step?`}
        />
      </div>
    </main>
  );
}
