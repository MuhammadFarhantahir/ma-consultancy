import Link from "next/link";
import { Mail, MessageCircle, Clock, MapPin } from "lucide-react";
import { SITE, wa, NAV_LINKS } from "@/lib/site";
import { DESTINATIONS } from "@/lib/destinations";

export default function Footer() {
  return (
    <footer className="relative mt-28 border-t border-white/5 bg-ink-900/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500 font-display text-sm font-bold text-white">
                MA
              </span>
              <span className="font-display text-lg font-bold text-white">
                {SITE.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Visa consultants helping Pakistanis study, work, visit and settle
              across the USA, Canada, Australia, Europe and New Zealand.
            </p>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Destinations
            </h3>
            <ul className="mt-4 space-y-2.5">
              {DESTINATIONS.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/destinations/${d.slug}/`}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {d.flag} {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Talk to us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  href={wa("Hi MA Consultancy! I have a question about visas.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MessageCircle className="size-4 text-emerald-400" aria-hidden />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="size-4 text-violet-400" aria-hidden />
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="size-4 text-blue-400" aria-hidden />
                Mon–Sat, 10am–7pm (PKT)
              </li>
              <li>
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-fuchsia-400"
                    aria-hidden
                  />
                  {SITE.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/5 pt-8 text-center">
          <p className="text-xs leading-relaxed text-zinc-500">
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
