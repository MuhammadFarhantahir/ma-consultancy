import type { Metadata } from "next";
import GradientBlobs from "@/components/GradientBlobs";
import Quiz from "@/components/Quiz";

export const metadata: Metadata = {
  title: "Free Visa Eligibility Assessment — 60 Seconds, Instant Score",
  description:
    "Check your eligibility for USA, Canada, Australia, Europe and New Zealand visas in 60 seconds. Eight questions, instant profile score, expert advice on WhatsApp — free.",
};

export default function AssessmentPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <GradientBlobs />
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 sm:pt-36">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <p className="text-gradient text-xs font-bold uppercase tracking-[0.25em]">
            Free eligibility assessment
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Where do you really stand?
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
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
