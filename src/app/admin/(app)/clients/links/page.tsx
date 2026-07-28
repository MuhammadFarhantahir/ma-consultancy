import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import InviteList from "@/components/admin/InviteList";

export const metadata = { title: "Onboarding links" };

type Search = { searchParams: Promise<{ status?: string }> };

export default async function LinksPage({ searchParams }: Search) {
  const { status } = await searchParams;
  const active = status === "pending" || status === "used" ? status : null;

  const invites = await prisma.invite.findMany({
    where:
      active === "pending"
        ? { usedAt: null }
        : active === "used"
          ? { NOT: { usedAt: null } }
          : undefined,
    orderBy: { createdAt: "desc" },
    include: { visa: { include: { country: { select: { flag: true, name: true } } } } },
  });

  const filters = [
    { label: "All", href: "/admin/clients/links/", on: !active },
    { label: "Not used yet", href: "/admin/clients/links/?status=pending", on: active === "pending" },
    { label: "Used", href: "/admin/clients/links/?status=used", on: active === "used" },
  ];

  return (
    <div>
      <Link
        href="/admin/clients/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-navy-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Clients
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-navy-900">Onboarding links</h1>
      <p className="mt-1.5 text-sm text-slate-600">
        Create links from a visa page — open{" "}
        <Link
          href="/admin/catalog/visas/"
          className="font-semibold text-navy-900 hover:text-red-600"
        >
          All visas
        </Link>
        , pick the visa, then generate one per client.
      </p>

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

      <div className="mt-6">
        <InviteList
          invites={invites.map((i) => ({
            ...i,
            visaLabel: `${i.visa.country.flag} ${i.visa.country.name} · ${i.visa.name}`,
          }))}
          empty="No onboarding links yet."
        />
      </div>
    </div>
  );
}
