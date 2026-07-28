import Link from "next/link";
import { LogOut } from "lucide-react";
import Logo from "@/components/Logo";
import { logoutAction } from "@/app/actions/auth";

type NavItem = { href: string; label: string };

// Shared chrome for the client portal and admin panel (no marketing nav/footer).
export default function AppShell({
  home,
  badge,
  userName,
  nav,
  children,
}: {
  home: string;
  badge: string;
  userName: string;
  nav: NavItem[];
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href={home} aria-label="MA Consultant — home">
              <Logo size={40} />
            </Link>
            <span className="hidden rounded-full bg-navy-900/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-900 sm:inline">
              {badge}
            </span>
          </div>
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-ivory hover:text-navy-900"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden max-w-[10rem] truncate text-sm text-slate-500 sm:inline">
              {userName}
            </span>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-ivory"
              >
                <LogOut className="size-4" aria-hidden />
                Log out
              </button>
            </form>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-navy-900"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">{children}</main>
    </div>
  );
}
