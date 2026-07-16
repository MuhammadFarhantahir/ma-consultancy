import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import GradientBlobs from "@/components/GradientBlobs";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <GradientBlobs />
      <div className="relative text-center">
        <p className="text-gradient font-display text-8xl font-bold sm:text-9xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
          This page has emigrated
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
          The page you&apos;re looking for doesn&apos;t exist — but your visa
          pathway definitely does.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03]"
          >
            <Home className="size-4.5" aria-hidden />
            Back home
          </Link>
          <Link
            href="/assessment/"
            className="glass inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03]"
          >
            Free assessment
            <ArrowRight className="size-4.5" aria-hidden />
          </Link>
        </div>
      </div>
    </main>
  );
}
