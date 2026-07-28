import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, FileText } from "lucide-react";
import Badge from "@/components/Badge";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { APP_STATUS_LABEL, APP_STATUS_STYLE, type AppStatus } from "@/lib/status";
import { fmtDate } from "@/lib/format";

export default async function PortalDashboardPage() {
  const session = await getSession();
  if (!session) redirect("/portal/login/");

  const applications = await prisma.application.findMany({
    where: { clientId: session.userId },
    orderBy: { updatedAt: "desc" },
    include: {
      visa: { include: { country: true } },
      _count: { select: { documents: true } },
    },
  });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">My applications</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Track progress and upload your documents securely.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-navy-900/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-white/60"
        >
          Browse visa options
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      {applications.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <FileText className="mx-auto size-8 text-slate-400" aria-hidden />
          <p className="mt-3 font-semibold text-navy-900">
            You haven&apos;t started an application yet
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Pick a visa on our site and choose{" "}
            <span className="font-semibold">Start application</span> to begin.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-700"
          >
            Browse visa options
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {applications.map((a) => (
            <li key={a.id}>
              <Link
                href={`/portal/applications/${a.id}/`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl" aria-hidden>
                      {a.visa.country.flag}
                    </span>
                    <div>
                      <p className="font-bold text-navy-900">{a.visa.name}</p>
                      <p className="text-xs text-slate-500">
                        {a.visa.country.name}
                      </p>
                    </div>
                  </div>
                  <Badge
                    label={APP_STATUS_LABEL[a.status as AppStatus]}
                    className={APP_STATUS_STYLE[a.status as AppStatus]}
                  />
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span>
                    {a._count.documents} document
                    {a._count.documents === 1 ? "" : "s"}
                  </span>
                  <span>Updated {fmtDate(a.updatedAt)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
