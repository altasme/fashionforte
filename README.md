# Fashion Forte · 50th anniversary website (preview)

A phone-first, one-page site for Fashion Forte, the Manila runway founded by Nardie Montoya Presa on 19 September 1977, counting down to the 50th anniversary on 19 September 2027.

- **Preview:** https://fashionforte.altasme.com (noindex, with a preview ribbon)
- **Built by:** Altaventures Business Development Services
- **Spec:** `CLAUDE.md` · **Handover:** `HANDOVER.md` · **Design system:** `DESIGN.md` · **Product brief:** `PRODUCT.md`

## Stack

React 18, Vite, TypeScript, prerendered with `vite-react-ssg`. Tailwind with CSS variables. GSAP (ScrollTrigger, Flip) and Lenis for motion. Served by a Cloudflare Worker from a KV namespace.

## Commands

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run preview
```

Deploy (needs `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` with Workers and KV edit rights):

```bash
scripts/deploy.sh
```

## Where things live

| What | Where |
|---|---|
| All copy, contacts, facts | `src/content/*.ts` (read through `getContent.ts`) |
| Client source documents | `docs/client/` |
| Sections | `src/sections/` |
| Motion helpers | `src/motion/` |
| Brand mark (traced vector) | `src/components/brandPaths.ts`, `public/images/brand/` |
| Photos | `public/images/photos/` (made by `scripts/process-images.py`) |
| Share image, favicons | `public/og.jpg`, `public/favicon.svg`, `public/*.png`, `public/site.webmanifest` |
| Worker | `worker/index.js`, `wrangler.jsonc` |

## Rules that matter

- No forms that collect personal data in Phase 1; every button reaches a real channel.
- Content stays in `src/content/`; facts trace to the ledger in `CLAUDE.md` Appendix D.
- Everything must work with JavaScript off and under reduced motion.
- No en or em dashes in copy, code or docs.
