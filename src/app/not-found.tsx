import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-ivory px-4">
      <div className="text-center">
        <p className="font-display text-8xl font-bold text-navy-900 sm:text-9xl">
          4<span className="text-red-600">0</span>4
        </p>
        <h1 className="mt-4 text-2xl font-bold text-navy-900 sm:text-3xl">
          This page has emigrated
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist — but your visa
          pathway definitely does.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-full bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-navy-700"
          >
            <Home className="size-4.5" aria-hidden />
            Back home
          </Link>
          <Link
            href="/assessment/"
            className="inline-flex items-center gap-2.5 rounded-full border border-navy-900/25 bg-white px-7 py-3.5 text-sm font-semibold text-navy-900 transition-all duration-300 hover:scale-[1.02] hover:bg-white/60"
          >
            Free assessment
            <ArrowRight className="size-4.5" aria-hidden />
          </Link>
        </div>
      </div>
    </main>
  );
}
