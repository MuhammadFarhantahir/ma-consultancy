import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Link as LinkIcon, Plus } from "lucide-react";
import { prisma } from "@/lib/db";
import { ICON_NAMES } from "@/lib/icons";
import { VISA_CATEGORIES } from "@/lib/status";
import InviteList from "@/components/admin/InviteList";
import {
  createRequirementAction,
  deleteRequirementAction,
  deleteVisaAction,
  updateRequirementAction,
  updateVisaAction,
} from "@/app/actions/admin-catalog";
import { createInviteAction } from "@/app/actions/invites";

type Params = { params: Promise<{ id: string }> };

const field =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-navy-900";
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export default async function VisaEditorPage({ params }: Params) {
  const { id } = await params;
  const visa = await prisma.visa.findUnique({
    where: { id },
    include: {
      country: true,
      requirements: { orderBy: { order: "asc" } },
      invites: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!visa) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href={`/admin/catalog/countries/${visa.countryId}/`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-navy-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {visa.country.flag} {visa.country.name}
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-navy-900">{visa.name}</h1>

      {/* Edit visa */}
      <form
        action={updateVisaAction}
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <input type="hidden" name="id" value={visa.id} />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className="text-sm font-semibold text-navy-900">Name</span>
            <input name="name" defaultValue={visa.name} required className={field} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Category</span>
            <select name="category" defaultValue={visa.category} className={field}>
              {VISA_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {cap(c)}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Icon</span>
            <select name="icon" defaultValue={visa.icon} className={field}>
              {ICON_NAMES.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">
              Processing time
            </span>
            <input name="processingTime" defaultValue={visa.processingTime} className={field} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Fee</span>
            <input name="fee" defaultValue={visa.fee} className={field} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">Order</span>
            <input name="order" type="number" defaultValue={visa.order} className={field} />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-semibold text-navy-900">Description</span>
            <textarea name="description" rows={3} defaultValue={visa.description} className={field} />
          </label>
        </div>
        <button
          type="submit"
          className="mt-5 rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
        >
          Save visa
        </button>
      </form>

      {/* Requirements */}
      <h2 className="mt-8 text-lg font-bold text-navy-900">
        Requirements ({visa.requirements.length})
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Each becomes a document the client uploads in their portal.
      </p>

      <div className="mt-4 space-y-3">
        {visa.requirements.map((r) => (
          <div
            key={r.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <form action={updateRequirementAction} className="space-y-3">
              <input type="hidden" name="id" value={r.id} />
              <div className="grid gap-3 sm:grid-cols-[1fr_90px]">
                <input
                  name="label"
                  defaultValue={r.label}
                  required
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 outline-none focus:border-navy-900"
                />
                <input
                  name="order"
                  type="number"
                  defaultValue={r.order}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-navy-900"
                />
              </div>
              <input
                name="description"
                defaultValue={r.description ?? ""}
                placeholder="Description (optional)"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-navy-900 outline-none focus:border-navy-900"
              />
              <div className="flex items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-sm text-slate-600">
                  <input type="checkbox" name="required" defaultChecked={r.required} />
                  Required
                </label>
                <button
                  type="submit"
                  className="rounded-full bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-navy-700"
                >
                  Save
                </button>
              </div>
            </form>
            <form action={deleteRequirementAction} className="mt-2 text-right">
              <input type="hidden" name="id" value={r.id} />
              <button
                type="submit"
                className="text-xs font-medium text-red-600 hover:text-red-700"
              >
                Remove requirement
              </button>
            </form>
          </div>
        ))}
      </div>

      {/* Add requirement */}
      <form
        action={createRequirementAction}
        className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <input type="hidden" name="visaId" value={visa.id} />
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            name="label"
            required
            placeholder="New requirement label"
            className={field.replace("mt-1.5 ", "")}
          />
          <input
            name="description"
            placeholder="Description (optional)"
            className={field.replace("mt-1.5 ", "")}
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" name="required" defaultChecked />
            Required
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-navy-700"
          >
            <Plus className="size-4" aria-hidden />
            Add requirement
          </button>
        </div>
      </form>

      {/* Onboarding links */}
      <h2 className="mt-10 text-lg font-bold text-navy-900">
        Onboarding links ({visa.invites.length})
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Generate a personalised link for one client, then send it on WhatsApp.
        Opening it creates their account and drops them straight on this visa&apos;s
        upload checklist. Each link works once.
      </p>

      <form
        action={createInviteAction}
        className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <input type="hidden" name="visaId" value={visa.id} />
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            name="name"
            required
            placeholder="Client name"
            className={field.replace("mt-1.5 ", "")}
          />
          <input
            name="email"
            type="email"
            placeholder="Email (optional)"
            className={field.replace("mt-1.5 ", "")}
          />
          <input
            name="phone"
            type="tel"
            placeholder="Phone (optional)"
            className={field.replace("mt-1.5 ", "")}
          />
        </div>
        <input
          name="note"
          placeholder="Note for the file (optional)"
          className={field.replace("mt-1.5 ", "mt-3 ")}
        />
        <button
          type="submit"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-navy-700"
        >
          <LinkIcon className="size-4" aria-hidden />
          Create onboarding link
        </button>
      </form>

      <div className="mt-4">
        <InviteList
          invites={visa.invites}
          empty="No onboarding links for this visa yet."
        />
      </div>

      {/* Danger */}
      <form
        action={deleteVisaAction}
        className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50/50 p-6"
      >
        <input type="hidden" name="id" value={visa.id} />
        <input type="hidden" name="countryId" value={visa.countryId} />
        <p className="text-sm text-red-700">Delete this visa and its requirements.</p>
        <button
          type="submit"
          className="rounded-full border border-red-300 bg-white px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100"
        >
          Delete visa
        </button>
      </form>
    </div>
  );
}
