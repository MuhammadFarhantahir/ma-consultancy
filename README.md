# MA Consultant — Visa & Immigration Services Website

Marketing site for MA Consultant: visa consultants helping Pakistani clients reach the
USA, Canada, Australia, Europe (Schengen) and New Zealand. Live design: classic navy/red
"overseas" theme — real landmark photography, animated monuments skyline, flying planes,
boarding-pass assessment, WhatsApp-first lead funnel.

Built with Next.js 15 (App Router) + Tailwind CSS v4, exported as a **pure static site**
(`out/`) — no backend. All lead capture happens through WhatsApp deep links and email.

## Commands

```bash
npm run dev     # local development at http://localhost:3000
npm run build   # static export → out/ (deploy this folder anywhere)
```

## Production

Live at **https://maconsultancy.uk** (OVH box `primaryhub-new`, 51.222.108.54).

```bash
npm run build && rsync -az --delete out/ primaryhub-new:/var/www/ma-consultancy/
```

nginx vhost: `/etc/nginx/sites-available/maconsultancy` · TLS: Let's Encrypt (auto-renews via certbot) ·
DNS: Cloudflare zone `maconsultancy.uk` (A @ and www → 51.222.108.54, DNS-only; MX/TXT are Microsoft 365 mail — do not touch).

**PROMOTED July 15, 2026:** the `overseas-photos` design is now `main` and live on maconsultancy.uk.

**Old previews** (noindexed; safe to delete once the client is settled — remove server blocks from
`/etc/nginx/sites-available/maconsultancy-previews`, the `/var/www/ma-{overseas,classic,gold,editorial}`
roots, their DNS A records, and their certbot certs):
- https://overseas.maconsultancy.uk — same as main now
- https://classic.maconsultancy.uk — classic without photos (branch `classic-redesign`)
- https://gold.maconsultancy.uk / https://editorial.maconsultancy.uk — old gradient-era sed-variants

Preview builds of the branch use `NEXT_PUBLIC_SITE_URL=https://classic.maconsultancy.uk npm run build` (sets canonical URL + noindex); production builds use plain `npm run build`.

Regenerate with `design-variants/build.sh` (clones the repo, applies theme via sed + CSS token overrides, builds both; deploy to `/var/www/ma-gold` and `/var/www/ma-editorial`, vhost `maconsultancy-previews`). To promote a variant to the main site, apply its sed list + appended `@theme` block from that script to this repo.

## Where things live

| What | File |
|---|---|
| **Contact details (phone/WhatsApp/email)** | `src/lib/site.ts` — single source of truth |
| Country content (visas, fees, FAQs) | `src/lib/destinations.ts` |
| Eligibility quiz questions & scoring | `src/lib/assessment.ts` |
| Design system (colors, animations) | `src/app/globals.css` |
| Pages | `src/app/` — home, `destinations/[slug]`, `assessment`, `contact` |

## Before launch — confirm these placeholders

- [ ] Final domain in `src/lib/site.ts` (`SITE.url`, currently `https://maconsultancy.pk`)
- [ ] Stat claims: years of experience, visas secured, success rates (home + destination data)
- [ ] Testimonial names/quotes in `src/app/page.tsx` (currently illustrative)
- [ ] Visa fees & processing times in `src/lib/destinations.ts` (indicative, dated July 2026)

Office: 3rd Floor, Misaq-ul-Mall, Faisalabad (set in `src/lib/site.ts`).
