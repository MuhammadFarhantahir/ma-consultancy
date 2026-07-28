import Link from "next/link";
import { Clock, FileText, Search, Tag, Users } from "lucide-react";
import { prisma } from "@/lib/db";
import { getIcon } from "@/lib/icons";
import { VISA_CATEGORIES, type VisaCategory } from "@/lib/status";

export const metadata = { title: "All visas" };

const PER_PAGE = 50;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

const CATEGORY_STYLE: Record<VisaCategory, string> = {
  tourist: "bg-sky-100 text-sky-700",
  study: "bg-violet-100 text-violet-700",
  work: "bg-emerald-100 text-emerald-700",
  family: "bg-amber-100 text-amber-700",
};

type Search = {
  searchParams: Promise<{
    q?: string;
    country?: string;
    category?: string;
    page?: string;
  }>;
};

// Preserve the other filters when building a link, and reset paging.
const hrefWith = (
  current: Record<string, string | undefined>,
  patch: Record<string, string | undefined>,
) => {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...current, ...patch, page: undefined })) {
    if (v) params.set(k, v);
  }
  const qs = params.toString();
  return `/admin/catalog/visas/${qs ? `?${qs}` : ""}`;
};

export default async function AllVisasPage({ searchParams }: Search) {
  const sp = await searchParams;
  const q = sp.q?.trim() ?? "";
  const category = (VISA_CATEGORIES as readonly string[]).includes(
    sp.category ?? "",
  )
    ? (sp.category as VisaCategory)
    : undefined;
  const page = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);

  const countries = await prisma.country.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, flag: true },
  });
  const countryId = countries.some((c) => c.id === sp.country)
    ? sp.country
    : undefined;

  // SQLite's `contains` is already case-insensitive for ASCII — the `mode`
  // arg the Postgres provider takes is rejected here.
  const where = {
    ...(q ? { name: { contains: q } } : {}),
    ...(countryId ? { countryId } : {}),
    ...(category ? { category } : {}),
  };

  const [total, visas] = await Promise.all([
    prisma.visa.count({ where }),
    prisma.visa.findMany({
      where,
      orderBy: [{ country: { order: "asc" } }, { order: "asc" }],
      skip: (page - 1) * PER_PAGE,
      take: PER_PAGE,
      include: {
        country: { select: { flag: true, name: true } },
        _count: { select: { requirements: true, applications: true } },
      },
    }),
  ]);

  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const base = { q, country: countryId, category };
  const filters = [
    { label: "All types", href: hrefWith(base, { category: undefined }), on: !category },
    ...VISA_CATEGORIES.map((c) => ({
      label: cap(c),
      href: hrefWith(base, { category: c }),
      on: category === c,
    })),
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">All visas</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            {q || countryId || category
              ? `${total.toLocaleString("en-GB")} matching visa${total === 1 ? "" : "s"}.`
              : `${total.toLocaleString("en-GB")} visas across ${countries.length} countries.`}{" "}
            Open one to edit it or create an onboarding link.
          </p>
        </div>
        <Link
          href="/admin/catalog/"
          className="text-sm font-semibold text-navy-900 hover:text-red-600"
        >
          By country →
        </Link>
      </div>

      {/* Search + country */}
      <form
        method="get"
        className="mt-5 grid gap-3 sm:grid-cols-[1fr_220px_auto]"
      >
        {category && <input type="hidden" name="category" value={category} />}
        <label className="relative block">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
          <input
            name="q"
            defaultValue={q}
            placeholder="Search visa name…"
            aria-label="Search visa name"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-navy-900 outline-none transition focus:border-navy-900"
          />
        </label>
        <select
          name="country"
          defaultValue={countryId ?? ""}
          aria-label="Filter by country"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-navy-900"
        >
          <option value="">All countries</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>
              {c.flag} {c.name}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
        >
          Filter
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {filters.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              f.on
                ? "bg-navy-900 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-ivory"
            }`}
          >
            {f.label}
          </Link>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {visas.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">
            No visas match those filters.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {visas.map((v) => {
              const Icon = getIcon(v.icon);
              return (
                <li key={v.id}>
                  <Link
                    href={`/admin/catalog/visas/${v.id}/`}
                    className="flex flex-wrap items-center gap-4 px-5 py-4 transition hover:bg-ivory"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy-900/5 text-navy-900">
                      <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-navy-900">
                        {v.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {v.country.flag} {v.country.name}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-semibold ${
                            CATEGORY_STYLE[v.category as VisaCategory] ??
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {cap(v.category)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3.5" aria-hidden />
                          {v.processingTime || "—"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Tag className="size-3.5" aria-hidden />
                          {v.fee || "—"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FileText className="size-3.5" aria-hidden />
                          {v._count.requirements} req
                        </span>
                        {v._count.applications > 0 && (
                          <span className="inline-flex items-center gap-1 font-semibold text-navy-900">
                            <Users className="size-3.5" aria-hidden />
                            {v._count.applications} application
                            {v._count.applications === 1 ? "" : "s"}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {pages > 1 && (
        <div className="mt-5 flex items-center justify-between gap-3">
          <PageLink base={base} page={page - 1} disabled={page <= 1}>
            ← Previous
          </PageLink>
          <span className="text-sm text-slate-500">
            Page {page} of {pages}
          </span>
          <PageLink base={base} page={page + 1} disabled={page >= pages}>
            Next →
          </PageLink>
        </div>
      )}
    </div>
  );
}

function PageLink({
  base,
  page,
  disabled,
  children,
}: {
  base: Record<string, string | undefined>;
  page: number;
  disabled: boolean;
  children: React.ReactNode;
}) {
  if (disabled) {
    return (
      <span className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-300">
        {children}
      </span>
    );
  }
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(base)) if (v) params.set(k, v);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return (
    <Link
      href={`/admin/catalog/visas/${qs ? `?${qs}` : ""}`}
      className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-navy-900 transition hover:bg-ivory"
    >
      {children}
    </Link>
  );
}
