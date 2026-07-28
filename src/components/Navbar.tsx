"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Sparkles, UserRound, X } from "lucide-react";
import Logo from "./Logo";
import type { NavCatalog } from "@/lib/catalog";

function NavLink({
  href,
  active,
  children,
  onClick,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative px-3 py-2 text-sm font-semibold transition-colors ${
        active ? "text-navy-900" : "text-slate-600 hover:text-navy-900"
      }`}
    >
      {children}
      {active && (
        <span
          className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-red-600"
          aria-hidden
        />
      )}
    </Link>
  );
}

function Dropdown({
  label,
  active,
  items,
}: {
  label: string;
  active?: boolean;
  items: { href: string; label: string; lead?: string }[];
}) {
  return (
    <div className="group relative">
      <button
        type="button"
        className={`relative flex items-center gap-1 px-3 py-2 text-sm font-semibold transition-colors ${
          active ? "text-navy-900" : "text-slate-600 hover:text-navy-900"
        }`}
      >
        {label}
        <ChevronDown
          className="size-3.5 transition-transform duration-300 group-hover:rotate-180"
          aria-hidden
        />
        {active && (
          <span
            className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-red-600"
            aria-hidden
          />
        )}
      </button>
      <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className="max-h-[70vh] w-60 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
          {items.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-ivory hover:text-navy-900"
            >
              {it.lead && (
                <span className="text-lg" aria-hidden>
                  {it.lead}
                </span>
              )}
              {it.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Navbar({ catalog }: { catalog: NavCatalog }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const catItems = catalog.categories.map((c) => ({
    href: `/visa-categories/${c.slug}/`,
    label: c.name,
  }));
  const countryItems = [
    ...catalog.countries.map((d) => ({
      href: `/destinations/${d.slug}/`,
      label: d.name,
      lead: d.flag,
    })),
    { href: "/destinations/", label: `View all ${catalog.countries.length} →`, lead: "🌍" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-white/85 shadow-lg shadow-navy-900/5 backdrop-blur-xl"
          : "border-b border-slate-200 bg-white"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="MA Consultant — home">
          <Logo size={44} />
        </Link>

        {/* Desktop */}
        <div className="hidden items-center lg:flex">
          <NavLink href="/" active={pathname === "/"}>
            Home
          </NavLink>
          <NavLink href="/about/" active={pathname?.startsWith("/about")}>
            About Us
          </NavLink>
          <NavLink href="/#services">Our Services</NavLink>
          <Dropdown
            label="Visa Categories"
            active={pathname?.startsWith("/visa-categories")}
            items={catItems}
          />
          <Dropdown
            label="Countries"
            active={pathname?.startsWith("/destinations")}
            items={countryItems}
          />
          <NavLink href="/#success-stories">Success Stories</NavLink>
          <NavLink href="/contact/" active={pathname?.startsWith("/contact")}>
            Contact Us
          </NavLink>
          <Link
            href="/portal/"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-navy-900/25 bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-ivory"
          >
            <UserRound className="size-4" aria-hidden />
            Client Portal
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid size-10 place-items-center rounded-lg text-navy-900 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile panel */}
      {open && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-8 pt-3 lg:hidden">
          {[
            { href: "/", label: "Home" },
            { href: "/about/", label: "About Us" },
            { href: "/#services", label: "Our Services" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-[0.95rem] font-semibold text-navy-900 hover:bg-ivory"
            >
              {l.label}
            </Link>
          ))}

          <p className="px-3 pb-1 pt-4 text-xs font-bold uppercase tracking-widest text-slate-400">
            Visa Categories
          </p>
          {catItems.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-[0.95rem] font-medium text-slate-600 hover:bg-ivory hover:text-navy-900"
            >
              {c.label}
            </Link>
          ))}

          <p className="px-3 pb-1 pt-4 text-xs font-bold uppercase tracking-widest text-slate-400">
            Countries
          </p>
          {countryItems.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[0.95rem] font-medium text-slate-600 hover:bg-ivory hover:text-navy-900"
            >
              <span className="text-lg" aria-hidden>
                {c.lead}
              </span>
              {c.label}
            </Link>
          ))}

          {[
            { href: "/#success-stories", label: "Success Stories" },
            { href: "/contact/", label: "Contact Us" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="mt-1 block rounded-lg px-3 py-3 text-[0.95rem] font-semibold text-navy-900 hover:bg-ivory"
            >
              {l.label}
            </Link>
          ))}

          <Link
            href="/assessment/"
            onClick={() => setOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-navy-900 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
          >
            <Sparkles className="size-4" aria-hidden />
            Check Your Eligibility — Free
          </Link>
          <Link
            href="/portal/"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full border border-navy-900/25 bg-white px-5 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-ivory"
          >
            <UserRound className="size-4" aria-hidden />
            Client Portal
          </Link>
        </div>
      )}
    </header>
  );
}
