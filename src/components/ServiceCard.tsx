import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/lib/categories";
import { getIcon } from "@/lib/icons";

export default function ServiceCard({ category: c }: { category: Category }) {
  const Icon = getIcon(c.icon);
  return (
    <Link
      href={`/visa-categories/${c.slug}/`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-navy-900/20 hover:shadow-[0_24px_60px_-24px_rgba(22,48,94,0.35)]"
    >
      <span
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-navy-900 to-red-600 transition-transform duration-300 group-hover:scale-x-100"
        aria-hidden
      />
      <span className="grid size-13 place-items-center rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 text-white shadow-[0_10px_24px_-10px_rgba(22,48,94,0.6)] transition-transform duration-300 group-hover:scale-105">
        <Icon className="size-6" strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className="mt-5 text-lg font-bold text-navy-900">{c.name}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
        {c.blurb}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 transition-colors group-hover:text-red-700">
        Learn More
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      </span>
    </Link>
  );
}
