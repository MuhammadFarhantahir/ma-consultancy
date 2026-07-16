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
  waText = "Hi MA Consultancy! I'd like a free consultation about my visa options.",
}: Props) {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blue-600 via-violet-600 to-fuchsia-600 px-6 py-16 text-center sm:px-12 sm:py-20">
        <div
          className="absolute -top-24 -left-24 size-72 rounded-full bg-white/15 blur-3xl"
          aria-hidden
        />
        <div
          className="absolute -right-20 -bottom-28 size-80 rounded-full bg-ink-950/30 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/85">
            {subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton
              text={waText}
              className="!bg-white !text-ink-950 !shadow-[0_10px_40px_-10px_rgba(255,255,255,0.5)] hover:!bg-zinc-100"
            >
              WhatsApp us now
            </WhatsAppButton>
            <Link
              href="/assessment/"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:scale-[1.03] hover:bg-white/20"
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
