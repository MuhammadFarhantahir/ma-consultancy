"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";
import { DESTINATIONS } from "@/lib/destinations";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "glass-strong border-b border-white/5"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500 font-display text-sm font-bold text-white shadow-[0_6px_24px_-6px_rgba(139,92,246,0.7)]">
            MA
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            {SITE.name}
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              Destinations
              <ChevronDown
                className="size-4 transition-transform duration-300 group-hover:rotate-180"
                aria-hidden
              />
            </button>
            <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="glass-strong w-64 rounded-2xl p-2 shadow-2xl">
                {DESTINATIONS.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/destinations/${d.slug}/`}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <span className="text-xl" aria-hidden>
                      {d.flag}
                    </span>
                    {d.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link
            href="/assessment/"
            className="rounded-full px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
          >
            Free Assessment
          </Link>
          <Link
            href="/contact/"
            className="rounded-full px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
          >
            Contact
          </Link>
          <Link
            href="/assessment/"
            className="ml-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(139,92,246,0.8)] transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_8px_36px_-6px_rgba(139,92,246,1)]"
          >
            <Sparkles className="size-4" aria-hidden />
            Check Eligibility
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid size-10 place-items-center rounded-xl text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile panel */}
      {open && (
        <div className="glass-strong border-t border-white/5 px-4 pb-6 pt-3 md:hidden">
          <p className="px-2 pb-1 pt-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
            Destinations
          </p>
          {DESTINATIONS.map((d) => (
            <Link
              key={d.slug}
              href={`/destinations/${d.slug}/`}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-[0.95rem] font-medium text-zinc-200 transition-colors hover:bg-white/5"
            >
              <span className="text-xl" aria-hidden>
                {d.flag}
              </span>
              {d.name}
            </Link>
          ))}
          <div className="my-3 border-t border-white/5" />
          <Link
            href="/assessment/"
            onClick={() => setOpen(false)}
            className="block rounded-xl px-3 py-3 text-[0.95rem] font-medium text-zinc-200 hover:bg-white/5"
          >
            Free Assessment
          </Link>
          <Link
            href="/contact/"
            onClick={() => setOpen(false)}
            className="block rounded-xl px-3 py-3 text-[0.95rem] font-medium text-zinc-200 hover:bg-white/5"
          >
            Contact
          </Link>
          <Link
            href="/assessment/"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 px-5 py-3.5 text-sm font-semibold text-white"
          >
            <Sparkles className="size-4" aria-hidden />
            Check Your Eligibility — Free
          </Link>
        </div>
      )}
    </header>
  );
}
