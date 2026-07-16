# MA Consultancy — Visa Consultancy Website

Marketing site for MA Consultancy: visa consultants helping Pakistani clients reach the
USA, Canada, Australia, Europe (Schengen) and New Zealand.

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

**Design previews** (noindexed — for comparison only):
- **https://overseas.maconsultancy.uk — branch `overseas-photos`: classic design + overseas vibe (sky/clouds hero, real Unsplash landmark photos as postcard fan + country-card headers in `public/images/`, boarding-pass assessment preview, PK→world route strip)**
- **https://classic.maconsultancy.uk — branch `classic-redesign`: "MA Consultant" classic corporate, modernized (navy/red, animated SVG monuments + planes)**
- https://gold.maconsultancy.uk — premium dark + gold (throwaway sed-variant)
- https://editorial.maconsultancy.uk — light editorial (throwaway sed-variant)

To promote a branch: `git checkout main && git merge <branch> && npm run build && rsync -az --delete out/ primaryhub-new:/var/www/ma-consultancy/`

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
