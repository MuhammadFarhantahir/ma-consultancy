import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Coins, MessageCircle } from "lucide-react";
import type { CatalogVisa } from "@/lib/catalog";
import { getIcon } from "@/lib/icons";
import { wa } from "@/lib/site";

type Props = {
  visa: CatalogVisa;
  country: { shortName: string; flag: string };
};

export default function VisaTypeCard({ visa: v, country }: Props) {
  const Icon = getIcon(v.icon);
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-center gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
          <Icon className="size-6" strokeWidth={1.75} aria-hidden />
        </span>
        <h3 className="text-lg font-bold text-navy-900">{v.name}</h3>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        {v.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <span className="flex items-center gap-2 rounded-full bg-ivory px-3.5 py-1.5 text-xs font-semibold text-navy-900">
          <Clock className="size-3.5 text-red-600" aria-hidden />
          {v.processingTime}
        </span>
        <span className="flex items-center gap-2 rounded-full bg-ivory px-3.5 py-1.5 text-xs font-semibold text-navy-900">
          <Coins className="size-3.5 text-red-600" aria-hidden />
          {v.fee}
        </span>
      </div>
      <ul className="mt-5 flex-1 space-y-2">
        {v.requirements.map((r) => (
          <li key={r.id} className="flex items-start gap-2.5 text-sm text-slate-600">
            <CheckCircle2
              className="mt-0.5 size-4 shrink-0 text-emerald-500"
              aria-hidden
            />
            {r.label}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          href={`/portal/apply/${v.id}/`}
          className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-navy-700"
        >
          Start application
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <a
          href={wa(
            `Hi MA Consultant! I'd like to know more about the ${country.shortName} ${v.name}. Am I eligible?`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-700"
        >
          <MessageCircle className="size-4" aria-hidden />
          Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}
