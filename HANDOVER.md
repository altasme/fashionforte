# HANDOVER: Fashion Forte · Phase 1

**Built by:** Altaventures Business Development Services
**Handover date:** 2026-12-10 · **Spec version built:** v1.2 (`CLAUDE.md`)
**Preview URL:** https://fashionforte-preview.vanamaranto1.workers.dev · **Staging:** same as preview · **Live URL:** not live: gates open · **Repo:** https://github.com/altasme/fashionforte (branch `claude/upbeat-pasteur-hn4sab`)

## 1. What was delivered
- One page, `/`, in the order of spec §4.1:
  - Cover: runway video with a poster image and a mirrored-F curtain.
  - Order of Show: 6 looks, a curtain call and a full-screen viewer.
  - Your Walk Starts Here: four doors, all working.
  - Every Series, In Order: XV, XVII, XVIII, International (Jakarta 2025), XXIII and XXIV, plus a "From the floor" photo strip.
  - The Mirrored F, Since 1977: founder and milestones.
  - Beyond Manila: In print (URBANPage), Jakarta and Top Models.
  - 50th: Fifty Years On, with the gold "50th", a "Series L" label and the countdown.
  - Footer: contact block.
- Also `/privacy` (draft notice) and a 404 page.
- Placeholders shipped:
  - PH-01: client photo and video (no rights record yet).
  - PH-02: client founder portrait.
  - PH-03: looks captioned by garment only, no names.
  - PH-04: milestones use a typographic panel where there is no photo.
  - PH-05: archive photos from the client set.
  - PH-06: gold "50th" drawn in Bodoni.
  - PH-07: closed for the preview (the client's own 720p HD runway edit, credited Fashion Forte; the first 7.6s, which carry the FF logo overlay, are trimmed).
  - PH-08: next show hidden, with a follow fallback.
  - PH-09: Facebook only.
  - PH-10: draft banner on `/privacy`.
  - PH-11: the client's logo file, cut to masks.
  - PH-12: `public/og.jpg`, gold FF on black.
  - PH-13: ribbon visible.

## 2. Run & deploy
- Install `npm install` · Dev `npm run dev` · Build `npm run build` · Preview `npm run preview`
- Deploy: `scripts/deploy.sh`. It needs `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. It builds, uploads `dist/` into the `SITE` KV namespace, then deploys `worker/index.js`.
  - The Worker serves pages and supports Range requests (Safari needs them for video).
  - It sends `X-Robots-Tag: noindex` and the security headers.
  - KV is used instead of Workers static assets because asset upload failed through this build environment's proxy. On a normal machine either approach works.
- Env var names (values in Cloudflare only): VITE_META_PIXEL_ID, VITE_GA4_ID (neither is set)

## 3. Where to edit content
- `src/content/site.ts` (copy, contact, SITE_MODE), `show.ts`, `join.ts`, `archive.ts`, `heritage.ts`, `beyond.ts`, `events.ts`, `config.ts`, `images.ts`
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
- Draft copy awaiting approval:
  - Cover subline.
  - Join row descriptions.
  - Founder bio and the purpose statement.
  - Milestone sentences.
  - Beyond Manila text.
  - 50th sentence.
  - Footer closing line.
  - Privacy notice.
- SITE_MODE: preview · Q-list items resolved: none. Q-08 is partly answered: the client set includes a 1983 programme image, shown in the 1980s milestone.
- Unpublished photos: the group photos with children as the main subject were left out (IMG_6492, 6500, 6501, 6530, 7051, 7059, 7060 and the photo_2026-11-14 set). Nobody is named in any caption.
- Heritage milestones published: 1977, 1980s, California, Homecoming, 2022 on, 2025, 2027. None withheld.
- Open content blockers:
  - C1: Q-list hidden.
  - C3: no names in captions.
  - C4: next show hidden.
  - C5: the motto and taglines are not used.
  - C6: no venue or ticket details for the 50th.
  - C9: one credits line.
  - C10: Facebook only.
  - C11: no analytics.
  - C12: privacy contact is draft.

## 6. Launch-integrity status
- [ ] ★G1 logo received: the client's raster logo is used; a vector file is still needed.
- [ ] ★G2 founding date and countdown target confirmed: 19 Sept 1977, from the brief.
- [ ] ★G3 photography minimum met with rights: about 21 client photos used, 0 with a recorded permission.
- [ ] ★G4 founder bio approved: n/a yet.
- [ ] ★G5 channels verified: PG3 is still open. Messenger, phone and email were not tested by a person.
- [ ] ★G6 design ownership confirmed: n/a yet.
- [ ] ★G7 written approval: n/a yet.
- [x] Appendix D trace check run on 2026-12-10 (class P only, no Q-list).
- [x] Dash audit and competitor-signature sweep run on 2026-12-10. Banned-word sweep run on 2026-12-10.
- [ ] Reference fidelity sign-off: n/a (we do not follow the competitor reference).
- Remaining placeholders: PH-01 to PH-06 and PH-08 to PH-13.

## 7. Quality results
- Build: TypeScript clean. App JS is about 142 KB gzipped (under the 170 KB budget). The Impeccable detector finds no anti-patterns; it reports only advisory "off the documented ramp" notes about sizes and greys.
- Lighthouse mobile: not run yet. Test devices: headless Chromium at 360, 375x667, 390x844, 1440x900. No real phone tested yet. No console errors on the live site.
- Screen readers tested: none yet.
- Countdown tests: not yet run at the edge instants.

## 8. Analytics
- Meta Pixel ID: blank · GA4 ID: blank · Conversions: cta_click (designers, models, partners, fifty, message_pill), pushed to `dataLayer` only.

## 9. Known limitations / conflicts noted
- v1.2 changes from v1.1:
  - The anniversary is shown as "50th", not "L", so the client reads it at once.
  - Typefaces are now Bodoni Moda and Archivo instead of Cormorant and Inter.
  - No eyebrow labels and no italic accent words.
  - SplitText, Flip and the desktop pin were dropped for a lighter build.
  - Hosting is Cloudflare Workers with KV instead of Pages.
- The cover video is the client's own HD edit (1080x1920 source), encoded at 720w for phones and 1080w for desktop, muted, 34s loop, with a CSS film grain and light grade (`.cover-grain`) to hide compression. The backdrop in it reads "XXVIII", which may answer PG4 once the client confirms the series details (Q-07).
- The "latest series" number (PG4) is not known, so the Order of Show reads "The latest series" instead of a numeral.
- Spec §13.4 asks for `sitemap.xml`; it is skipped while the site is noindex.
- Legacy redirect map: n/a.

## 10. Recommended next steps (plain language for Fashion Forte)
- Send the logo as a vector file, original photos with the photographer's name and permission, and the runway video without a watermark.
- Confirm the number and date of your latest show, and which inbox and Messenger account should get each kind of message.
- Approve Sir Nardie's biography and answer the Appendix B.2 questions.
- Phase 2 can add newsletter signups, designer and model applications, RSVPs and pages you edit yourself for each series.
