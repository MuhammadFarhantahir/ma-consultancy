import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { CATEGORIES } from "@/lib/categories";
import { createCountryAction } from "@/app/actions/admin-catalog";

export const metadata = { title: "Catalog" };

const field =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-navy-900";

export default async function CatalogPage() {
  const [countries, visaCount] = await Promise.all([
    prisma.country.findMany({
      orderBy: { order: "asc" },
      include: { _count: { select: { visas: true } } },
    }),
    prisma.visa.count(),
  ]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Visa catalog</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Countries, visas and their requirements drive both the public site
            and the client portal.
          </p>
        </div>
        <Link
          href="/admin/catalog/visas/"
          className="text-sm font-semibold text-navy-900 hover:text-red-600"
        >
          Browse all {visaCount.toLocaleString("en-GB")} visas →
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <ul className="divide-y divide-slate-100">
          {countries.map((c) => (
            <li key={c.id}>
              <Link
                href={`/admin/catalog/countries/${c.id}/`}
                className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-ivory"
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl" aria-hidden>
                    {c.flag}
                  </span>
                  <span className="font-semibold text-navy-900">{c.name}</span>
                  <span className="text-xs text-slate-400">/{c.slug}</span>
                </span>
                <span className="flex items-center gap-3 text-sm text-slate-500">
                  {c._count.visas} visa{c._count.visas === 1 ? "" : "s"}
                  <ChevronRight className="size-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Add country */}
      <form
        action={createCountryAction}
        className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h2 className="font-bold text-navy-900">Add a country</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Name</span>
            <input name="name" required className={field} placeholder="Germany" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">
              Slug (optional)
            </span>
            <input name="slug" className={field} placeholder="germany" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">
              Short name
            </span>
            <input name="shortName" className={field} placeholder="Germany" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Flag emoji</span>
            <input name="flag" className={field} placeholder="🇩🇪" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Region</span>
            <input name="region" className={field} placeholder="Europe" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">
              Image path (optional)
            </span>
            <input name="image" className={field} placeholder="/images/germany.jpg" />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-semibold text-navy-900">Tagline</span>
            <input name="tagline" className={field} />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-semibold text-navy-900">
              Meta description (SEO)
            </span>
            <input name="metaDescription" className={field} />
          </label>
        </div>
        <button
          type="submit"
          className="mt-5 rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
        >
          Add country
        </button>
      </form>

      <p className="mt-6 text-xs text-slate-400">
        Visa categories ({CATEGORIES.map((c) => c.name).join(", ")}) are a fixed
        set and aren&apos;t edited here.
      </p>
    </div>
  );
}
