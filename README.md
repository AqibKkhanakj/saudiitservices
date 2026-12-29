# Earthscape Saudia IT Solutions

Marketing website for Earthscape Saudia IT Solutions (`earthscapesitsolutions.com`): a Saudi-registered IT and software development company with a regional focus, providing services in Saudi Arabia and worldwide. The head office is in Riyadh, and the Eastern Province operations office is in Al Khobar.

This project is a static Next.js site. It does not require a dedicated backend, database, or paid hosting. After review, it is intended for Cloudflare Pages.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React
- Web3Forms for contact and quotation enquiries
- Static export (`output: "export"`) to the `out/` directory

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used in metadata, sitemap, and structured data |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms access key for contact and quotation forms |

Until the Web3Forms key is added, the forms will explain that they are not connected yet.

## Static build

```bash
npm run build
```

The production files are written to `out/`. Preview them with any static file server.

## Content notes

The site publishes in English, with Arabic home, services, and contact pages under `/ar/`. Arabic copy lives in `data/ar.ts`; `scripts/arabic-postbuild.mjs` sets `lang`/`dir`, hreflang pairs, and sitemap entries after the build.

Published offices are the Riyadh head office and the Al Khobar operations office. Do not add certifications, client logos, testimonials, or project claims. Location-specific city pages are not part of this website.

## Hosting on any public IP or domain

The production files in `out/` use root-relative links. They can be copied to any web server, VPS, or static host and opened from that server’s public IP or domain, for example `http://203.0.113.10/` or `https://example.com/`.

```bash
npm run build
npm start
```

`npm start` serves `out/` on all network interfaces at port `4173`.

Canonical tags, the sitemap, and Open Graph URLs use `NEXT_PUBLIC_SITE_URL`. Set that to the public address before building. Until the domain is connected, use the Cloudflare Pages URL.

## Deployment

Cloudflare Pages is the live host. The build command is `npm run build` and the output directory is `out`. Do not set `GITHUB_PAGES=true` for Cloudflare Pages.

Pushes to `main` run `.github/workflows/cloudflare-pages.yml`. That workflow builds the site and deploys it to `https://earthscapesaudiaitsolutions.pages.dev`.

GitHub Actions needs these repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`

The free Cloudflare address is `https://earthscapesaudiaitsolutions.pages.dev`. After `earthscapesaudiaitsolutions.com` is purchased, connect it in Cloudflare Pages custom domains and update `NEXT_PUBLIC_SITE_URL` in the Cloudflare workflow.

A free GitHub Pages preview is also configured. That preview is published at `https://aqibkkhanakj.github.io/saudiitservices/` and is built with `GITHUB_PAGES=true` so asset and page links include the `/saudiitservices` path.
