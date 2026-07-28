import Link from "next/link";
import { Trash2 } from "lucide-react";
import CopyButton from "@/components/admin/CopyButton";
import { deleteInviteAction } from "@/app/actions/invites";
import { fmtDate } from "@/lib/format";
import { SITE } from "@/lib/site";

export type InviteRow = {
  id: string;
  token: string;
  name: string;
  email: string | null;
  phone: string | null;
  createdAt: Date;
  usedAt: Date | null;
  applicationId: string | null;
  /** Shown only on the cross-visa index, where rows span different visas. */
  visaLabel?: string;
};

export const inviteUrl = (token: string) => `${SITE.url}/start/${token}/`;

// Shared by the visa editor and /admin/clients/links/.
export default function InviteList({
  invites,
  empty,
}: {
  invites: InviteRow[];
  empty: string;
}) {
  if (invites.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500 shadow-sm">
        {empty}
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {invites.map((i) => {
        const url = inviteUrl(i.token);
        return (
          <li
            key={i.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-navy-900">{i.name}</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {[i.email, i.phone].filter(Boolean).join(" · ") ||
                    "No contact details"}
                </p>
                {i.visaLabel && (
                  <p className="mt-1 text-xs text-slate-500">{i.visaLabel}</p>
                )}
              </div>
              {i.usedAt ? (
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Used {fmtDate(i.usedAt)}
                </span>
              ) : (
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                  Not used yet
                </span>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <code className="min-w-0 flex-1 truncate rounded-lg bg-ivory px-3 py-2 text-xs text-navy-900">
                {url}
              </code>
              <CopyButton value={url} />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                Created {fmtDate(i.createdAt)}
              </p>
              <div className="flex items-center gap-4">
                {i.applicationId && (
                  <Link
                    href={`/admin/applications/${i.applicationId}/`}
                    className="text-xs font-semibold text-navy-900 hover:text-red-600"
                  >
                    Open application →
                  </Link>
                )}
                <form action={deleteInviteAction}>
                  <input type="hidden" name="id" value={i.id} />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="size-3.5" aria-hidden />
                    Delete
                  </button>
                </form>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
