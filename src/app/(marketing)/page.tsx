import Link from "next/link";
import {
  ArrowRight,
  Award,
  Globe2,
  HeartHandshake,
  ShieldCheck,
  Star,
} from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import CtaBand from "@/components/CtaBand";
import DestinationCard from "@/components/DestinationCard";
import Faq from "@/components/Faq";
import Logo from "@/components/Logo";
import Monuments from "@/components/Monuments";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { CATEGORIES } from "@/lib/categories";
import { getCountries, type CatalogCountry } from "@/lib/catalog";
import { PROCESS_STEPS } from "@/lib/site";

export default async function Home() {
  const countries = await getCountries();
  return (
    <main>
      <Hero />
      <FeatureStrip />
      <Services />
      <Countries countries={countries} />
      <AssessmentBand />
      <StatsBand />
      <Process />
      <SuccessStories />
      <HomeFaq />
      <div className="mt-24">
        <CtaBand />
      </div>
    </main>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#e7f1fb] via-[#f6f2ea] to-ivory">
      {/* Warm horizon glow behind the skyline */}
      <div
        className="absolute bottom-24 right-[6%] size-80 rounded-full bg-gradient-to-b from-amber-200/60 to-red-200/30 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -left-32 -top-32 size-[30rem] rounded-full bg-navy-900/[0.05] blur-3xl"
        aria-hidden
      />
      {/* Faint passport stamp */}
      <div
        className="absolute right-[10%] top-24 hidden rotate-12 rounded-xl border-[3px] border-dashed border-navy-900/15 px-5 py-2.5 text-center lg:block"
        aria-hidden
      >
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-navy-900/20">
          PK → World
        </p>
        <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-red-600/25">
          ✈ Approved
        </p>
      </div>
      <Monuments />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-48 pt-14 sm:px-6 sm:pb-64 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-60">
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-red-600">
              <span className="h-px w-10 bg-red-600" aria-hidden />
              Your future has no borders.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-5xl font-bold leading-[1.06] tracking-tight text-navy-900 sm:text-6xl lg:text-[4.2rem]">
              We Make Your
              <br />
              <span className="relative inline-block">
                Global Dreams
                {/* Hand-drawn red stroke */}
                <svg
                  viewBox="0 0 320 14"
                  className="absolute -bottom-2 left-0 w-full text-red-600"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M4 10 C 90 2, 230 2, 316 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                </svg>
              </span>
              <br />
              <span className="font-script text-[1.15em] font-normal leading-none text-red-600">
                Possible.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-slate-600">
              Expert guidance for your visa and immigration journey to the USA,
              Canada, Australia, Europe and New Zealand. Trusted by thousands.
              Proven by results.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/#services"
                className="inline-flex items-center gap-2.5 rounded-full bg-navy-900 px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_40px_-12px_rgba(22,48,94,0.7)] transition-all duration-300 hover:scale-[1.03] hover:bg-navy-700"
              >
                Our Services
                <ArrowRight className="size-4.5" aria-hidden />
              </Link>
              <Link
                href="/assessment/"
                className="inline-flex items-center gap-2.5 rounded-full border border-navy-900/20 bg-white/70 px-8 py-4 text-sm font-semibold text-navy-900 backdrop-blur transition-all duration-300 hover:scale-[1.03] hover:bg-white"
              >
                Check Eligibility
                <ArrowRight className="size-4.5" aria-hidden />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={380}>
            <div className="mt-8 flex items-center gap-3">
              <span className="flex text-amber-400" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              <p className="text-sm font-medium text-slate-500">
                Trusted by{" "}
                <span className="font-bold text-navy-900">12,700+</span>{" "}
                Pakistani applicants
              </p>
            </div>
          </Reveal>
          <Reveal delay={460}>
            <div className="mt-7 flex max-w-lg items-center gap-3">
              <span className="flex shrink-0 items-center gap-2 text-sm font-bold text-navy-900">
                <span className="text-xl" aria-hidden>
                  🇵🇰
                </span>
                Pakistan
              </span>
              <span
                className="relative flex-1 border-t-2 border-dashed border-navy-900/25"
                aria-hidden
              >
                <span className="absolute -top-2.5 right-0 text-sm">✈️</span>
              </span>
              <span
                className="flex shrink-0 gap-1.5 text-xl tracking-tight"
                aria-hidden
              >
                🇺🇸🇨🇦🇦🇺🇪🇺🇳🇿
              </span>
            </div>
          </Reveal>
        </div>

        {/* Postcards from abroad — real landmark photos */}
        <Reveal delay={200} className="hidden lg:block">
          <div className="relative h-[440px]">
            {[
              { src: "/images/uk.jpg", city: "London", flag: "🇬🇧", left: "0%", top: "10%", rot: "-8deg", z: 10, d: "0s" },
              { src: "/images/usa.jpg", city: "New York", flag: "🇺🇸", left: "24%", top: "0%", rot: "-2deg", z: 20, d: "-1.8s" },
              { src: "/images/europe.jpg", city: "Paris", flag: "🇫🇷", left: "48%", top: "6%", rot: "4deg", z: 30, d: "-3.4s" },
              { src: "/images/australia.jpg", city: "Sydney", flag: "🇦🇺", left: "70%", top: "16%", rot: "9deg", z: 20, d: "-5.2s" },
            ].map((p) => (
              <div
                key={p.city}
                className="animate-float absolute w-44"
                style={{
                  left: p.left,
                  top: p.top,
                  rotate: p.rot,
                  zIndex: p.z,
                  animationDelay: p.d,
                }}
              >
                <div className="overflow-hidden rounded-t-[4.5rem] rounded-b-2xl border-[5px] border-white bg-white shadow-2xl shadow-navy-900/25 transition-transform duration-300 hover:scale-[1.04]">
                  <img
                    src={p.src}
                    alt={`${p.city} landmark`}
                    className="h-56 w-full object-cover"
                  />
                  <div className="flex items-center justify-center gap-1.5 py-2.5 font-sans text-xs font-bold text-navy-900">
                    <span aria-hidden>{p.flag}</span>
                    {p.city}
                  </div>
                </div>
              </div>
            ))}
            {/* Small brand seal over the fan */}
            <div className="absolute -bottom-8 right-2 z-40 rounded-full border border-slate-200 bg-white/95 p-3 shadow-xl">
              <Logo size={64} withWordmark={false} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Navy features strip ---------------- */

const FEATURES = [
  {
    icon: Globe2,
    title: "Global Expertise",
    description: "Years of experience in international immigration",
  },
  {
    icon: Award,
    title: "High Success Rate",
    description: "Thousands of successful visa approvals",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Support",
    description: "One-to-one consultation from experts",
  },
  {
    icon: ShieldCheck,
    title: "Trusted & Reliable",
    description: "Ethical, transparent & secure process",
  },
];

function FeatureStrip() {
  return (
    <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-navy-950 via-navy-900 to-navy-700 shadow-2xl shadow-navy-900/30">
        <div className="bg-dots absolute inset-0 opacity-50" aria-hidden />
        <div
          className="absolute -right-16 -top-20 size-56 rounded-full bg-red-600/20 blur-3xl"
          aria-hidden
        />
        <div className="relative grid gap-8 px-8 py-10 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20">
                <f.icon className="size-5.5" strokeWidth={1.5} aria-hidden />
              </span>
              <div>
                <h3 className="font-sans text-sm font-bold text-white">
                  {f.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */

function Services() {
  return (
    <section
      id="services"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-24 sm:px-6"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Our Services"
          title="Comprehensive visa solutions"
          subtitle="Every major visa route, handled end to end — tailored to your goals, profile and budget."
        />
      </Reveal>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((c, i) => (
          <Reveal key={c.slug} delay={i * 80}>
            <ServiceCard category={c} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Countries ---------------- */

function Countries({ countries }: { countries: CatalogCountry[] }) {
  // Countries arrive GDP-ranked; show the strongest few and link to the rest.
  const featured = countries.slice(0, 11);
  return (
    <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="Countries We Serve"
          title="Where will your story begin?"
          subtitle={`${countries.length} destinations, ranked by earning potential — pick a country to see exactly how we'd get you there.`}
        />
      </Reveal>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((d, i) => (
          <Reveal key={d.slug} delay={i * 70}>
            <DestinationCard destination={d} />
          </Reveal>
        ))}
        <Reveal delay={350}>
          <Link
            href="/assessment/"
            className="group flex h-full flex-col justify-center rounded-2xl bg-navy-900 p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-navy-700"
          >
            <p className="font-display text-xl font-bold text-white">
              Not sure which country fits you?
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Take the free 60-second assessment and find out.
            </p>
            <span className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-white">
              Check my eligibility
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </span>
          </Link>
        </Reveal>
      </div>
      {countries.length > featured.length && (
        <Reveal delay={120}>
          <div className="mt-10 text-center">
            <Link
              href="/destinations/"
              className="inline-flex items-center gap-2.5 rounded-full border border-navy-900/25 bg-white px-8 py-4 text-sm font-semibold text-navy-900 transition-all duration-300 hover:scale-[1.02] hover:bg-ivory"
            >
              View all {countries.length} destinations
              <ArrowRight className="size-4.5" aria-hidden />
            </Link>
          </div>
        </Reveal>
      )}
    </section>
  );
}

/* ---------------- Assessment band ---------------- */

function AssessmentBand() {
  return (
    <section className="mt-24 bg-ivory py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600">
                  Free eligibility check
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                  Know where you stand — in 60 seconds
                </h2>
                <p className="mt-4 leading-relaxed text-slate-600">
                  Eight quick questions. An instant profile score. And a
                  consultant&apos;s honest take on your strongest pathway —
                  straight to your WhatsApp.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-600">
                  {[
                    "No login, no fees, no spam",
                    "Scored like real immigration points systems",
                    "Results reviewed by a senior consultant",
                  ].map((li) => (
                    <li key={li} className="flex items-center gap-2.5">
                      <span className="grid size-5 place-items-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-600">
                        ✓
                      </span>
                      {li}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/assessment/"
                  className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-navy-900 px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_40px_-12px_rgba(22,48,94,0.7)] transition-all duration-300 hover:scale-[1.03] hover:bg-navy-700"
                >
                  Start the assessment
                  <ArrowRight className="size-4.5" aria-hidden />
                </Link>
              </div>

              {/* Boarding-pass preview */}
              <div
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg"
                aria-hidden
              >
                <div className="flex items-center justify-between bg-navy-900 px-5 py-3">
                  <span className="font-display text-sm font-bold tracking-wide text-white">
                    MA CONSULTANT
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.3em] text-slate-300">
                    BOARDING PASS
                  </span>
                </div>
                <div className="flex items-center gap-3 px-5 pt-4">
                  <div>
                    <p className="font-display text-2xl font-bold text-navy-900">
                      PAK
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Pakistan
                    </p>
                  </div>
                  <div className="relative mx-1 flex-1 border-t-2 border-dashed border-slate-300">
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-sm">
                      ✈️
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl font-bold text-red-600">
                      ???
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Your dream
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Question 3 of 8</span>
                    <span>~60 seconds</span>
                  </div>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-[37%] rounded-full bg-gradient-to-r from-navy-900 to-red-600" />
                  </div>
                  <p className="mt-4 font-display text-lg font-bold text-navy-900">
                    Your age bracket?
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {["18–29", "30–39", "40–49", "50+"].map((o, i) => (
                      <div
                        key={o}
                        className={`rounded-lg px-4 py-2.5 text-sm font-medium ${
                          i === 0
                            ? "border border-navy-900 bg-navy-900/5 text-navy-900"
                            : "border border-slate-200 bg-white text-slate-500"
                        }`}
                      >
                        {o}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative border-t-2 border-dashed border-slate-200">
                  <span className="absolute -left-3 -top-3 size-6 rounded-full border border-slate-200 bg-white" />
                  <span className="absolute -right-3 -top-3 size-6 rounded-full border border-slate-200 bg-white" />
                </div>
                <div className="flex items-center justify-between px-5 py-4">
                  <div className="h-9 w-36 rounded-sm opacity-80 [background:repeating-linear-gradient(90deg,#16305e_0_2px,transparent_2px_5px)]" />
                  <span className="-rotate-6 rounded-md border-[3px] border-red-600/70 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-[0.2em] text-red-600/80">
                    Approved
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Navy stats band ---------------- */

const STATS = [
  { target: 15, suffix: "+", label: "Years of experience" },
  { target: 12700, suffix: "+", label: "Visas secured" },
  { target: 94, suffix: "%", label: "Success rate" },
  { target: 5, suffix: "", label: "Dream destinations" },
];

function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <div className="bg-dots absolute inset-0 opacity-40" aria-hidden />
      <div
        className="absolute -left-24 top-0 size-72 rounded-full bg-red-600/15 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -right-24 bottom-0 size-72 rounded-full bg-navy-700/60 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <AnimatedCounter
              target={s.target}
              suffix={s.suffix}
              className="font-display text-4xl font-bold text-red-500 sm:text-5xl"
            />
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */

function Process() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="How it works"
          title="Five steps between you and the stamp"
          subtitle="A clear process, owned by one consultant from first message to boarding pass."
        />
      </Reveal>
      <div className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
        <div
          className="absolute left-6 top-0 h-full w-px bg-red-600/20 lg:left-0 lg:top-6 lg:h-px lg:w-full"
          aria-hidden
        />
        {PROCESS_STEPS.map((s, i) => (
          <Reveal key={s.title} delay={i * 100}>
            <div className="relative pl-16 lg:pl-0 lg:pt-16">
              <span className="absolute left-0 top-0 grid size-12 place-items-center rounded-full bg-gradient-to-br from-navy-900 to-navy-700 font-display text-base font-bold text-white shadow-[0_10px_24px_-8px_rgba(22,48,94,0.6)] ring-4 ring-white">
                {i + 1}
              </span>
              <h3 className="font-sans text-base font-bold text-navy-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {s.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Success stories ---------------- */

const TESTIMONIALS = [
  {
    name: "Ahmed Raza",
    city: "Lahore",
    flag: "🇨🇦",
    quote:
      "Two refusals before I found MA Consultant. They pulled my GCMS notes, rebuilt the file, and my study permit came in 9 weeks.",
  },
  {
    name: "Fatima Khan",
    city: "Karachi",
    flag: "🇦🇺",
    quote:
      "They calculated my points honestly and told me 189 was out of reach — then got me a 491 nomination instead. PR granted.",
  },
  {
    name: "Muhammad Usman",
    city: "Islamabad",
    flag: "🇩🇪",
    quote:
      "I didn't even know the Germany Opportunity Card existed. Six months later I'm in Berlin on a job-seeker visa.",
  },
  {
    name: "Ayesha Malik",
    city: "Faisalabad",
    flag: "🇺🇸",
    quote:
      "The mock interviews made the difference. The officer asked exactly what we'd practised — F-1 approved in minutes.",
  },
  {
    name: "Bilal Sheikh",
    city: "Multan",
    flag: "🇳🇿",
    quote:
      "AEWV with an accredited employer, family included. Clear fees, weekly WhatsApp updates, zero surprises.",
  },
  {
    name: "Sara Baig",
    city: "Rawalpindi",
    flag: "🇪🇺",
    quote:
      "Schengen visa for my parents in 3 weeks after another agent wasted 4 months. The file they built was flawless.",
  },
  {
    name: "Zain Abbas",
    city: "Sialkot",
    flag: "🇨🇦",
    quote:
      "Express Entry felt impossible at CRS 471. A provincial nomination later, we landed in Toronto as permanent residents.",
  },
  {
    name: "Hira Ansari",
    city: "Peshawar",
    flag: "🇦🇺",
    quote:
      "As a nurse, I had options everywhere. They mapped all five countries and Australia won — skills assessment to visa, all handled.",
  },
];

function SuccessStories() {
  return (
    <section
      id="success-stories"
      className="mt-24 scroll-mt-24 bg-ivory py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Success Stories"
            title="12,700 journeys. Here are a few."
            subtitle="Real applicants, real outcomes — from first WhatsApp message to visa in hand."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 4) * 70}>
              <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex text-amber-400" aria-hidden>
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="size-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span className="grid size-10 place-items-center rounded-full bg-navy-900 font-display text-sm font-bold text-white">
                    {t.name[0]}
                  </span>
                  <div>
                    <p className="font-sans text-sm font-semibold text-navy-900">
                      {t.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {t.city} → {t.flag}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

const HOME_FAQS = [
  {
    q: "Is the first consultation really free?",
    a: "Yes — your first consultation on WhatsApp costs nothing and commits you to nothing. We assess your profile, explain your realistic options, and quote a fixed fee only if you decide to proceed.",
  },
  {
    q: "Do you guarantee visas?",
    a: "No one can — visa decisions belong to embassies and immigration authorities alone, and you should be careful with anyone who 'guarantees' one. What we guarantee is an honest eligibility assessment and a file prepared to the highest standard, which is why our success rate stays above 90%.",
  },
  {
    q: "How long does the whole process take?",
    a: "It varies by route: Schengen visit visas can be done in 2–6 weeks, study visas typically take 2–4 months including admission, and skilled migration runs 6–18 months. In your free assessment we give you a realistic timeline for your specific case.",
  },
  {
    q: "My visa was refused before. Can you still help?",
    a: "Refusal cases are our specialty. We find out why you were actually refused — ordering official notes where available — fix the weakness, and reapply when the file is genuinely stronger. A refusal is a setback, not a ban.",
  },
  {
    q: "Which country is easiest to get into?",
    a: "The honest answer: it depends entirely on your age, education, English, funds and goals. A profile that struggles for Canada may be excellent for Germany's Opportunity Card. Take the free 60-second assessment and we'll tell you where you genuinely stand.",
  },
];

function HomeFaq() {
  return (
    <section className="mx-auto mt-24 max-w-3xl px-4 sm:px-6">
      <Reveal>
        <SectionHeading eyebrow="FAQ" title="Questions every applicant asks" />
      </Reveal>
      <Reveal delay={120}>
        <div className="mt-12">
          <Faq items={HOME_FAQS} />
        </div>
      </Reveal>
    </section>
  );
}
