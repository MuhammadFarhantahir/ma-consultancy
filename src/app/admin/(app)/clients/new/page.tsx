import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import NewClientForm from "@/components/admin/NewClientForm";
import { prisma } from "@/lib/db";

export const metadata = { title: "New client" };

export default async function NewClientPage() {
  const visas = await prisma.visa.findMany({
    orderBy: [{ country: { order: "asc" } }, { order: "asc" }],
    include: { country: true },
  });
  const visaOptions = visas.map((v) => ({
    id: v.id,
    label: `${v.country.flag} ${v.country.shortName} — ${v.name}`,
  }));

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/admin/clients/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-navy-900"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Clients
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-navy-900">New client</h1>
      <p className="mt-1.5 text-sm text-slate-600">
        Create the client&apos;s account and assign a visa. This sets up their
        portal so they can upload documents.
      </p>
      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <NewClientForm visaOptions={visaOptions} />
      </div>
    </div>
  );
}
