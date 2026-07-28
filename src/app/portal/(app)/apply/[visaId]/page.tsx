import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getIcon } from "@/lib/icons";
import { createApplicationAction } from "@/app/actions/applications";

type Params = { params: Promise<{ visaId: string }> };

export default async function ApplyPage({ params }: Params) {
  const session = await getSession();
  if (!session) redirect("/portal/login/");

  const { visaId } = await params;
  const visa = await prisma.visa.findUnique({
    where: { id: visaId },
    include: {
      country: true,
      requirements: { orderBy: { order: "asc" } },
    },
  });
  if (!visa) notFound();

  // Don't create duplicates — jump to the existing application.
  const existing = await prisma.application.findFirst({
    where: { clientId: session.userId, visaId },
    select: { id: true },
  });
  if (existing) redirect(`/portal/applications/${existing.id}/`);

  const Icon = getIcon(visa.icon);

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/portal/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-navy-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        My applications
      </Link>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-white">
            <Icon className="size-6" strokeWidth={1.75} aria-hidden />
          </span>
          <div>
            <p className="text-sm text-slate-500">
              {visa.country.flag} {visa.country.name}
            </p>
            <h1 className="text-xl font-bold text-navy-900">{visa.name}</h1>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          {visa.description}
        </p>

        {visa.requirements.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-semibold text-navy-900">
              You&apos;ll be asked to upload:
            </p>
            <ul className="mt-3 space-y-2">
              {visa.requirements.map((r) => (
                <li
                  key={r.id}
                  className="flex items-start gap-2.5 text-sm text-slate-600"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-emerald-500"
                    aria-hidden
                  />
                  {r.label}
                  {!r.required && (
                    <span className="text-xs text-slate-400">(optional)</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        <form action={createApplicationAction} className="mt-8 space-y-4">
          <input type="hidden" name="visaId" value={visa.id} />
          <label className="block">
            <span className="text-sm font-semibold text-navy-900">
              Anything we should know? (optional)
            </span>
            <textarea
              name="note"
              rows={3}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-navy-900"
              placeholder="Your goal, timeline, or any questions…"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-700"
          >
            Create my application
          </button>
          <p className="text-center text-xs text-slate-500">
            Fees and processing times are indicative — a consultant confirms your
            case after review.
          </p>
        </form>
      </div>
    </div>
  );
}
