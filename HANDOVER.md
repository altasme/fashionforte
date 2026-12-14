# HANDOVER: Fashion Forte · Phase 1

**Built by:** Altaventures Business Development Services
**Handover date:** 2026-12-14 · **Spec version built:** v2.0 (`CLAUDE.md`)
**Preview URL:** https://fashionforte.altasme.com (Altaventures subdomain, canonical for the pitch) · **Also served at:** https://fashionforte-preview.vanamaranto1.workers.dev · **Live URL:** not live on the client domain: gates open · **Repo:** https://github.com/altasme/fashionforte (branch `claude/upbeat-pasteur-hn4sab`)

## 1. What was delivered
- One page, `/`, in the V2 order of spec §4.0, with full-bleed photo plates between chapters:
  - The Opening: runway video, a detailed intro and a facts strip. The intro: two pleated stage drapes meet on a gold seam, each half of the vector FF draws its outline then fills in gold, 1977 and 2027 appear with a gold rule between them, then the drapes part (each carrying its F) on a warm gold light while the video settles from 1.12 to full frame. About 2.7s, skippable by button, scroll or key, once per session, absent under reduced motion.
  - A Runway With a Legacy: the institution, a "forte" dictionary entry and a facts list.
  - The People Behind the Runway: Nardie Montoya Presa (the portrait opens like the cover curtain), Audie Espino, Vladimir Estocado, and the Fashion Forte philosophy.
  - The Runway: Series XXVIII: a scroll-driven closing walk (six frames of one Ulysses King look), credits, the designer's bow, the curtain call, Series XXIX and the next show.
  - Fifty Years, Page by Page: ten chapters from 1977 to 2027, a year rail on desktop, and the series index inside each chapter.
  - Beyond Manila: URBANPage, Jakarta 2025, Top Models.
  - The Archive: 33 photographs on six shelves (Series XXVIII, Collections, Designers, Portraits, The room, Before 2015) with animated filtering and a full-screen viewer.
  - Your Walk Starts Here: "What's your forte?" chooser (designers, models, creatives, sponsors and media, guests), each routed to Messenger, email or Facebook; the show night guide; seven FAQs.
  - The Golden Anniversary: gold "50th", countdown with sliding digits, the client's taglines and philosophy, the honour roll, #FashionForte50 and "Share a photo or memory".
  - Footer: contact block.
- Sitewide effects (spec §10.8): cursor label over photographs, magnetic buttons, hover zoom, plate parallax, a spotlight that follows the pointer on dark chapters, word-by-word heading reveals. All are off on touch and under reduced motion.
- Also `/privacy` (draft notice) and a 404 page.
- Placeholders shipped:
  - PH-01: client video and photos (no rights record yet).
  - PH-02: client founder portrait.
  - PH-03: captions describe garments; people are named only where the client documents name them.
  - PH-04: chapters without a photo are typographic.
  - PH-05: archive photos from the client set.
  - PH-06: gold "50th" drawn in Bodoni.
  - PH-07: closed for the preview (the client’s own 1080p runway edit, credited Fashion Forte, played from its first frame).
  - PH-08: next show hidden, with a follow fallback.
  - PH-09: Facebook only.
  - PH-10: draft banner on `/privacy`.
  - PH-11: the client's raster logo traced to vector paths (`src/components/brandPaths.ts`, `public/images/brand/ff-mark.svg`, `ff-logo.svg`). The raster sources are kept in `docs/brand-sources/`. Replace the paths with the official vector at G1.
  - PH-12: `public/og.jpg` (1200x630): gold vector FF, "50 Years of Fashion Excellence", 1977 · 2027 and the 50th date beside three runway frames from the client's video. Favicons (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, 192 and 512 icons) and `site.webmanifest` are drawn from the same vector mark.
  - PH-13: ribbon removed on 2026-12-14 at Altaventures' request; the preview stays noindex.

