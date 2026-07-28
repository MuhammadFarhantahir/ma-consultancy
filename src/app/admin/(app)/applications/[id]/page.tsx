import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, Mail, Phone } from "lucide-react";
import Badge from "@/components/Badge";
import { prisma } from "@/lib/db";
import { getIcon } from "@/lib/icons";
import { fmtBytes, fmtDate } from "@/lib/format";
import {
  APP_STATUSES,
  APP_STATUS_LABEL,
  APP_STATUS_STYLE,
  DOC_STATUS_LABEL,
  DOC_STATUS_STYLE,
  type AppStatus,
  type DocStatus,
} from "@/lib/status";
import {
  updateApplicationStatusAction,
  updateDocumentStatusAction,
} from "@/app/actions/admin-review";

type Params = { params: Promise<{ id: string }> };

type Doc = {
  id: string;
  originalName: string;
  size: number;
  status: string;
  requirementId: string | null;
};

function DocReviewRow({ doc }: { doc: Doc }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-ivory/60 px-3.5 py-2.5">
      <div className="flex items-center gap-2.5">
        <a
          href={`/api/documents/${doc.id}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-navy-700"
        >
          <Download className="size-4 text-red-600" aria-hidden />
          {doc.originalName}
        </a>
        <span className="text-xs text-slate-400">{fmtBytes(doc.size)}</span>
      </div>
      <div className="flex items-center gap-2">
        <Badge
          label={DOC_STATUS_LABEL[doc.status as DocStatus]}
          className={DOC_STATUS_STYLE[doc.status as DocStatus]}
        />
        {doc.status !== "APPROVED" && (
          <form action={updateDocumentStatusAction}>
            <input type="hidden" name="documentId" value={doc.id} />
            <input type="hidden" name="status" value="APPROVED" />
            <button
              type="submit"
              className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white transition hover:bg-emerald-600"
            >
              Approve
            </button>
          </form>
        )}
        {doc.status !== "REJECTED" && (
          <form action={updateDocumentStatusAction}>
            <input type="hidden" name="documentId" value={doc.id} />
            <input type="hidden" name="status" value="REJECTED" />
            <button
              type="submit"
              className="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-50"
            >
              Reject
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default async function AdminApplicationPage({ params }: Params) {
  const { id } = await params;
  const app = await prisma.application.findUnique({
    where: { id },
    include: {
      client: true,
      visa: {
        include: {
          country: true,
          requirements: { orderBy: { order: "asc" } },
        },
      },
      documents: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!app) notFound();

  const status = app.status as AppStatus;
  const Icon = getIcon(app.visa.icon);
  const byReq: Record<string, Doc[]> = {};
  for (const d of app.documents) {
    const k = d.requirementId ?? "__other";
    (byReq[k] ??= []).push(d);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/admin/applications/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-navy-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Applications
      </Link>

      {/* Client + visa */}
      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-lg font-bold text-navy-900">{app.client.name}</p>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
              <a
                href={`mailto:${app.client.email}`}
                className="inline-flex items-center gap-1.5 hover:text-navy-900"
              >
                <Mail className="size-3.5" aria-hidden />
                {app.client.email}
              </a>
              {app.client.phone && (
                <a
                  href={`tel:${app.client.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-navy-900"
                >
                  <Phone className="size-3.5" aria-hidden />
                  {app.client.phone}
                </a>
              )}
            </div>
          </div>
          <Badge label={APP_STATUS_LABEL[status]} className={APP_STATUS_STYLE[status]} />
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
            <Icon className="size-5.5" strokeWidth={1.75} aria-hidden />
          </span>
          <div>
            <p className="font-bold text-navy-900">{app.visa.name}</p>
            <p className="text-xs text-slate-500">
              {app.visa.country.flag} {app.visa.country.name} · started{" "}
              {fmtDate(app.createdAt)}
            </p>
          </div>
        </div>

        {app.note && (
          <div className="mt-4 rounded-xl bg-ivory px-4 py-3 text-sm text-slate-600">
            <span className="font-semibold text-navy-900">Client note: </span>
            {app.note}
          </div>
        )}
      </div>

      {/* Documents by requirement */}
      <div className="mt-6 space-y-4">
        {app.visa.requirements.map((r) => {
          const docs = byReq[r.id] ?? [];
          return (
            <div
              key={r.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-bold text-navy-900">{r.label}</h2>
                <Badge
                  label={r.required ? "Required" : "Optional"}
                  className={
                    r.required
                      ? "bg-navy-900/10 text-navy-900"
                      : "bg-slate-100 text-slate-500"
                  }
                />
              </div>
              {docs.length > 0 ? (
                <div className="mt-4 space-y-2">
                  {docs.map((d) => (
                    <DocReviewRow key={d.id} doc={d} />
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-400">Not uploaded yet.</p>
              )}
            </div>
          );
        })}

        {(byReq["__other"] ?? []).length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-navy-900">Additional documents</h2>
            <div className="mt-4 space-y-2">
              {(byReq["__other"] ?? []).map((d) => (
                <DocReviewRow key={d.id} doc={d} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Status control */}
      <form
        action={updateApplicationStatusAction}
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h2 className="font-bold text-navy-900">Update status</h2>
        <input type="hidden" name="applicationId" value={app.id} />
        <div className="mt-4 grid gap-4 sm:grid-cols-[200px_1fr] sm:items-start">
          <select
            name="status"
            defaultValue={status}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900 outline-none focus:border-navy-900"
          >
            {APP_STATUSES.map((s) => (
              <option key={s} value={s}>
                {APP_STATUS_LABEL[s]}
              </option>
            ))}
          </select>
          <textarea
            name="adminNote"
            rows={2}
            defaultValue={app.adminNote ?? ""}
            placeholder="Note to the client (shown on their portal) — e.g. what's missing…"
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 outline-none focus:border-navy-900"
          />
        </div>
        <button
          type="submit"
          className="mt-4 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-700"
        >
          Save
        </button>
      </form>
    </div>
  );
}
