import Link from "next/link";
import { Link as LinkIcon, UserPlus } from "lucide-react";
import Badge from "@/components/Badge";
import { prisma } from "@/lib/db";
import { APP_STATUS_LABEL, APP_STATUS_STYLE, type AppStatus } from "@/lib/status";
import { fmtDate } from "@/lib/format";

export const metadata = { title: "Clients" };

export default async function ClientsPage() {
  const clients = await prisma.user.findMany({
    where: { role: "CLIENT" },
    orderBy: { createdAt: "desc" },
    include: {
      applications: {
        orderBy: { updatedAt: "desc" },
        include: { visa: { include: { country: true } } },
      },
    },
  });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Clients</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            {clients.length} client{clients.length === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/admin/clients/links/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-red-600"
          >
            <LinkIcon className="size-4" aria-hidden />
            Onboarding links
          </Link>
          <Link
            href="/admin/clients/new/"
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-700"
          >
            <UserPlus className="size-4" aria-hidden />
            New client
          </Link>
        </div>
      </div>

      {clients.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No clients yet. Create one to set up their portal.
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {clients.map((c) => (
            <li
              key={c.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-navy-900">{c.name}</p>
                  <p className="text-sm text-slate-500">
                    {c.email}
                    {c.phone ? ` · ${c.phone}` : ""}
                  </p>
                </div>
                <span className="text-xs text-slate-400">
                  Joined {fmtDate(c.createdAt)}
                </span>
              </div>
              {c.applications.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.applications.map((a) => (
                    <Link
                      key={a.id}
                      href={`/admin/applications/${a.id}/`}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 transition hover:bg-ivory"
                    >
                      {a.visa.country.flag} {a.visa.name}
                      <Badge
                        label={APP_STATUS_LABEL[a.status as AppStatus]}
                        className={APP_STATUS_STYLE[a.status as AppStatus]}
                      />
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
