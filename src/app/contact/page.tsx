import type { Metadata } from "next";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import Faq from "@/components/Faq";
import GradientBlobs from "@/components/GradientBlobs";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { SITE, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Free Visa Consultation on WhatsApp",
  description:
    "Talk to an MA Consultancy visa expert today. WhatsApp +44 7766 411047 or email for a free consultation on USA, Canada, Australia, Europe and New Zealand visas.",
};

const PREP_CHECKLIST = [
  "CNIC (yours and any dependants')",
  "Passport — current and any previous",
  "Education documents and transcripts",
  "6-month bank statement (yours or your sponsor's)",
  "Employment or business proof",
  "IELTS / PTE score, if taken",
  "Any previous visa refusal letters",
];

const CONTACT_FAQS = [
  {
    q: "Is the consultation really free?",
    a: "Yes. Your first consultation — on WhatsApp or by call — is completely free. We only quote a fee once we've confirmed you have a realistic pathway and you decide to proceed.",
  },
  {
    q: "What languages do you speak?",
    a: "English, Urdu and Punjabi. Talk to us in whichever you're most comfortable with.",
  },
  {
    q: "How quickly do you reply?",
    a: "On WhatsApp, usually within the hour during business hours (Mon–Sat, 10am–7pm Pakistan time). Messages sent overnight are answered first thing next morning.",
  },
];

export default function ContactPage() {
  return (
    <main className="relative overflow-hidden">
      <GradientBlobs />
      <div className="bg-grid absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Talk to a consultant today"
            subtitle="No forms, no waiting lists. Message us and a real consultant replies — usually within the hour."
          />
        </Reveal>

        {/* Action cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <Reveal delay={0}>
            <a
              href={wa(
                "Hi MA Consultancy! I'd like a free consultation about my visa options."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/40 hover:shadow-[0_24px_70px_-24px_rgba(16,185,129,0.5)]"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <MessageCircle className="size-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-lg font-bold text-white">
                WhatsApp — fastest
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
                Message us right now and start your free consultation in
                minutes.
              </p>
              <p className="mt-5 text-sm font-semibold text-emerald-400">
                {SITE.phoneDisplay} →
              </p>
            </a>
          </Reveal>

          <Reveal delay={90}>
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                "Visa consultation enquiry"
              )}`}
              className="glass group flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-400/40 hover:shadow-[0_24px_70px_-24px_rgba(139,92,246,0.5)]"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-violet-500/15 text-violet-400">
                <Mail className="size-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-lg font-bold text-white">Email us</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
                Prefer writing it all down? Send your situation and documents —
                we reply with a considered assessment.
              </p>
              <p className="mt-5 break-all text-sm font-semibold text-violet-400">
                {SITE.email} →
              </p>
            </a>
          </Reveal>

          <Reveal delay={180}>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/40 hover:shadow-[0_24px_70px_-24px_rgba(59,130,246,0.5)]"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-blue-500/15 text-blue-400">
                <MapPin className="size-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-lg font-bold text-white">
                Visit our office
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
                {SITE.address}. Walk-ins welcome Monday to Saturday, 10am–7pm —
                consultations in English, Urdu &amp; Punjabi.
              </p>
              <p className="mt-5 text-sm font-semibold text-blue-400">
                Open in Google Maps →
              </p>
            </a>
          </Reveal>
        </div>

        {/* Prep checklist */}
        <Reveal>
          <div className="glass mt-20 rounded-[2rem] p-8 sm:p-10">
            <div className="grid items-start gap-10 lg:grid-cols-2">
              <div>
                <p className="text-gradient text-xs font-bold uppercase tracking-[0.25em]">
                  Come prepared
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  What to have ready for your first call
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  None of these are mandatory to start the conversation — but
                  the more you have on hand, the more precise your free
                  assessment will be.
                </p>
              </div>
              <ul className="space-y-3">
                {PREP_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-zinc-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4.5 shrink-0 text-emerald-400"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Contact FAQs */}
        <div className="mx-auto mt-20 max-w-3xl">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title="Before you message" />
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-10">
              <Faq items={CONTACT_FAQS} />
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
