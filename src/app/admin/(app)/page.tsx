import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";
import Badge from "@/components/Badge";
import { prisma } from "@/lib/db";
import { APP_STATUS_LABEL, APP_STATUS_STYLE, type AppStatus } from "@/lib/status";
import { fmtDate } from "@/lib/format";

export default async function AdminDashboardPage() {
  const [clientCount, appCount, grouped, recent] = await Promise.all([
    prisma.user.count({ where: { role: "CLIENT" } }),
    prisma.application.count(),
    prisma.application.groupBy({ by: ["status"], _count: true }),
    prisma.application.findMany({
      orderBy: { updatedAt: "desc" },
      take: 8,
      include: { client: true, visa: { include: { country: true } } },
    }),
  ]);

  const byStatus = Object.fromEntries(grouped.map((g) => [g.status, g._count]));
  const open =
    (byStatus.SUBMITTED ?? 0) + (byStatus.IN_REVIEW ?? 0) + (byStatus.MORE_INFO ?? 0);

  const tiles = [
    { label: "Clients", value: clientCount },
    { label: "Applications", value: appCount },
    { label: "Awaiting action", value: open },
    { label: "Approved", value: byStatus.APPROVED ?? 0 },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-2xl font-bold text-navy-900">Dashboard</h1>
        <Link
          href="/admin/clients/new/"
          className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
        >
          <UserPlus className="size-4" aria-hidden />
          New client
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map((t) => (
          <div
            key={t.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-3xl font-bold text-navy-900">{t.value}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-lg font-bold text-navy-900">Recent applications</h2>
        <Link
          href="/admin/applications/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700"
        >
          View all
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {recent.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No applications yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recent.map((a) => (
              <li key={a.id}>
                <Link
                  href={`/admin/applications/${a.id}/`}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition hover:bg-ivory"
                >
                  <div>
                    <p className="font-semibold text-navy-900">
                      {a.client.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {a.visa.country.flag} {a.visa.name}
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
