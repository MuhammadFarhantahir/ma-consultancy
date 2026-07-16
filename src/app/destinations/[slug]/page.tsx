import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Coins,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DestinationCard from "@/components/DestinationCard";
import Faq from "@/components/Faq";
import GradientBlobs from "@/components/GradientBlobs";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppButton from "@/components/WhatsAppButton";
import { DESTINATIONS, getDestination } from "@/lib/destinations";
import { PROCESS_STEPS, wa } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return {};
  return {
    title: `${d.shortName} Visa Consultants in Pakistan — Student, Work & Visit Visas`,
    description: d.metaDescription,
  };
}

export default async function DestinationPage({ params }: Params) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound();

  const others = DESTINATIONS.filter((x) => x.slug !== d.slug);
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
      <section className="relative overflow-hidden">
        <GradientBlobs gradientClass={d.gradient} />
        <div className="bg-grid absolute inset-0" aria-hidden />
        <span
          className="pointer-events-none absolute -right-10 top-24 select-none text-[16rem] opacity-10 sm:text-[22rem]"
          aria-hidden
        >
          {d.flag}
        </span>

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-36 sm:px-6 sm:pt-44">
          <Reveal>
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold text-zinc-300">
              <span className="text-base" aria-hidden>
                {d.flag}
              </span>
              Destination · {d.shortName}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {d.name} visas,{" "}
              <span className="text-gradient animate-gradient-x">
                from Pakistan.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
              {d.tagline}
            </p>
          </Reveal>
          <Reveal delay={280}>
            <div className="mt-8 flex flex-wrap gap-3">
              {d.stats.map((s) => (
                <span
                  key={s.label}
                  className="glass rounded-full px-4 py-2 text-sm text-zinc-300"
                >
                  <span className="font-bold text-white">{s.value}</span>{" "}
                  {s.label.toLowerCase()}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                text={`Hi MA Consultancy! I'm interested in ${d.shortName} visas. Can you guide me?`}
              >
                Talk {d.shortName} options — free
              </WhatsAppButton>
              <Link
                href="/assessment/"
                className="glass inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:border-violet-400/40"
              >
                <Sparkles className="size-4.5" aria-hidden />
                Check my eligibility
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visa types */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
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
              <div className="glass group flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20">
                <div className="flex items-center gap-4">
                  <span
                    className={`grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${d.gradient} text-white opacity-90`}
                  >
                    <v.icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="text-lg font-bold text-white">{v.name}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {v.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <span className="glass flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300">
                    <Clock className="size-3.5 text-violet-400" aria-hidden />
                    {v.processingTime}
                  </span>
                  <span className="glass flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300">
                    <Coins className="size-3.5 text-amber-400" aria-hidden />
                    {v.fee}
                  </span>
                </div>
                <ul className="mt-5 space-y-2">
                  {v.requirements.map((r) => (
                    <li
                      key={r}
                      className="flex items-start gap-2.5 text-sm text-zinc-400"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-emerald-400"
                        aria-hidden
                      />
                      {r}
                    </li>
                  ))}
                </ul>
                <a
                  href={wa(
                    `Hi MA Consultancy! I'd like to know more about the ${d.shortName} ${v.name}. Am I eligible?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 pt-2 text-sm font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Ask about this visa
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden
                  />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-zinc-500">
          Fees and processing times are indicative and change with government
          policy — we confirm current figures in your free consultation.
        </p>
      </section>

      {/* Why this country */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow={`Why ${d.shortName}`}
            title={`What makes ${d.name} worth it`}
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 80}>
              <div className="glass h-full rounded-3xl p-6">
                <span
                  className={`grid size-11 place-items-center rounded-xl bg-gradient-to-br ${d.gradient} text-white opacity-90`}
                >
                  <h.icon className="size-5.5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-bold text-white">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {h.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Compact process */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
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
                <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500 font-display text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3.5 text-sm font-bold text-white">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                  {s.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto mt-24 max-w-3xl px-4 sm:px-6">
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
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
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

      <div className="mt-24">
        <CtaBand
          title={`Ready for ${d.name}?`}
          subtitle="One WhatsApp message gets you a senior consultant's honest read on your chances — free."
          waText={`Hi MA Consultancy! I want to start my ${d.shortName} visa process. What's the first step?`}
        />
      </div>
    </main>
  );
}
