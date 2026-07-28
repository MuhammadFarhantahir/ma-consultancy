import Link from "next/link";
import Badge from "@/components/Badge";
import { prisma } from "@/lib/db";
import {
  APP_STATUSES,
  APP_STATUS_LABEL,
  APP_STATUS_STYLE,
  type AppStatus,
} from "@/lib/status";
import { fmtDate } from "@/lib/format";

export const metadata = { title: "Applications" };

type Search = { searchParams: Promise<{ status?: string }> };

export default async function ApplicationsPage({ searchParams }: Search) {
  const { status } = await searchParams;
  const active = (APP_STATUSES as readonly string[]).includes(status ?? "")
    ? (status as AppStatus)
    : null;

  const applications = await prisma.application.findMany({
    where: active ? { status: active } : undefined,
    orderBy: { updatedAt: "desc" },
    include: {
      client: true,
      visa: { include: { country: true } },
      _count: { select: { documents: true } },
    },
  });

  const filters: { label: string; href: string; on: boolean }[] = [
    { label: "All", href: "/admin/applications/", on: !active },
    ...APP_STATUSES.map((s) => ({
      label: APP_STATUS_LABEL[s],
      href: `/admin/applications/?status=${s}`,
      on: active === s,
    })),
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy-900">Applications</h1>

      <div className="mt-5 flex flex-wrap gap-2">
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
        {applications.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No applications here.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {applications.map((a) => (
              <li key={a.id}>
                <Link
                  href={`/admin/applications/${a.id}/`}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition hover:bg-ivory"
                >
                  <div>
                    <p className="font-semibold text-navy-900">{a.client.name}</p>
                    <p className="text-xs text-slate-500">
                      {a.visa.country.flag} {a.visa.name} · {a._count.documents}{" "}
                      doc{a._count.documents === 1 ? "" : "s"}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-slate-400">
                      {fmtDate(a.updatedAt)}
                    </span>
                    <Badge
                      label={APP_STATUS_LABEL[a.status as AppStatus]}
                      className={APP_STATUS_STYLE[a.status as AppStatus]}
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
