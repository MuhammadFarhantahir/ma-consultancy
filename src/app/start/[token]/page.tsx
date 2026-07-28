import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, Clock, MessageCircle, Tag } from "lucide-react";
import { prisma } from "@/lib/db";
import { getIcon } from "@/lib/icons";
import { SITE, WA_DEFAULT } from "@/lib/site";
import Logo from "@/components/Logo";
import { StartForm } from "@/components/auth/forms";

// Private, one-per-client link — never indexed.
export const metadata: Metadata = {
  title: "Start your application",
  robots: { index: false, follow: false },
};

// Nothing here reads cookies or headers, so Next would happily serve this from
// the full route cache in production — a spent link would keep rendering the
// live signup form. Every request must re-check the token against the DB.
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ token: string }> };

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="mx-auto block w-fit"
          aria-label={`${SITE.name} — home`}
        >
          <Logo size={48} />
        </Link>
        {children}
      </div>
    </div>
  );
}

export default async function StartPage({ params }: Params) {
  const { token } = await params;
  const invite = await prisma.invite.findUnique({
    where: { token },
    include: {
      visa: {
        include: { country: true, requirements: { orderBy: { order: "asc" } } },
      },
    },
  });

  if (!invite || invite.usedAt) {
    return (
      <Shell>
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-navy-900">
            This link is no longer valid
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {invite?.usedAt
              ? "It has already been used to start an application. Sign in to pick up where you left off."
              : "It may have expired or been replaced. Message us and we'll send you a fresh one."}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/portal/login/"
              className="rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-700"
            >
              Sign in to my portal
            </Link>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition hover:bg-ivory"
            >
              <MessageCircle className="size-4" aria-hidden />
              WhatsApp us
            </a>
          </div>
        </div>
      </Shell>
    );
  }

  const { visa } = invite;
  const Icon = getIcon(visa.icon);

  return (
    <Shell>
      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm text-slate-500">
          Hi {invite.name} — your consultant has prepared this for you.
        </p>

        <div className="mt-5 flex items-center gap-4">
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

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3.5 py-1.5 text-xs font-semibold text-navy-900">
            <Clock className="size-3.5 text-red-600" aria-hidden />
            {visa.processingTime}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3.5 py-1.5 text-xs font-semibold text-navy-900">
            <Tag className="size-3.5 text-red-600" aria-hidden />
            {visa.fee}
          </span>
        </div>

        {visa.requirements.length > 0 && (
          <div className="mt-7">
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
      </div>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-bold text-navy-900">
          Create your secure account
        </h2>
        <p className="mt-1.5 mb-6 text-sm text-slate-600">
          Your documents stay private and only your consultant can see them.
        </p>
        <StartForm
          token={token}
          name={invite.name}
          email={invite.email ?? undefined}
          phone={invite.phone ?? undefined}
        />
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        Fees and processing times are indicative — a consultant confirms your
        case after review.
      </p>
    </Shell>
  );
}