## 2. Run & deploy
- Install `npm install` · Dev `npm run dev` · Build `npm run build` · Preview `npm run preview`
- Deploy: `scripts/deploy.sh`. It needs `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. It builds, uploads `dist/` into the `SITE` KV namespace, then deploys `worker/index.js`.
  - The Worker serves pages and supports Range requests (Safari needs them for video).
  - It sends `X-Robots-Tag: noindex` and the security headers.
  - KV is used instead of Workers static assets because asset upload failed through this build environment's proxy. On a normal machine either approach works.
- Domains: `wrangler.jsonc` attaches the custom domain `fashionforte.altasme.com` (zone altasme.com) and keeps the workers.dev URL. At launch, add the client domain as a second `custom_domain` route and change `SEO.siteUrl` in `src/content/site.ts`, which drives the canonical link, `og:url`, `og:image` and the JSON-LD.
- Head order: `vite.config.ts` moves `charset` and `viewport` to the top of each prerendered page.
- Env var names (values in Cloudflare only): VITE_META_PIXEL_ID, VITE_GA4_ID (neither is set)

## 3. Where to edit content
- `src/content/site.ts` (copy, contact, SITE_MODE), `people.ts`, `show.ts`, `heritage.ts` (the chapters), `archive.ts` (series and gallery), `join.ts` (forte chooser, show night, FAQ), `beyond.ts`, `fifty.ts` (honour roll), `events.ts`, `config.ts`, `images.ts`
- Client source documents: `docs/client/` (class A, verbatim)
- Adding a photo:
  1. Put the original in a folder and run `python3 -I scripts/process-images.py <folder>`. This writes WebP sizes to `public/images/photos/` and updates `src/content/images.generated.json`.
  2. Add an entry in `images.ts` with alt text, focal point and credit.
  3. Cloudinary was not used; images are served from the Worker.
- Countdown target: `ANNIVERSARY.targetISO` in `config.ts` (`2027-09-19T00:00:00+08:00`)
- Developer-only: verification classes, SITE_MODE, rights and consent flags

## 4. Phase 2 activation map
| Constant | Phase 1 | Flip to | Turns on | Inputs needed |
|---|---|---|---|---|
| NEWSLETTER.mode | follow | api | Newsletter signup | ★P1 provider, sender domain, privacy update |
| CTA.models.mode | messenger | form | Model applications | ★P2 policy, guardian consent process |
| CTA.designers.mode | messenger | form | Designer applications | Requirements per edition |
| CTA.partners.mode | mailto | form | Partnership enquiry form | Inbox, privacy update |
| CONTENT_SOURCE | static | store | Admin-managed content | D1 tables seeded from content files |
| ADMIN_ENABLED | absent | true | /admin | WorkOS app, ★P3 admins |

## 5. Withheld, hidden, and draft content
- Copy is written fresh from the client documents. Draft lines awaiting approval: the chapter introductions, the people bios, the forte chooser texts, the FAQ answers, the plate captions, the footer closing line and the privacy notice.
- SITE_MODE: preview · Q-list resolved by the client documents (class A): Q-01 to Q-07 and Q-09. The full birth date is not shown, only the year.
- Still withheld:
  - "Rhapsody of Hue" (2015 collection name): not in the client documents.
  - Q-08: more archive scans; only the 1983 programme and early prints in the photo set are used.
  - Q-10: Vladimir Estocado's title. Shown as "Editor-in-chief, URBANPage · Marketing and PR" (class P).
  - Top Models' names: shown once each model agrees.
- Unpublished photos: the group photos with children as the main subject were left out (IMG_6492, 6500, 6501, 6530, 7051, 7059, 7060 and the photo_2026-11-14 set).
- Open content blockers:
  - C3: only people named in the client documents are named.
  - C4: next show hidden.
  - C6: no venue or ticket details for the 50th.
  - C8: "independent" is used once, as the client's own word for a kind of designer ("professional, independent, student and emerging designers"), never as a description of Fashion Forte.
  - C10: Facebook only.
  - C11: no analytics.
  - C12: privacy contact is draft.

## 6. Launch-integrity status
- [ ] ★G1 logo received: the client's raster logo, traced to vector for the preview; the official vector file is still needed.
- [ ] ★G2 founding date and countdown target confirmed: 19 Sept 1977, from the brief.
- [ ] ★G3 photography minimum met with rights: 41 client photos used, 0 with a recorded permission.
- [ ] ★G4 founder bio approved: n/a yet.
- [ ] ★G5 channels verified: PG3 is still open. Messenger, phone and email were not tested by a person.
- [ ] ★G6 design ownership confirmed: n/a yet.
- [ ] ★G7 written approval: n/a yet.
- [x] Appendix D trace check run on 2026-12-10 (class A from the client documents, class P from the ledger).
- [x] Dash audit and competitor-signature sweep run on 2026-12-10. Banned-word sweep run on 2026-12-10.
- [ ] Reference fidelity sign-off: n/a (we do not follow the competitor reference).
- Remaining placeholders: PH-01 to PH-06 and PH-08 to PH-12.

## 7. Quality results
- Build: TypeScript clean. The Impeccable detector finds no anti-patterns; it reports only advisory "off the documented ramp" notes about sizes and greys.
- Lighthouse mobile (production build, simulated 4G, 2026-12-14, two runs): Performance 96 · Accessibility 100 · Best Practices 100 · SEO 69. LCP 2.0s · TBT 190 to 200ms · CLS 0. SEO is below 95 only because the preview is deliberately noindex (`robots.txt` and the meta tag); it rises once the launch build allows indexing.
- axe-core (WCAG 2.0 to 2.2 A and AA, plus best practice): 0 violations on `/` at 390 and 1440, `/privacy` and the 404 page.
- Test devices: headless Chromium at 390x844 and 1440x900, motion on and reduced; chooser, filters and every viewer opener clicked through (open, next, close). No real phone tested yet. No console errors on the live site.
- Screen readers tested: none yet (automated checks only).
- Countdown tests: not yet run at the edge instants.

## 8. Analytics
- Meta Pixel ID: blank · GA4 ID: blank · Conversions: cta_click (designers, models, partners, fifty, message_pill), pushed to `dataLayer` only.

## 9. Known limitations / conflicts noted
- v2.0: the client documents are class A and the page is nine chapters (spec §4.0). The competitor's second preview uses the same facts, so the difference is in structure, wording, working contact and interaction.
- v1.2 changes from v1.1:
  - The anniversary is shown as "50th", not "L", so the client reads it at once.
  - Typefaces are now Bodoni Moda and Archivo instead of Cormorant and Inter.
  - No eyebrow labels and no italic accent words.
  - SplitText and GSAP pins are not used; headings split into words in markup, and the runway walk uses CSS sticky.
  - Hosting is Cloudflare Workers with KV instead of Pages.
- The cover video is the client's own HD edit (1080x1920 source), encoded at 720w for phones and 1080w for desktop, muted, 42s loop from the first frame, with a CSS film grain and light grade (`.cover-grain`).
- The page is long on phones (about 36,000px) because the runway walk takes several screens of scroll; under reduced motion it becomes a plain grid.
- The intro covers the video for about 2.2s on the first visit of a session. It can be skipped, and the video plays underneath from the first paint.
- Spec §13.4 asks for `sitemap.xml`; it is skipped while the site is noindex.
- The preview ribbon (spec ★PG5, PH-13) was removed on 2026-12-14 at Altaventures' request. The preview remains hidden from search engines (`X-Robots-Tag`, robots meta and `robots.txt`); the pitch message (Appendix B.1) is now the only disclosure that this is a preview.
- Legacy redirect map: n/a.

## 10. Recommended next steps (plain language for Fashion Forte)
- Send the logo as a vector file, original photos with the photographer's name and permission, and the runway video without a watermark.
- Confirm which inbox and Messenger account should get each kind of message, and send the 50th anniversary artwork file.
- Approve the draft texts listed in section 5, and say whether Top Models may be named.
- Approve Sir Nardie's biography and answer the Appendix B.2 questions.
- Phase 2 can add newsletter signups, designer and model applications, RSVPs and pages you edit yourself for each series.
