import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, Plus } from "lucide-react";
import { prisma } from "@/lib/db";
import { ICON_NAMES } from "@/lib/icons";
import { VISA_CATEGORIES } from "@/lib/status";
import {
  createVisaAction,
  deleteCountryAction,
  updateCountryAction,
} from "@/app/actions/admin-catalog";

type Params = { params: Promise<{ id: string }> };

const field =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-navy-900";
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export default async function CountryEditorPage({ params }: Params) {
  const { id } = await params;
  const country = await prisma.country.findUnique({
    where: { id },
    include: {
      visas: {
        orderBy: { order: "asc" },
        include: {
          _count: { select: { requirements: true, applications: true } },
        },
      },
    },
  });
  if (!country) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/admin/catalog/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-navy-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Catalog
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-navy-900">
        {country.flag} {country.name}
      </h1>

      {/* Edit country */}
      <form
        action={updateCountryAction}
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <input type="hidden" name="id" value={country.id} />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Name</span>
            <input name="name" defaultValue={country.name} required className={field} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Short name</span>
            <input name="shortName" defaultValue={country.shortName} className={field} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Flag emoji</span>
            <input name="flag" defaultValue={country.flag} className={field} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Region</span>
            <input name="region" defaultValue={country.region} className={field} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Image path</span>
            <input name="image" defaultValue={country.image ?? ""} className={field} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Order</span>
            <input name="order" type="number" defaultValue={country.order} className={field} />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-semibold text-navy-900">Tagline</span>
            <input name="tagline" defaultValue={country.tagline ?? ""} className={field} />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-semibold text-navy-900">
              Meta description
            </span>
            <input
              name="metaDescription"
              defaultValue={country.metaDescription ?? ""}
              className={field}
            />
          </label>
        </div>
        <button
          type="submit"
          className="mt-5 rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
        >
          Save country
        </button>
      </form>

      {/* Visas */}
      <h2 className="mt-8 text-lg font-bold text-navy-900">
        Visas ({country.visas.length})
      </h2>
      <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {country.visas.length === 0 ? (
          <p className="p-5 text-sm text-slate-500">No visas yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {country.visas.map((v) => (
              <li key={v.id}>
                <Link
                  href={`/admin/catalog/visas/${v.id}/`}
                  className="flex items-center justify-between gap-3 px-5 py-3.5 transition hover:bg-ivory"
                >
                  <span className="min-w-0">
                    <span className="font-semibold text-navy-900">{v.name}</span>
                    <span className="mt-0.5 block text-xs text-slate-400">
                      {cap(v.category)} · {v.processingTime || "—"} ·{" "}
                      {v.fee || "—"} · {v._count.requirements} req
                      {v._count.applications > 0 && (
                        <span className="font-semibold text-navy-900">
                          {" "}
                          · {v._count.applications} application
                          {v._count.applications === 1 ? "" : "s"}
                        </span>
                      )}
                    </span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-slate-400" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Add visa */}
      <form
        action={createVisaAction}
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h3 className="font-bold text-navy-900">Add a visa</h3>
        <input type="hidden" name="countryId" value={country.id} />
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Name</span>
            <input name="name" required className={field} placeholder="Student Visa" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Category</span>
            <select name="category" defaultValue="study" className={field}>
              {VISA_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {cap(c)}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Icon</span>
            <select name="icon" defaultValue="Plane" className={field}>
              {ICON_NAMES.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Order</span>
            <input name="order" type="number" defaultValue={country.visas.length} className={field} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">
              Processing time
            </span>
            <input name="processingTime" className={field} placeholder="4–8 weeks" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Fee</span>
            <input name="fee" className={field} placeholder="From €75" />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-semibold text-navy-900">Description</span>
            <textarea name="description" rows={2} className={field} />
          </label>
        </div>
        <button
          type="submit"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
        >
          <Plus className="size-4" aria-hidden />
          Add visa
        </button>
      </form>

      {/* Danger */}
      <form
        action={deleteCountryAction}
        className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50/50 p-6"
      >
        <input type="hidden" name="id" value={country.id} />
        <p className="text-sm text-red-700">
          Delete this country and all its visas, requirements and — via any
          applications — their documents.
        </p>
        <button
          type="submit"
          className="rounded-full border border-red-300 bg-white px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100"
        >
          Delete country
        </button>
      </form>
    </div>
  );
}
