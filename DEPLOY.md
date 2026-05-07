# Deployment — HK Academy

This site is a **Next.js 16 (App Router)** app. It must run on a **Node.js 20+** process.
A static export is **not** supported because `next.config.ts` defines `redirects()` and
the app uses runtime metadata helpers (`robots.ts`, `sitemap.ts`, `manifest.ts`).

## 1. Prerequisites on the host

- Node.js **≥ 20**
- npm or pnpm
- Ability to run a long-lived process on a port (PM2, systemd, or cPanel's Node.js app
  manager) — WebHosting Canada offers this through cPanel → "Setup Node.js App".
- ~200 MB free for `node_modules` + `.next/`

## 2. Environment variables

Copy `.env.example` to `.env.production` (or set in the host's env panel):

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **yes** | Production base URL (`https://hk-academy.ca`). Used by `metadataBase`, sitemap, robots, JSON-LD, canonical tags, OG URLs. |
| `NEXT_PUBLIC_GA_ID` | no | GA4 Measurement ID. When set, analytics will load (gated by cookie consent). |

> `.env.production` is git-ignored. Set the values in the WebHosting Canada control panel.

## 3. Deploy steps

```bash
# 1. Pull latest code on the server
git pull

# 2. Install only production dependencies
npm ci --omit=dev

# 3. Build (this runs TypeScript validation + generates static pages)
npm run build

# 4. Start the server (default: PORT=3000)
npm run start
```

WebHosting Canada cPanel:

1. **Setup Node.js App** → Application root: `/site`, App URL: your domain, Startup file: `node_modules/next/dist/bin/next` with arguments `start`.
2. Set environment variables in the cPanel UI.
3. Click *Run NPM Install* then *Run JS Script: build* (or run via terminal).
4. Restart the app.

## 4. Post-deploy checklist

- [ ] `https://hk-academy.ca/` returns 200
- [ ] `https://hk-academy.ca/robots.txt` returns 200 and points at the prod sitemap
- [ ] `https://hk-academy.ca/sitemap.xml` returns 200 and lists every route with the prod URL
- [ ] `https://hk-academy.ca/not-an-existing-page` shows the branded 404
- [ ] Old route redirects work: `/academie-digitale` → `/academie`, `/equipe` → `/notre-staff`, `/education` → `/astuces` (each returns **308**)
- [ ] iClosed widget loads on `/contact`, `/training`, `/academie`
- [ ] Vidalytics player loads on `/academie`
- [ ] Loom embed plays on the homepage freebie section
- [ ] Cookie banner appears on first visit, persists choice in `localStorage`
- [ ] Submit `https://hk-academy.ca/sitemap.xml` to [Google Search Console](https://search.google.com/search-console)
- [ ] (Optional) submit to Bing Webmaster Tools

## 5. Common gotchas

- **`metadataBase` warning** in build logs → `NEXT_PUBLIC_SITE_URL` not set; the fallback
  `https://hk-academy.ca` is used. Fine for production but set the env var explicitly.
- **`Image` 404s** for `/media/*` files → confirm the `public/media/` folder uploaded.
  Some hosts skip files with spaces; this repo has no spaces left, but double-check.
- **Lenis smooth scroll** can interfere if the host injects analytics that hooks `scroll`.
  If anchor links jump abruptly post-deploy, that's likely the culprit.

## 6. Rolling back

`git checkout <previous-tag>` → `npm ci --omit=dev` → `npm run build` → restart.
