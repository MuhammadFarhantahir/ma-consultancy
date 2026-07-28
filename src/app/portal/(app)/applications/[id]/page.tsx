import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import Badge from "@/components/Badge";
import UploadForm from "@/components/portal/UploadForm";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getIcon } from "@/lib/icons";
import { fmtBytes, fmtDate } from "@/lib/format";
import {
  APP_STATUS_LABEL,
  APP_STATUS_STYLE,
  DOC_STATUS_LABEL,
  DOC_STATUS_STYLE,
  type AppStatus,
  type DocStatus,
} from "@/lib/status";
import { submitApplicationAction } from "@/app/actions/applications";
import { deleteDocumentAction } from "@/app/actions/documents";

type Params = { params: Promise<{ id: string }> };

type Doc = {
  id: string;
  originalName: string;
  size: number;
  status: string;
  requirementId: string | null;
};

function DocRow({ doc }: { doc: Doc }) {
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
      <div className="flex items-center gap-3">
        <Badge
          label={DOC_STATUS_LABEL[doc.status as DocStatus]}
          className={DOC_STATUS_STYLE[doc.status as DocStatus]}
        />
        {doc.status !== "APPROVED" && (
          <form action={deleteDocumentAction}>
            <input type="hidden" name="documentId" value={doc.id} />
            <button
              type="submit"
              className="text-xs font-medium text-red-600 hover:text-red-700"
            >
              Remove
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default async function ApplicationDetailPage({ params }: Params) {
  const session = await getSession();
  if (!session) redirect("/portal/login/");

  const { id } = await params;
  const app = await prisma.application.findUnique({
    where: { id },
    include: {
      visa: {
        include: {
          country: true,
          requirements: { orderBy: { order: "asc" } },
        },
      },
      documents: { orderBy: { createdAt: "desc" } },
    },
  });
  // 404 rather than reveal that another client's application exists.
  if (!app || app.clientId !== session.userId) notFound();

  const status = app.status as AppStatus;
  const Icon = getIcon(app.visa.icon);

  const byReq: Record<string, Doc[]> = {};
  for (const d of app.documents) {
    const k = d.requirementId ?? "__other";
    (byReq[k] ??= []).push(d);
  }
  const canSubmit = status === "DRAFT" || status === "MORE_INFO";

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/portal/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-navy-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        My applications
      </Link>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
              <Icon className="size-6" strokeWidth={1.75} aria-hidden />
            </span>
            <div>
              <p className="text-sm text-slate-500">
                {app.visa.country.flag} {app.visa.country.name}
              </p>
              <h1 className="text-xl font-bold text-navy-900">
                {app.visa.name}
              </h1>
            </div>
          </div>
          <Badge label={APP_STATUS_LABEL[status]} className={APP_STATUS_STYLE[status]} />
        </div>

        {app.adminNote && (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <span className="font-semibold">Note from your consultant: </span>
            {app.adminNote}
          </div>
        )}

        <p className="mt-4 text-xs text-slate-500">
          Started {fmtDate(app.createdAt)} · updated {fmtDate(app.updatedAt)}
        </p>
      </div>

      {/* Requirements checklist */}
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
              {r.description && (
                <p className="mt-1.5 text-sm text-slate-600">{r.description}</p>
              )}
              {docs.length > 0 && (
                <div className="mt-4 space-y-2">
                  {docs.map((d) => (
                    <DocRow key={d.id} doc={d} />
                  ))}
                </div>
              )}
              <div className="mt-4">
                <UploadForm applicationId={app.id} requirementId={r.id} />
              </div>
            </div>
          );
        })}

        {/* Additional documents */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-navy-900">Additional documents</h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Anything else that supports your application.
          </p>
          {(byReq["__other"] ?? []).length > 0 && (
            <div className="mt-4 space-y-2">
              {(byReq["__other"] ?? []).map((d) => (
                <DocRow key={d.id} doc={d} />
              ))}
            </div>
          )}
          <div className="mt-4">
            <UploadForm applicationId={app.id} />
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {canSubmit ? (
          <form
            action={submitApplicationAction}
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <input type="hidden" name="applicationId" value={app.id} />
            <p className="text-sm text-slate-600">
              Uploaded everything? Submit your application for our team to review.
            </p>
            <button
              type="submit"
              className="rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-700"
            >
              Submit for review
            </button>
          </form>
        ) : (
          <p className="text-sm text-slate-600">
            Your application is with our team. We&apos;ll update the status here
            and message you on WhatsApp if anything else is needed.
          </p>
        )}
      </div>
    </div>
  );
}
