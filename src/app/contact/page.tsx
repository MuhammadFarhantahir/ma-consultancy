import type { Metadata } from "next";
import { CheckCircle2, Mail, MapPin, MessageCircle } from "lucide-react";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { SITE, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Free Visa Consultation on WhatsApp",
  description:
    "Talk to an MA Consultant visa expert today. WhatsApp +44 7766 411047 or email for a free consultation on USA, Canada, Australia, Europe and New Zealand visas.",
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
    <main>
      <div className="bg-ivory">
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-16">
          <Reveal>
            <SectionHeading
              eyebrow="Contact Us"
              title="Talk to a consultant today"
              subtitle="No forms, no waiting lists. Message us and a real consultant replies — usually within the hour."
            />
          </Reveal>

          {/* Action cards */}
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <Reveal delay={0}>
              <a
                href={wa(
                  "Hi MA Consultant! I'd like a free consultation about my visa options."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-500/50 hover:shadow-xl"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                  <MessageCircle className="size-6" aria-hidden />
                </span>
                <h2 className="mt-5 font-sans text-lg font-bold text-navy-900">
                  WhatsApp — fastest
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  Message us right now and start your free consultation in
                  minutes.
                </p>
                <p className="mt-5 text-sm font-semibold text-emerald-600">
                  {SITE.phoneDisplay} →
                </p>
              </a>
            </Reveal>

            <Reveal delay={90}>
              <a
                href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                  "Visa consultation enquiry"
                )}`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-900/40 hover:shadow-xl"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-ivory text-navy-900">
                  <Mail className="size-6" aria-hidden />
                </span>
                <h2 className="mt-5 font-sans text-lg font-bold text-navy-900">
                  Email us
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  Prefer writing it all down? Send your situation and documents
                  — we reply with a considered assessment.
                </p>
                <p className="mt-5 break-all text-sm font-semibold text-navy-900">
                  {SITE.email} →
                </p>
              </a>
            </Reveal>

            <Reveal delay={180}>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-red-600/40 hover:shadow-xl"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-red-50 text-red-600">
                  <MapPin className="size-6" aria-hidden />
                </span>
                <h2 className="mt-5 font-sans text-lg font-bold text-navy-900">
                  Visit our office
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {SITE.address}. Walk-ins welcome Monday to Saturday, 10am–7pm
                  — consultations in English, Urdu &amp; Punjabi.
                </p>
                <p className="mt-5 text-sm font-semibold text-red-600">
                  Open in Google Maps →
                </p>
              </a>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Prep checklist */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mt-20 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="grid items-start gap-10 lg:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600">
                  Come prepared
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                  What to have ready for your first call
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  None of these are mandatory to start the conversation — but
                  the more you have on hand, the more precise your free
                  assessment will be.
                </p>
              </div>
              <ul className="space-y-3">
                {PREP_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-600"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4.5 shrink-0 text-emerald-500"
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
        <div className="mx-auto mt-20 max-w-3xl pb-4">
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
