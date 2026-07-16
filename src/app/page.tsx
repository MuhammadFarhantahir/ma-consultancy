import Link from "next/link";
import {
  ArrowRight,
  Coins,
  FileCheck2,
  GraduationCap,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import CtaBand from "@/components/CtaBand";
import DestinationCard from "@/components/DestinationCard";
import Faq from "@/components/Faq";
import GradientBlobs from "@/components/GradientBlobs";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppButton from "@/components/WhatsAppButton";
import { DESTINATIONS } from "@/lib/destinations";
import { PROCESS_STEPS } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <Hero />
      <Destinations />
      <AssessmentBand />
      <WhyUs />
      <Process />
      <Testimonials />
      <HomeFaq />
      <div className="mt-28">
        <CtaBand />
      </div>
    </main>
  );
}

/* ---------------- Ticker ---------------- */

const TICKER = [
  "🇨🇦 Canada Express Entry — latest draw invited 4,500 candidates",
  "🇩🇪 Germany Opportunity Card — 2026 applications open",
  "🇦🇺 Australia 189 / 190 / 491 — new invitation round announced",
  "🇺🇸 USA EB-2 NIW — green cards without employer sponsorship",
  "🇪🇺 Schengen appointments — autumn slots filling fast",
  "🇳🇿 New Zealand Green List — nurses & engineers fast-tracked",
];

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <GradientBlobs />
      <div className="bg-grid absolute inset-0" aria-hidden />

      {/* News ticker below fixed navbar */}
      <div className="relative border-b border-white/5 pt-16">
        <Marquee speed={45} className="py-2.5">
          {TICKER.map((t) => (
            <span
              key={t}
              className="mx-8 flex items-center gap-2 text-xs font-medium text-zinc-400"
            >
              <span className="size-1.5 rounded-full bg-gradient-to-r from-blue-400 to-fuchsia-400" />
              {t}
            </span>
          ))}
        </Marquee>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 sm:pt-28">
        <div className="max-w-3xl">
          <Reveal>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-zinc-300">
              <span className="flex text-amber-400" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </span>
              Trusted by 12,700+ Pakistani applicants
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-7 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              From Pakistan,
              <br />
              <span className="text-gradient animate-gradient-x">
                to anywhere.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-zinc-400">
              Study, work, visit or settle in the{" "}
              <span className="font-semibold text-zinc-200">
                USA, Canada, Australia, Europe and New Zealand
              </span>{" "}
              — guided by consultants who&apos;ve done it 12,700 times.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/assessment/"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_50px_-12px_rgba(139,92,246,0.9)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_14px_60px_-8px_rgba(139,92,246,1)]"
              >
                <Sparkles className="size-4.5" aria-hidden />
                Check Your Eligibility — Free
              </Link>
              <WhatsAppButton
                variant="glass"
                text="Hi MA Consultancy! I'd like to speak to a visa consultant."
              >
                WhatsApp a Consultant
              </WhatsAppButton>
            </div>
          </Reveal>
        </div>

        {/* Floating chips (desktop) */}
        <div
          className="pointer-events-none absolute right-6 top-40 hidden w-64 lg:block"
          aria-hidden
        >
          <div className="glass animate-float flex items-center gap-3 rounded-2xl px-5 py-4">
            <span className="text-2xl">🇨🇦</span>
            <div>
              <p className="text-sm font-bold text-white">96% success rate</p>
              <p className="text-xs text-zinc-400">Canada study permits</p>
            </div>
          </div>
          <div className="glass animate-float ml-14 mt-5 flex items-center gap-3 rounded-2xl px-5 py-4 [animation-delay:-2.2s]">
            <span className="text-2xl">🇦🇺</span>
            <div>
              <p className="text-sm font-bold text-white">PR from day one</p>
              <p className="text-xs text-zinc-400">Australia subclass 189</p>
            </div>
          </div>
          <div className="glass animate-float -ml-6 mt-5 flex items-center gap-3 rounded-2xl px-5 py-4 [animation-delay:-4.5s]">
            <span className="text-2xl">🇪🇺</span>
            <div>
              <p className="text-sm font-bold text-white">4,500+ visas</p>
              <p className="text-xs text-zinc-400">Schengen & Europe</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <Reveal delay={400}>
          <div className="mt-20 grid grid-cols-2 gap-6 border-t border-white/5 pt-10 sm:grid-cols-4">
            {[
              { target: 15, suffix: "+", label: "Years of experience" },
              { target: 12700, suffix: "+", label: "Visas secured" },
              { target: 94, suffix: "%", label: "Success rate" },
              { target: 5, suffix: "", label: "Dream destinations" },
            ].map((s) => (
              <div key={s.label}>
                <AnimatedCounter
                  target={s.target}
                  suffix={s.suffix}
                  className="font-display text-4xl font-bold text-white sm:text-[2.6rem]"
                />
                <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Destinations ---------------- */

function Destinations() {
  const [first, ...rest] = DESTINATIONS;
  return (
    <section className="mx-auto mt-28 max-w-6xl px-4 sm:px-6" id="destinations">
      <Reveal>
        <SectionHeading
          eyebrow="Destinations"
          title="Where will your story begin?"
          subtitle="Five destinations, dozens of pathways — student, skilled, family, visit and business. Pick a flag to see exactly how we'd get you there."
        />
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Reveal className="md:col-span-2" delay={0}>
          <DestinationCard destination={first} size="large" />
        </Reveal>
        {rest.map((d, i) => (
          <Reveal key={d.slug} delay={(i + 1) * 90}>
            <DestinationCard destination={d} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Assessment band ---------------- */

function AssessmentBand() {
  return (
    <section className="mx-auto mt-28 max-w-6xl px-4 sm:px-6">
      <Reveal>
        <div className="conic-border glass relative overflow-hidden rounded-[2rem]">
          <div
            className="absolute -right-20 -top-20 size-64 rounded-full bg-violet-600/20 blur-3xl"
            aria-hidden
          />
          <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <p className="text-gradient text-xs font-bold uppercase tracking-[0.25em]">
                Free eligibility check
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Know where you stand — in 60 seconds
              </h2>
              <p className="mt-4 leading-relaxed text-zinc-400">
                Eight quick questions. An instant profile score. And a
                consultant&apos;s honest take on your strongest pathway —
                straight to your WhatsApp.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                {[
                  "No login, no fees, no spam",
                  "Scored like real immigration points systems",
                  "Results reviewed by a senior consultant",
                ].map((li) => (
                  <li key={li} className="flex items-center gap-2.5">
                    <span className="grid size-5 place-items-center rounded-full bg-emerald-500/20 text-[10px] font-bold text-emerald-400">
                      ✓
                    </span>
                    {li}
                  </li>
                ))}
              </ul>
              <Link
                href="/assessment/"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_50px_-12px_rgba(139,92,246,0.9)] transition-all duration-300 hover:scale-[1.03]"
              >
                Start the assessment
                <ArrowRight className="size-4.5" aria-hidden />
              </Link>
            </div>

            {/* Mini preview */}
            <div className="glass rounded-3xl p-6 sm:p-8" aria-hidden>
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>Question 3 of 8</span>
                <span>~60 seconds</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-[37%] rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500" />
              </div>
              <p className="mt-6 font-display text-xl font-bold text-white">
                Your age bracket?
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {["18–29", "30–39", "40–49", "50+"].map((o, i) => (
                  <div
                    key={o}
                    className={`rounded-xl px-4 py-3 text-sm font-medium ${
                      i === 0
                        ? "border border-violet-400/70 bg-violet-500/25 text-white"
                        : "glass text-zinc-400"
                    }`}
                  >
                    {o}
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                <span className="text-base">📲</span>
                Results delivered on WhatsApp with expert advice
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Why us ---------------- */

const WHY = [
  {
    icon: ShieldCheck,
    title: "Honest assessments",
    description:
      "We tell you your real chances — including when the answer is 'not yet'. No false promises, no wasted fees.",
  },
  {
    icon: FileCheck2,
    title: "Embassy-ready files",
    description:
      "Financials, attestations, cover letters, translations — prepared the way visa officers actually read them.",
  },
  {
    icon: MessagesSquare,
    title: "WhatsApp-first support",
    description:
      "Your consultant answers on WhatsApp — during business hours, usually within the hour. No call centres.",
  },
  {
    icon: Coins,
    title: "Transparent fees",
    description:
      "Fees agreed in writing before we start. Government charges always quoted separately, never marked up.",
  },
  {
    icon: Users,
    title: "Family applications",
    description:
      "Spouse, children, parents — we plan the whole family's move together so nobody gets left behind.",
  },
  {
    icon: GraduationCap,
    title: "Career-first planning",
    description:
      "We match courses and pathways to jobs and PR prospects — not to whichever university pays commission.",
  },
];

function WhyUs() {
  return (
    <section className="mx-auto mt-28 max-w-6xl px-4 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="Why MA Consultancy"
          title="The consultancy that treats your file like its own"
          subtitle="Thousands choose us — and stay with us through every visa in their family. Here's why."
        />
      </Reveal>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WHY.map((w, i) => (
          <Reveal key={w.title} delay={i * 70}>
            <div className="glass group h-full rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_24px_70px_-24px_rgba(139,92,246,0.5)]">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-500/20 via-violet-500/20 to-fuchsia-500/20 text-violet-300 transition-colors duration-300 group-hover:text-white">
                <w.icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold text-white">{w.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {w.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */

function Process() {
  return (
    <section className="relative mt-28 overflow-hidden py-24">
      <GradientBlobs gradientClass="from-violet-700 via-indigo-700 to-blue-700" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Five steps between you and the stamp"
            subtitle="A clear process, owned by one consultant from first message to boarding pass."
          />
        </Reveal>
        <div className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          {/* Connecting line */}
          <div
            className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-blue-500/60 via-violet-500/60 to-fuchsia-500/60 lg:left-0 lg:top-6 lg:h-px lg:w-full lg:bg-gradient-to-r"
            aria-hidden
          />
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 110}>
              <div className="relative pl-16 lg:pl-0 lg:pt-16">
                <span className="absolute left-0 top-0 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500 font-display text-base font-bold text-white shadow-[0_10px_30px_-8px_rgba(139,92,246,0.8)]">
                  {i + 1}
                </span>
                <h3 className="text-base font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {s.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */

const TESTIMONIALS = [
  {
    name: "Ahmed Raza",
    city: "Lahore",
    flag: "🇨🇦",
    quote:
      "Two refusals before I found MA Consultancy. They pulled my GCMS notes, rebuilt the file, and my study permit came in 9 weeks.",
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

function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure className="glass mx-3 w-80 shrink-0 rounded-3xl p-6">
      <div className="flex text-amber-400" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-3.5 fill-current" />
      ))}
      </div>
      <blockquote className="mt-4 text-sm leading-relaxed text-zinc-300">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-blue-500/30 via-violet-500/30 to-fuchsia-500/30 font-display text-sm font-bold text-white">
          {t.name[0]}
        </span>
        <div>
          <p className="text-sm font-semibold text-white">{t.name}</p>
          <p className="text-xs text-zinc-500">
            {t.city} → {t.flag}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

function Testimonials() {
  return (
    <section className="mt-28">
      <Reveal>
        <SectionHeading
          eyebrow="Success stories"
          title="12,700 journeys. Here are a few."
          subtitle="Real applicants, real outcomes — from first WhatsApp message to visa in hand."
        />
      </Reveal>
      <div className="mt-14 space-y-6">
        <Marquee speed={55}>
          {TESTIMONIALS.slice(0, 4).map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </Marquee>
        <Marquee speed={55} reverse>
          {TESTIMONIALS.slice(4).map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </Marquee>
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
    <section className="mx-auto mt-28 max-w-3xl px-4 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions every applicant asks"
        />
      </Reveal>
      <Reveal delay={120}>
        <div className="mt-12">
          <Faq items={HOME_FAQS} />
        </div>
      </Reveal>
    </section>
  );
}
