import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { LoginForm } from "@/components/auth/forms";
import Logo from "@/components/Logo";

export const metadata: Metadata = {
  title: "Client Login",
  robots: { index: false, follow: false },
};

export default async function PortalLoginPage() {
  const session = await getSession();
  if (session) redirect(session.role === "ADMIN" ? "/admin/" : "/portal/");

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <Link href="/" className="mx-auto mb-8" aria-label="MA Consultant — home">
        <Logo size={52} />
      </Link>
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-navy-900">Client Portal</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Sign in to track your application and upload your documents.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
