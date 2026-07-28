import type { Metadata } from "next";
import {
  Coins,
  FileCheck2,
  GraduationCap,
  MessagesSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import CtaBand from "@/components/CtaBand";
import LandmarksArt from "@/components/LandmarksArt";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { PROCESS_STEPS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — The Consultancy That Treats Your File Like Its Own",
  description:
    "MA Consultant is a visa and immigration consultancy serving Pakistani students, professionals and families — 15+ years of experience, 12,700+ visas secured across the USA, Canada, Australia, Europe and New Zealand.",
};

const VALUES = [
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

const STATS = [
  { target: 15, suffix: "+", label: "Years of experience" },
  { target: 12700, suffix: "+", label: "Visas secured" },
  { target: 94, suffix: "%", label: "Success rate" },
  { target: 5, suffix: "", label: "Dream destinations" },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ivory">
        <LandmarksArt className="absolute inset-x-0 bottom-0 h-40 text-navy-900/[0.07] sm:h-52" />
        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-red-600">
              <span className="h-px w-10 bg-red-600" aria-hidden />
              About Us
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl">
              The consultancy that treats your file{" "}
              <span className="font-script text-[1.1em] font-normal text-red-600">
                like its own.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-7 max-w-2xl space-y-4 text-lg leading-relaxed text-slate-600">
              <p>
                MA Consultant helps Pakistani students, professionals and
                families secure visas for the USA, Canada, Australia, Europe
                and New Zealand — from the first free assessment to the visa in
                your passport.
              </p>
              <p>
                Over 15 years we&apos;ve built our reputation on one thing:
                honesty. We&apos;d rather tell you &ldquo;not yet, and
                here&apos;s what to fix&rdquo; than take a fee for an
                application that was never going to succeed. That honesty is
                why our clients come back for every visa in their family — and
                why our success rate stays above 90%.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-950">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4">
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

      {/* Values */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Why MA Consultant"
            title="What we stand for"
            subtitle="Thousands choose us — and stay with us through every visa in their family. Here's why."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((w, i) => (
            <Reveal key={w.title} delay={i * 70}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="grid size-12 place-items-center rounded-xl bg-ivory text-navy-900">
                  <w.icon className="size-6" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mt-5 font-sans text-lg font-bold text-navy-900">
                  {w.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {w.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mt-24 bg-ivory py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="Five steps between you and the stamp"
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
        </div>
      </section>

      <div className="mt-24">
        <CtaBand
          title="Let's talk about your future"
          subtitle="A senior consultant reviews your goals and gives you an honest read — free, on WhatsApp."
        />
      </div>
    </main>
  );
}
