import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

type Props = {
  title?: string;
  subtitle?: string;
  waText?: string;
};

export default function CtaBand({
  title = "Your visa journey starts with one message",
  subtitle = "Free consultation. Honest assessment. A consultant who answers on WhatsApp — today.",
  waText = "Hi MA Consultant! I'd like a free consultation about my visa options.",
}: Props) {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 px-6 py-16 text-center sm:px-12 sm:py-20">
        <div className="bg-dots absolute inset-0 opacity-60" aria-hidden />
        <div
          className="absolute -left-20 -top-24 size-72 rounded-full bg-navy-700/50 blur-3xl"
          aria-hidden
        />
        <div
          className="absolute -bottom-28 -right-20 size-80 rounded-full bg-red-600/25 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton text={waText}>WhatsApp us now</WhatsAppButton>
            <Link
              href="/assessment/"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-white/10"
            >
              Take the free assessment
              <ArrowRight className="size-4.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
