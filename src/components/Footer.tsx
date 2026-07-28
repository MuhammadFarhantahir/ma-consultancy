import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, SITE, wa } from "@/lib/site";
import type { NavCatalog } from "@/lib/catalog";

export default function Footer({ catalog }: { catalog: NavCatalog }) {
  return (
    <footer className="mt-24 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" aria-label="MA Consultant — home">
              <Logo size={44} onDark />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {SITE.description}
            </p>
          </div>

          {/* Visa categories */}
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white">
              Visa Categories
            </h3>
            <ul className="mt-4 space-y-2.5">
              {catalog.categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/visa-categories/${c.slug}/`}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              {NAV_LINKS.filter((l) => l.href !== "/").map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/portal/"
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  Client Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white">
              Countries
            </h3>
            <ul className="mt-4 space-y-2.5">
              {catalog.countries.slice(0, 12).map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/destinations/${d.slug}/`}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {d.flag} {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white">
              Talk to us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-red-500"
                    aria-hidden
                  />
                  {SITE.address}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phoneTel}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="size-4 text-red-500" aria-hidden />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={wa("Hi MA Consultant! I have a question about visas.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MessageCircle
                    className="size-4 text-emerald-400"
                    aria-hidden
                  />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="size-4 text-red-500" aria-hidden />
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="size-4 text-red-500" aria-hidden />
                Mon–Sat, 10am–7pm (PKT)
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-center">
          <p className="text-xs leading-relaxed text-slate-500">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved. We
            are an independent consultancy and are not affiliated with any
            government, embassy or immigration authority. Visa grants remain at
            the sole discretion of the relevant authorities.
          </p>
        </div>
      </div>
    </footer>
  );
}
