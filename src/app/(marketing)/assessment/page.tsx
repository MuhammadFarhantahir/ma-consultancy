import type { Metadata } from "next";
import Quiz from "@/components/Quiz";

export const metadata: Metadata = {
  title: "Free Visa Eligibility Assessment — 60 Seconds, Instant Score",
  description:
    "Check your eligibility for USA, Canada, Australia, Europe and New Zealand visas in 60 seconds. Eight questions, instant profile score, expert advice on WhatsApp — free.",
};

export default function AssessmentPage() {
  return (
    <main className="min-h-screen bg-ivory">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pt-16">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600">
            Free eligibility assessment
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Where do you really stand?
          </h1>
          <span
            className="mx-auto mt-4 block h-1 w-16 rounded-full bg-red-600"
            aria-hidden
          />
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Eight quick questions — scored the way immigration systems actually
            score you. Your result goes straight to a senior consultant on
            WhatsApp.
          </p>
        </div>
        <Quiz />
      </div>
    </main>
  );
}
