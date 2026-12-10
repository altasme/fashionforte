# CLAUDE.md: Fashion Forte (50th Anniversary Website, Preview Pitch)

> Build spec. **Single source of instruction for this build.** When this file and any client doc (including the "Complete Frontend Website Development Specification") conflict, **this file wins**: note the conflict in `HANDOVER.md` §9, proceed.
> **Client:** Fashion Forte (founder and producer: Nardie Montoya Presa) · **Builder:** Altaventures Business Development Services
> **One line:** A phone-first site, designed like a printed show programme, that gets designers, models, sponsors, and guests onto the Fashion Forte runway and counts down to the 50th anniversary on 19 September 2027.
> **Situation:** this is a **competitive preview**. Another developer has already built a preview, and the client's Facebook page shared it on 9 Dec 2026. We win by being clearly different and more useful, not by matching it (§0.1, Appendix C).
> **Production domain:** to be confirmed (★G7). Preview lives on a noindex staging URL.
> **Scope: Phase 1 = the complete static frontend, built first as a preview from public sources.** No forms that capture personal data. Newsletter, applications, RSVP, partner forms, and any CMS are Phase 2: spec reserved in §16, seams reserved as constants in §8 and §16.1.

**v2.0 · 2026-12-10**: Client-approved content received (`docs/client/FashionForte_1977.md`, `docs/client/FashionForte_50_Years.md`) and the V2 content expansion brief (`docs/client/V2_content_expansion_brief.md`). These documents are class A: Q-01 to Q-07 and Q-09 are resolved, C5 (taglines) and C8 ("independent") are cleared. The page becomes nine chapters (§4.1, V2 table): Opening, Institution, People, Runway, Legacy, Beyond Manila, Archive, Your Walk Starts Here, Golden Anniversary. New: interactive effects sitewide (§10.8), a scroll-driven runway walk, a filtered photo archive, a show night guide and FAQ from the client's trivia. The competitor's second preview now uses the same client facts, so §0.1 is enforced through structure, wording and design, not through facts.
**v1.2 · 2026-12-10**: Built from the client's own photo set and runway video. The anniversary is shown as a gold "50th" (readable at a glance) with a small "Series L" label; Roman numerals stay on the series. Typefaces changed from Cormorant Garamond + Inter (a common AI-default pairing) to Bodoni Moda (roman only, no italic accent words) + Archivo condensed, after the logo's Didone FF and condensed wordmark. No eyebrow labels above headings. Hosting moved to Cloudflare Workers (Worker + KV). Runway video used on the cover (C7 closed for the preview, credited Fabmanilaph).
**v1.1 · 2026-12-10**: Reworked for the preview pitch. New concept ("The Programme"), new structure and headings distinct from the competitor's preview, preview built from public sources (`FashionForte_Assets_and_Facts.md`), gates split into preview gates and launch gates, history chapter rebuilt on sourced facts including the years abroad, new "Beyond Manila" chapter (Jakarta 2025), scope cut to what wins the pitch. Changes logged in Appendix C rows 27 onward.
**v1 · 2026-12-10**: Initial locked spec, converted from the client brief prepared by ALTAVENTURES.
_(Bump + changelog line on every revision.)_

---

## 0. Prime directives

1. **Win by difference, not imitation.** The client has seen and shared a competitor's preview with a black-and-gold editorial layout, a year-counting preloader, numbered sections, and a long archive. Our preview must look and work differently at first glance on a phone (concept in §6.0). Nothing is copied from it: no copy, no headings it coined, no section order, no research that appears only there (Appendix D, Q-list). Copying a rival's unpaid work is both a legal risk and a losing pitch.
2. **Useful beats beautiful when both are good.** The competitor's preview has no working way to contact anyone. Every one of our calls to action reaches a real person (§8). This is our clearest advantage; protect it.
3. **Truthful heritage.** Every date, venue, name, and number traces to Appendix D: class P (published source or the client's own channel) is allowed in the preview; class A (client-confirmed) is required at launch. Class C and Q-list items never render. The years Presa spent in California are part of the story and are told plainly (F-04).
4. **Never hardcode content in components.** All copy, nav, series, milestones, contacts, SEO strings, and configuration live in `src/content/` (§7).
5. **No control that pretends.** Every button goes to a section, a verified external channel, or a `mailto:`/`tel:` link. No demo forms that show "success" to real visitors (§8.3).
6. **Phone first.** The client will open our link from Facebook on a phone, next to the competitor's. The first screen at 390px wide is the most important screen in the project (§9.1).
7. **Animation serves reading.** Content is in the prerendered HTML, readable with JavaScript off and under reduced motion. No preloader. The hero image is visible from first paint (§13.3).
8. **GSAP owns motion**; Lenis handles smooth scroll; no second animation library.
9. **People in photos have rights.** Preview photos come from the client's own public Facebook albums, with credit, on a noindex URL. Names only with consent at launch. No photo where a child is the main subject (★C3).
10. **`HANDOVER.md` is mandatory** (§18 + Appendix A).
11. **No em dashes or en dashes** anywhere in copy, code comments, or documentation produced for this build.

**Priority order:** 1 accuracy, 2 working engagement paths, 3 first impression on a phone, 4 visual distinctiveness, 5 accessibility, 6 animation quality, 7 performance, 8 maintainability. Launch integrity (§12) sits above all eight.

---

## 1. Scope: preview now, launch after the win, Phase 2 later

| | **Preview (BUILD NOW)** | **Launch (after the client says yes)** | **Phase 2 (DO NOT BUILD)** |
|---|---|---|---|
| Purpose | Win the pitch | Go live on the client's domain | Turn the site into a show-running tool |
| Content source | Public sources only: client's Facebook page and albums, published press, DFA release (Appendix D, class P) | Client-confirmed content (class A), approved bio, permissions | Admin-edited series, events, gallery |
| Photos | Saved from the client's public Facebook albums, credited, noindex | Client-supplied originals with rights | Uploaded by admin |
| Domain | `fashionforte-preview.pages.dev` with `X-Robots-Tag: noindex` and a preview ribbon | Client domain (★G7) | Same |
| Engagement | Messenger, phone, email, Facebook (all tested) | Same, with client-chosen inboxes | Applications, RSVP, newsletter, partner forms |
| Pages | `/`, `/privacy`, 404 | Same, plus `/series/[numeral]` pages if approved | Admin |

**Hard rule for the build assistant:** if you are about to write an `<input>` that collects a name, email, or phone, a fetch to any API, an auth guard, or an admin route: stop. It is Phase 2.

**Why no newsletter form:** a live page that says "Thank you for subscribing" while storing nothing misleads visitors. The newsletter block renders in `follow` mode (§8.3). The competitor's preview shows a "Notify me" email form on a static host; if it stores nothing, that is a weakness we do not repeat.

---

## 2. Blocking inputs

### Preview gates (needed before we send the preview link)

| # | Item | Owner | Behavior if missing |
|---|---|---|---|
| ★PG1 | **Photo set** saved from the client's public Facebook albums: 3 vertical hero shots, 8 to 12 looks from the most recent series, 1 curtain call, 1 founder portrait, 4 to 6 archive shots from earlier series (shortlist in the assets file, section 6) | Chief Alta (Facebook login needed; the build assistant cannot pass the login wall) | Preview does not ship. A photography-led pitch with placeholders loses to a competitor with real photos |
| ★PG2 | **Logo trace**: mirrored-F monogram and wordmark traced to SVG from the Facebook profile image | Build assistant | Typographic fallback (PH-11) |
| ★PG3 | **Contact links tested**: Messenger link opens the page's chat, `tel:+639053117342` dials, page email confirmed as the one to show | Chief Alta | A CTA whose channel fails the test does not render |
| ★PG4 | **Most recent series number, date, and venue**, read from the client's Facebook album titles | Chief Alta, while saving photos | Order of Show uses the latest independently sourced series (XXIV, F-14) |
| ★PG5 | **Preview disclosure**: a slim ribbon "Preview prepared for Fashion Forte by Altaventures" and noindex on all routes | Build assistant | Not optional |

### Launch gates (after the client says yes)

| # | Item | Why it blocks |
|---|---|---|
| ★G1 | Official logo files (vector) | Replace the preview trace |
| ★G2 | Founding date and countdown target confirmed (19 Sept 1977 founding date vs a gala date and time) | The countdown is public on the anniversary itself |
| ★G3 | Photo rights: credit and permission per image, client originals at full size | Facebook downloads are compressed and unlicensed for production |
| ★G4 | Founder biography approved in writing by Nardie Montoya Presa | Living person; every Q-list fact needs confirmation |
| ★G5 | Contact channels confirmed (which inbox for designers, models, media, sponsors) | Every CTA routes here |
| ★G6 | Written confirmation that our design is our own work and they are free to choose it (no exclusivity with the other developer) | Clears any conflict with the competitor's preview |
| ★G7 | Domain/DNS access and written launch approval | Cutover |

### Content blockers (ship as placeholder, hidden block, or omission at launch)

| # | Item | Behavior until resolved |
|---|---|---|
| ★C1 | Q-list facts (Appendix D) | Not rendered |
| ★C2 | Heritage milestones beyond the class P set | Only class P/A milestones render; the gap years are described with F-04 wording |
| ★C3 | Consent to name people in photos; minors | Captions show series and collection only; images with a child as main subject excluded |
| ★C4 | Upcoming show dates | "Next show: dates on Facebook" fallback |
| ★C5 | Origin of "What's your forte?", the motto, and "Celebrating the Past. Inspiring the Present. Creating the Future." (Q-09) | Not used until confirmed as Fashion Forte's own lines |
| ★C6 | 50th programme details (event, venue, tickets, sponsorship packages) | Date, countdown, and sponsor enquiry only |
| ★C7 | Runway video | Not rendered |
| ★C8 | "Independent" descriptor | Not used |
| ★C9 | Credits (director, photographer, panel) as the client wants them shown | Preview shows publicly reported credits (F-07, F-16) in a single credits line |
| ★C10 | Other social links | Only verified links render |
| ★C11 | Meta Pixel or GA4 ID | `dataLayer` only |
| ★C12 | Privacy contact | Draft banner on `/privacy` |
| ★C13 | Footer attribution | Preview ribbon only; omitted at launch unless agreed |

### Phase 2 inputs

| # | Item | Needed for |
|---|---|---|
| ★P1 | Newsletter provider and sender domain | `NEWSLETTER.mode = "api"` |
| ★P2 | Model application policy: age minimum, guardian consent, data collected, reviewers | Model application form |
| ★P3 | Admin users | Series, events, gallery CMS |

### 2.1 Placeholder Registry

| ID | Location | Preview behavior | Launch behavior | Closed by |
|---|---|---|---|---|
| PH-01 | Cover photo | Facebook-sourced photo, credited | Client original | ★PG1, ★G3 |
| PH-02 | Founder portrait | Facebook-sourced portrait | Client original | ★PG1, ★G3 |
| PH-03 | Order of Show looks | Facebook-sourced, series and look number only | Names with consent | ★PG1, ★C3 |
| PH-04 | Heritage milestone images | Typographic panel (year, title), no photo | Archive scans if supplied (Q-08) | ★C2 |
| PH-05 | Archive series photos | Facebook-sourced where saved; otherwise numeral card | Client originals | ★PG1 |
| PH-06 | Anniversary graphic | Gold "50th" drawn in Bodoni, with "1977 · Series L · 2027" beneath | Same, or client artwork | ★C6 |
| PH-07 | Runway video | Not rendered | Not rendered | ★C7 |
| PH-08 | Upcoming show dates | Hidden; follow CTA | Same | ★C4 |
| PH-09 | Social icons | Facebook only | Verified links | ★C10 |
| PH-10 | `/privacy` | Draft banner | Approved text | ★C12 |
| PH-11 | Brand mark | Traced SVG | Official vector | ★PG2, ★G1 |
| PH-12 | OG image | Client FF mark in gold on black | Same with official vector | ★G1 |
| PH-13 | Preview ribbon | Visible | Removed | Launch |

---

## 3. Tech stack (LOCKED)

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite + TypeScript (Altaventures house stack) |
| Rendering | **Build-time prerender** (`vite-react-ssg`) of `/`, `/privacy`, `/404`. Reason: the content (and the hero headline) must be in the HTML for SEO, link previews, LCP, and no-JS reading |
| Styling | Tailwind CSS with tokens from §6 as CSS variables; `clamp()` type scale |
| Animation | `gsap` 3.13+ from public npm: core, ScrollTrigger, SplitText, Flip, CustomEase. All plugins are free for commercial use since 3.13, so the brief's "SplitText if licensed" condition is satisfied |
| React integration | `@gsap/react` `useGSAP()` with a `scope` ref in every animated component: automatic revert of tweens, ScrollTriggers, and SplitText on unmount |
| Smooth scroll | `lenis` (current package name, not `@studio-freight/lenis`), synced to ScrollTrigger (§10.1) |
| Icons | `lucide-react`, tree-shaken, 1.25px stroke, used only for menu, close, arrows, play, social |
| Fonts | Self-hosted via `@fontsource-variable`: Bodoni Moda (optical size axis, roman only) for display; Archivo (width axis) for body and condensed running heads |
| Media | Cloudinary (`f_auto,q_auto`, responsive `srcset`, `g_auto` or stored focal point) |
| Hosting | Cloudflare Workers: `worker/index.js` serves `dist/` from the `SITE` KV namespace (`scripts/deploy.sh`) |
| Analytics | Meta Pixel and/or GA4 only when ★C11 is supplied |

**Removed from the brief's stack: Framer Motion.** Every interaction the brief lists (menu, viewer, hover, the mirrored-F curtain, archive expanders, countdown digit change) is covered by GSAP (Flip handles the viewer expansion). Two animation engines means two mental models, two cleanup paths, and about 35 KB gzipped extra. Brief §3 items 6 and 9 ("avoid duplicating animation responsibilities", "avoid unnecessary dependencies") point the same way.

**Not used:** Supabase, any form backend, any WebGL library, any carousel library.

---

## 4. Information architecture

### 4.0 V2 chapter structure (supersedes the 4.1 table)

| # | Anchor | Chapter | Theme | Content |
|---|---|---|---|---|
| 1 | `#top` | The Opening | stage | Cover video, "50 Years of Fashion Excellence", what Fashion Forte is, founded 19 Sept 1977, 50th on 19 Sept 2027 |
| 2 | `#about` | A Runway With a Legacy | paper | Institution: founding, Philippine Plaza, purpose, who it welcomes, home venue, what "forte" means |
| 3 | `#people` | The People Behind the Runway | stage | Nardie Montoya Presa (founder, CEO and President), Audie Espino (director), Vladimir Estocado (URBANPage) |
| 4 | `#show` | The Runway: Series XXVIII | paper | Scroll-driven closing walk (Ulysses King, Threads Across Sands), credits, designer's bow, curtain call, Series XXIX format |
| 5 | `#legacy` | Fifty Years, Page by Page | stage | Chronology 1977 to 2027 from class A and P facts, with the numbered series index |
| 6 | `#beyond-manila` | Beyond Manila | paper | Jakarta 2025, URBANPage, Top Models |
| 7 | `#archive` | The Archive | paper | Filtered photo archive: Series XXVIII, Collections, Designers, Portraits, The room, Archive |
| 8 | `#join` | Your Walk Starts Here | stage | "What's your forte?" chooser routing to real channels, show night guide, FAQ |
| 9 | `#fifty` | The Golden Anniversary | stage | 50th, countdown, honour roll, taglines, follow and share |
| 10 | `#contact` | Footer | stage | Every way to reach the team |

Full-bleed photo plates sit between chapters as transitions.

### 4.1 Page structure (one page, `/`): "The Programme"

The page reads like a Fashion Forte show programme: a cover, the order of show, how to take part, the back catalogue, the founder's story, the international chapter, and the anniversary. It leads with the present and the next show, then the heritage. (The competitor's preview leads with heritage and archive.)

| # | Anchor | Section (our heading) | Theme | Brief section it covers |
|---|---|---|---|---|
| 1 | `#top` | **Cover:** "50 Years of Fashion Excellence" (client line) | stage (dark) | 01 |
| 2 | `#show` | **Order of Show: Series [N]** | paper (light) | 04 (gallery, reframed around the latest series) |
| 3 | `#join` | **Your Walk Starts Here** | stage | 08 |
| 4 | `#archive` | **Every Series, In Order** | paper | 04 (archive) |
| 5 | `#since-1977` | **The Mirrored F, Since 1977** (heritage and founder, one chapter) | stage | 02, 03, 05, 06 |
| 6 | `#beyond-manila` | **Beyond Manila** (Jakarta 2025, URBANPage, Top Models) | paper | new |
| 7 | `#fifty` | **50th: Fifty Years On** (anniversary, countdown, sponsors) | stage | 07, 09 |
| 8 | `#contact` | Footer: every way to reach the team | stage | 10 |

The brief's manifesto (Section 02) is used as a pull quote inside section 5 only if ★C5 confirms it is Fashion Forte's own motto. The brief's "A Runway for Filipino Talent" purpose statement becomes the opening paragraph of section 5, rewritten from F-05 and F-06.

### 4.2 Navigation

- **Desktop:** mirrored-F mark left. Right: Show · Join · Archive · Since 1977 · Beyond Manila · 50th · and a "Message us" button (Messenger).
- **Mobile:** mark left, "Message us" pill and "Menu" right. The contact button is always visible on mobile; the competitor's preview hides contact entirely.
- **Routes:** `/`, `/privacy`, 404. At launch, optional `/series/[numeral]` pages generated from `SERIES` (§7.3).

---

## 5. File structure

```
public/
  _headers                    # security headers, noindex on non-production hosts (§13.4)
  _redirects                  # only if the client has an existing site to redirect (launch)
  images/brand/               # logo files only (★G1)
src/
  main.tsx
  routes.tsx                  # /, /privacy, 404; prerender list
  index.css                   # Tailwind entry, CSS variables (§6), reveal pre-state (§10.4)
  content/
    site.ts                   # SITE_MODE, ORG, COPY, NAV, CONTACT, SEO
    show.ts                   # LATEST_SHOW (Order of Show)
    archive.ts                # SERIES
    heritage.ts               # MILESTONES (class P/A only)
    beyond.ts                 # Jakarta, URBANPage, Top Models
    events.ts                 # EVENTS (upcoming shows), empty until ★C4
    config.ts                 # CTA, NEWSLETTER, ANNIVERSARY, CONTENT_SOURCE
    getContent.ts             # single read path; Phase 2 swaps the source here only
  lib/
    publish.ts                # visibility: published, rightsConfirmed, verification
    cloudinary.ts             # url builder, srcset, sizes
    links.ts                  # messenger, mailto (with subject), tel builders
    analytics.ts              # allowlisted events, no PII
    seo.ts                    # meta, OG, JSON-LD
  motion/
    gsap.ts                   # registerPlugin once, CustomEase definitions, defaults
    tokens.ts                 # durations and eases (§10.2)
    lenis.ts                  # Lenis instance + ScrollTrigger sync + stop/start API
    reveals.ts                # revealLines, revealWords, revealChars, revealImage, parallax
    matchMedia.ts             # breakpoint + reduced-motion conditions (gsap.matchMedia)
  hooks/
    useCountdown.ts
    useActiveSection.ts
    useScrollLock.ts          # lenis.stop + html overflow + inert on <main>
    useIntroPlayed.ts         # sessionStorage flag, try/catch
  components/
    layout/      SiteNav, MobileMenu, SkipLink, Footer, SectionShell
    media/       Picture, Placeholder, ParallaxImage, MaskReveal
    show/        LookRow, LookGrid, Viewer, NextShowCard
    archive/     SeriesRow, SeriesStrip
    heritage/    MilestoneItem, RunwayEdgeLine
    brand/       MirroredFMask, MirroredFOutline, RomanNumeral
    countdown/   Countdown, CountdownUnit
    engage/      JoinRow, MessageUsPill, FollowBlock, NewsletterBlock (Phase 2 seam)
    layout+/     PreviewRibbon
    type/        DisplayHeading, Eyebrow, Monogram
    ui/          TextLink, Button, IconButton
  sections/
    CoverSection.tsx  OrderOfShowSection.tsx  JoinSection.tsx  ArchiveSection.tsx
    SinceSection.tsx  BeyondManilaSection.tsx  FiftySection.tsx  FooterSection.tsx
  pages/         Home, Privacy, NotFound
  types/content.ts
```

**Rules:** components read content only through `getContent.ts`; visibility only through `lib/publish.ts`; animation helpers only from `src/motion/`; no strings in components except ARIA fallbacks; no `admin/` directory in Phase 1. The brief's `data/` folder is renamed `content/` to match the house pattern; its section files are replaced by the eight sections of §4.1.

---

## 6. Design system (LOCKED values; brand colors provisional until ★G1)

### 6.0 Concept: "The Programme" (what makes us different)

Fashion Forte's own history is printed: show programmes, invitations, URBANPage. The site borrows that language instead of the generic "luxury editorial" look.

- **Two surfaces.** *Paper* sections (`--paper`) are set like a printed programme: small-caps labels ("Order of Show", "Credits"), tabular look numbers, hairline rules, Roman numerals for series. *Stage* sections (`--black`) are the runway: full-bleed photos, big type, gold used sparingly.
- **Roman numerals as the display motif.** The series are numbered in Roman numerals (XV, XVII, XXIII, XXIV), but the anniversary itself is shown as a gold **"50th"** so the client and visitors read it at once; a small "Series L" label keeps the link to the numbering.
- **The mirrored F as a moving part.** The client's monogram is two Fs facing each other. It opens the site as a curtain (§9.1) and returns as a split reveal on the founder portrait (§9.5). No preloader.
- **The runway edge.** A 1px gold line runs down the page on stage sections and grows with scroll, like the edge of a catwalk. On a phone, scrolling is walking the runway.
- **Present first.** The latest show and the ways to take part come before the history.

**Competitor signatures we must not use** (the client has seen them): a counting-years preloader, a numbered 00 to 08 side rail, a gold box highlighting one word of a headline, greyscale-until-hover photos, a heritage-first section order, and their section headings. See §12.2.


### 6.1 Color tokens

```
--black:        #000000   /* Hero, anniversary chapter */
--ink:          #080808   /* Dark sections, footer */
--charcoal:     #202020   /* Placeholders, lightbox chrome, dividers on dark */
--paper:        #F7F5F0   /* Light editorial sections */
--white:        #FFFFFF   /* Text on dark */
--gold:         #C9A85B   /* Gold on DARK backgrounds only: 2027, anniversary figures, fine rules */
--gold-deep:    #A78A4D   /* Gold rules and large numerals on dark; hover state of --gold */
--gold-ink:     #7A5F24   /* Derived. The only gold allowed as text on --paper */
--gray-light:   #666666   /* Derived. Secondary text on --paper */
--gray-dark:    #9A9A9A   /* Derived. Secondary text on --ink and --black */
```

**Measured contrast (WCAG 2.x):**

| Pair | Ratio | Rule |
|---|---|---|
| Gold on black | 9.24:1 | Passes. All gold display type lives on dark sections |
| Gold on ink | 8.81:1 | Passes |
| **Gold on paper** | **2.09:1** | **Fails even for large text (3:1).** Never `--gold` as text on light; use `--gold-ink` (5.52:1) |
| Muted gold on paper | 3.02:1 | Large display numerals only (36px+), never body or labels |
| **Soft gray #858585 on paper** | **3.39:1** | **Fails for body text.** Brief value replaced by `--gray-light` (5.27:1) on light |
| Soft gray #858585 on ink | 5.43:1 | Passes; `--gray-dark` (7.12:1) preferred for small captions |
| Paper on ink | 18.38:1 | Passes |

Gold usage cap: at most one gold element per viewport on light sections (rules and small eyebrows in `--gold-ink`), and gold display type only in the hero, founder highlights, and anniversary chapter. No gold gradients, glows, or metallic textures (brief §4.2).

### 6.2 Typography

- **Display:** Bodoni Moda (variable, optical sizing on), weight about 420, roman only: no italic accent words. Used at 19px and above.
- **Running heads:** Archivo at 72% width, 600, uppercase, 0.1em tracking, 12.5px: the voice of the logo's condensed wordmark. Never as an eyebrow above a heading.
- **Body and UI:** Inter 400/500. Navigation in Inter 500, uppercase, letter-spacing 0.14em, 12 to 13px.
- **Scale (clamp, 360px to 1440px):** hero display 64 to 200px (line-height 0.9); "2027" numerals 96 to 320px; section headline 40 to 112px (line-height 0.95); subhead 22 to 36px; body 16 to 18px (line-height 1.65, max 62ch); caption 12 to 13px uppercase tracked.
- Numerals in the countdown use `font-variant-numeric: lining-nums tabular-nums` so digits do not shift width as they change.
- Text splitting runs after `document.fonts.ready` to avoid splitting on fallback metrics (SplitText `autoSplit: true` re-splits on resize and font load).

### 6.3 Layout

12-column grid, 24px gutters desktop, 16px mobile; side margins `clamp(20px, 5vw, 80px)`; max width 1600px for text-image compositions, full bleed for hero and anniversary. Section vertical padding `clamp(96px, 14vw, 200px)`. Thin rules 1px (`--gold-deep` on dark, `#D9D4C7` on paper). Radius 0 everywhere. No shadows. No card grids (brief §4.4, §16).

### 6.4 Composition patterns (the only ones allowed)

1. Full-bleed image with oversized overlaid type.
2. Asymmetric split: 7/5 or 5/7 columns, image breaks the grid by one column.
3. Layered stack: two or three images overlapping on offset grid lines with z-index layering.
4. Typographic page: oversized statement, generous whitespace, one small image.
5. Editorial rows: full-width rows separated by thin rules (participation, footer links).
6. Programme list: numbered rows with photo (Order of Show, archive).

### 6.5 Imagery rules (enforceable in code)

```ts
type ImageRef = {
  publicId: string;              // Cloudinary id
  alt: string;                   // required; describes the garment and moment, not "image of"
  width: number; height: number; // intrinsic, prevents layout shift
  focal?: { x: number; y: number };   // 0 to 1, used for object-position and Cloudinary crop
  credit: string | null;         // photographer; shown in lightbox
  rightsConfirmed: boolean;      // ★G3; false = never rendered in production
  subjectsNamed: string[];       // names shown in captions; each requires consent (★C3)
  possibleMinor: boolean;        // true = published only if guardian consent confirmed
};
```

`lib/publish.ts` drops any image with `rightsConfirmed: false` or (`possibleMinor: true` and no consent flag) before render. No stock, no AI-generated or AI-upscaled imagery, no photos from other organizations' events.

### 6.6 Voice

Editorial, warm, precise. Present Fashion Forte as a platform for designers, not a pageant of superlatives. Banned unless documented: "first", "biggest", "most prestigious", "premier", "leading", "iconic" (applied to the company), "uninterrupted", "every year since 1977", "award-winning" (unless the award is named and confirmed).

---

## 7. Content: single source of truth

All facts live in `src/content/*.ts`, typed in `src/types/content.ts`. Every factual record carries `source` (Appendix D ID) and `verification: "P" | "A"`. `lib/publish.ts` renders `"P"` only when `SITE_MODE === "preview"` and requires `"A"` when `SITE_MODE === "launch"` (except items the client approves in bulk at launch).

### 7.1 Site (`site.ts`)

```ts
export const SITE_MODE = "preview" as "preview" | "launch";

export const ORG = {
  name: "Fashion Forte",
  founded: "1977-09-19",                 // F-02, ★G2
  founder: "Nardie Montoya Presa",       // styling per Simpol and URBANPage (F-12, F-17), ★G4
  home: "Crowne Plaza Manila Galleria, Ortigas Center", // F-08
  logo: "/images/brand/ff-mark-traced.svg", // PH-11
};

export const COPY = {
  cover: {
    // no eyebrow (v1.2): headings stand alone
    headline: "50 Years of Fashion Excellence",          // client line (brief)
    sub: "A runway for new and established Filipino designers, founded by Nardie Montoya Presa in 1977.", // F-01, F-05
    ctaPrimary: { label: "Walk in a show", href: "#join" },
    ctaSecondary: { label: "See the latest show", href: "#show" },
  },
  show: { headlinePattern: "Series {numeral}" },
  join: { headline: "Your Walk Starts Here", intro: "Designers, models, partners, and guests: here is how to be part of the next Fashion Forte." },
  archive: { headline: "Every Series, In Order" },
  heritage: { headline: "The Mirrored F, Since 1977" },
  beyond: { headline: "Beyond Manila" },
  fifty: { numeral: "50", series: "Series L", headline: "Fifty Years On", date: "19 September 2027" },
  footer: { closing: "See you on the runway." },   // replaced by the client line only after ★C5
};

export const CONTACT = {
  facebook: "https://www.facebook.com/profile.php?id=61586524982941",
  messenger: "https://m.me/61586524982941",         // ★PG3: test before render
  phone: { display: "+63 905 311 7342", tel: "+639053117342" }, // Facebook page intro
  email: "vladfashionphotographyph@gmail.com",       // Facebook page intro, ★PG3 / ★G5
  socials: [] as { platform: string; url: string }[],
};
```

### 7.2 Order of Show (`show.ts`)

```ts
export type Look = { id: string; number: number; image: ImageRef; collection: string | null; designer: string | null; published: boolean };
export const LATEST_SHOW = {
  numeral: null as string | null, // ★PG4: read from the Facebook album title; fallback "XXIV" (F-14). Do not take it from the competitor preview (Q-07)
  date: null as string | null,
  venue: "Crowne Plaza Manila Galleria",
  credits: [ { role: "Directed by", name: "Audie Espino", source: "F-07" } ],  // ★C9
  looks: [] as Look[],        // 8 to 12, ★PG1
  curtainCall: null as ImageRef | null,
  source: "Facebook album",   // record album URL here
};
```

### 7.3 Archive (`archive.ts`)

```ts
export type SeriesEntry = {
  id: string;
  numeral: string;            // "XV", "XVII", ...
  number: number;
  date: string | null;        // ISO date when sourced
  venue: string | null;
  note: string;               // one line, paraphrased from source
  photos: ImageRef[];         // optional, ★PG1
  source: string;             // Appendix D ID
  verification: "P" | "A";
  published: boolean;
};
export const SERIES: SeriesEntry[] = [
  // F-09 XV, F-10 XVII, F-11 XVIII, F-12 XXIII, F-14 XXIV, ★PG4 latest; plus "International" entry F-15
];
```

Series without a source are not listed; the index shows the series numbers we can source, not a fake complete run. Missing numbers are simply absent, and a line reads "More series on Facebook".

### 7.4 Heritage (`heritage.ts`)

```ts
export type Milestone = { id: string; yearLabel: string; title: string; text: string; image: ImageRef | null; source: string; verification: "P" | "A" };
// Preview set (class P only):
// 1977  Founded by Nardie Presa; first show at the Philippine Plaza (F-01, F-03)
// 1980s A bamboo design wins an international contest (F-20)
// Years in California: more than two decades abroad (F-04)
// Homecoming: hotel runways for new designers (F-04, F-05)
// 2022 to today: the numbered series at Crowne Plaza Manila Galleria (F-08, F-09 onward)
// 2025  Fashion Forte International, Jakarta (F-15)
// 2027  The 50th (F-02)
```

### 7.5 Beyond Manila (`beyond.ts`)

Jakarta 2025 (F-15) with a link to the DFA release; URBANPage partnership (F-17) with a link; Top Models programme (F-18) without names until consent.

### 7.6 Events (`events.ts`)

Unchanged from v1: `EVENTS` empty until ★C4; past dates filtered at build.

### 7.7 Data rules

Flat, JSON-serializable shapes (same as Phase 2 store). `lib/publish.ts` is the only visibility gate.

---

## 8. Engagement + CTA system (our main advantage)

### 8.1 Config (`config.ts`)

```ts
export const CTA = {
  designers: { mode: "messenger" as "messenger" | "mailto" | "form", label: "Message us about showing a collection" },
  models:    { mode: "messenger" as "messenger" | "mailto" | "form", label: "Message us about casting", note: "Casting is reviewed by the Fashion Forte panel. Send your setcard by Messenger." }, // F-16, ★G5
  partners:  { mode: "mailto"    as "messenger" | "mailto" | "form", label: "Email about sponsorship or media", subject: "Fashion Forte partnership enquiry" },
  guests:    { mode: "follow"    as "follow" | "messenger",            label: "Follow for show dates" },
  fifty:     { mode: "mailto"    as "mailto" | "form",                 label: "Ask about the 50th", subject: "Fashion Forte 50th anniversary" },
};
export const NEWSLETTER = { mode: "follow" as "follow" | "demo" | "api" };
export const ANNIVERSARY = { targetISO: "2027-09-19T00:00:00+08:00", label: "19 September 2027" }; // ★G2
export const CONTENT_SOURCE = "static";
```

`lib/links.ts` resolves each mode from `CONTACT`. A CTA whose channel is null or failed ★PG3 does not render. `"form"` modes throw a build error in Phase 1.

### 8.2 Channel facts that shape copy

- Messenger opens a blank chat; labels say what to write about.
- `mailto:` carries a subject line.
- The sticky mobile "Message us" pill opens Messenger; if Messenger fails ★PG3, it becomes "Call us" (`tel:`).
- Conversion events fire on click (§11).

### 8.3 Newsletter block

`follow` mode in preview and launch: "Anniversary news goes to our Facebook page first. Follow Fashion Forte." `demo` mode is refused on any host; `api` is Phase 2.

---

## 9. Section-by-section build

"Client line" = taken from the brief or the client's own channels. "Draft" = Altaventures copy listed in `HANDOVER.md` §5. Every section lists layout, motion, and what not to get wrong. Mobile layout is described first because it is what the client sees first.

### 9.0 Global navigation and preview ribbon

- **Preview ribbon (PH-13):** 28px bar above the nav, `--charcoal` with `--gray-dark` text: "Preview prepared for Fashion Forte by Altaventures". Dismissible for the session.
- **Theme switching:** each `SectionShell` has `data-theme="stage|paper"`; nav colors cross-fade over 0.3s via ScrollTrigger.
- **Active section:** `aria-current` on the link; 1px underline moves with Flip.
- **Anchor clicks:** Lenis `scrollTo` with nav offset; focus moves to the section heading.
- **Mobile menu:** full-height `--black` overlay, links in display type, focus trap, Esc closes, scroll lock. The "Message us" pill stays outside the menu so it is always one tap away.

### 9.1 Cover (`#top`, stage)

- **Mobile (390px):** the runway video (poster from first paint) over the top part of the screen; below it, on a black scrim: the headline in display type (40 to 48px, three lines), one sentence, and two buttons: "Walk in a show" (primary, white fill) and "See the latest show" (text link). The mirrored-F mark sits top-left in the nav.
- **Desktop:** photo fills the right 60% edge to edge; left 40% holds the type on `--black`. A giant mirrored-F outline (the client's own mark, 1px `--gold-deep` stroke, 70vh tall) sits behind the type at 12% opacity.
- **Signature intro (1.6s, once per session, no preloader):** the two halves of the mirrored F start joined at the centre of the photo as a black mask; they slide apart horizontally (`curtain` ease, 1.1s), opening onto the runway photo like stage curtains. Then the headline lines rise from masks (0.1s stagger) and the buttons fade in. **The photo element is fully rendered from first paint**; only the two mask halves move (LCP rule, §13.3).
- **Scroll:** photo scales 1.06 to 1.0; type parallax 0.9 (desktop only).
- **Do not get wrong:** no counting preloader, no gold-highlighted word block, no numbered side rail (all competitor signatures). Headline readable in HTML with JS off.

### 9.2 Order of Show: Series [N] (`#show`, paper)

The most recent show, presented as the printed running order of a programme.

- **Mobile:** heading "Order of Show" in small caps, then the series numeral in display type (120px Roman numeral, from ★PG4), date and venue line, credits line ("Directed by Audie Espino" per ★C9). Below: a vertical list of looks. Each row: look number in tabular display numerals ("01" to "12"), a 4:5 photo, and the collection or designer name only when consent exists (otherwise "Look 03"). Swipe is not needed; it is a scroll, like reading the programme.
- **Desktop:** two-column programme page. Left: sticky column with numeral, date, venue, credits, and a "Next show" card (from `EVENTS` or the follow fallback). Right: the looks in a staggered two-column grid; hovering a look brightens it and shows its number large in the margin. Photos are always in colour (the competitor's gallery is greyscale until hover, which hides colour from phone users).
- **Viewer:** tapping a look opens the full-screen viewer (dialog, focus trap, Esc, arrows, swipe, counter, credit). Opens with Flip from the tile.
- **Motion:** rows enter as if walking out: each photo slides up 24px and un-masks from the bottom (0.9s, 0.08s stagger by row); the look number counts nothing, it simply fades in. Curtain-call photo closes the list full-width with a slow 1.0 to 1.04 scale on scroll.
- **Do not get wrong:** no designer or model names without consent; no child as main subject; series number and date only from ★PG4 or class P sources.

### 9.3 Your Walk Starts Here (`#join`, stage)

Four doors, each a full-width row on `--black` separated by 1px `--gold-deep` rules. This is the section that wins the pitch: every row works.

| Row | Who | One-line description (draft) | Action |
|---|---|---|---|
| 01 | Designers | Show a collection on a Fashion Forte runway, alongside new and established designers. | "Message us about showing a collection" (Messenger) |
| 02 | Models | Casting is reviewed by the Fashion Forte panel. Send your setcard by Messenger. | "Message us about casting" (Messenger) |
| 03 | Sponsors and media | Partner with Fashion Forte for the season and the 50th. | "Email about sponsorship or media" (`mailto:`) |
| 04 | Guests | Shows are held at Crowne Plaza Manila Galleria. Dates are announced on Facebook. | "Follow for show dates" (Facebook) or upcoming list when `EVENTS` exists |

- **Mobile:** each row is a tall tap target (min 96px): number, who, description, action as a full-width button.
- **Desktop:** rows expand on hover/focus to reveal a consent-cleared photo on the right; actions are text links with an arrow that slides 6px.
- **Motion:** gold rules draw left to right as rows enter; text fades up 12px.
- **Do not get wrong:** no "applications closed/open" status unless the client states it; no forms; no age or measurement requests; no "casting call" promise.

### 9.4 Every Series, In Order (`#archive`, paper)

- **Layout:** an index of the series we can source (§7.3), set like a programme's back catalogue: each entry is a row with a large Roman numeral (display type, `--ink`), date, venue, and one paraphrased line (for example "Series XVII · 29 June 2023 · Barge Ramos closes with Filipinesque"). The "International" entry for Jakarta 2025 sits in date order with a small "Jakarta" tag.
- **Interaction:** rows with saved photos expand (button with `aria-expanded`) to a horizontal strip of 3 to 6 photos that scrolls with touch on mobile and opens the same viewer. Rows without photos do not pretend to expand.
- **Footer of the section:** "More series on Facebook" link.
- **Motion:** numerals slide in from the left as rows enter (0.6s, 0.06s stagger); expansion uses a height tween with content fade.
- **Do not get wrong:** no invented series numbers or dates; no greyscale-until-hover.

### 9.5 The Mirrored F, Since 1977 (`#since-1977`, stage)

Heritage and founder in one chapter, shorter and more personal than a full timeline.

- **Opening:** a two-line purpose statement (draft from F-05, F-06): Fashion Forte gives new designers a proper hotel runway, alongside established names, several times a year.
- **Founder block:** portrait (PH-02) left on desktop (4:5, 70vh), top on mobile. Name "Nardie Montoya Presa", roles line "Designer · Producer · Publisher of URBANPage" (F-21), and a short draft bio built only from class P facts (F-04, F-05, F-20, F-21). One gold element: his name.
- **Milestones:** a vertical list from §7.4 (no pinned horizontal scroll). Each item: year label in display type, title, one sentence; image or typographic panel. The California years appear as their own item, written plainly: "Years in California. Presa builds a practice in the United States for more than two decades." The homecoming item follows: "Home again, he sees new designers showing in malls and clubs, and gives them a hotel runway."
- **Pull quote:** the motto only if ★C5 confirms it.
- **Motion:** portrait reveals with a vertical split of the mirrored F (callback to the cover); milestones enter with year numerals rising from masks; a thin gold line grows down the left edge with scroll progress (mobile included, it is the "runway edge").
- **Do not get wrong:** none of the Q-list facts (exact birth date, shop date, room name, Singapore event name, LA dates, 2015 collection name) until the client confirms them.

### 9.6 Beyond Manila (`#beyond-manila`, paper)

The chapter the competitor does not have.

- **Jakarta 2025:** "Fashion Forte International, Jakarta, 8 February 2025": collections by Nardie Presa and Resty Lagare at Maia Hotel Jakarta, after a courtesy call at the Philippine Embassy (F-15). Text link "Read the Embassy release" to the DFA page. Image: typographic panel with "Jakarta" and the date (no rehosted DFA photos).
- **In print:** URBANPage partnership: the magazine published by Presa that features the shows and goes to every designer and model (F-17). Link to URBANPage.
- **Top Models:** one line on the Top Models programme (F-18), names only with consent.
- **Layout:** three editorial columns on desktop, stacked on mobile, each with a large label word ("Jakarta", "In print", "Top Models") in display italic.
- **Motion:** label words reveal by characters (character splitting dropped in v1.2; words fade up with the other text).

### 9.7 50th: Fifty Years On (`#fifty`, stage)

- **Layout:** a single huge gold "50th" in Bodoni (up to 760px wide), with "1977 · Series L · 2027" set small beneath. Headline "Fifty Years On", the date "19 September 2027", one sentence (draft): "Fashion Forte turns fifty. The celebration will honour the designers, models, and partners who made it." Countdown below (Days, Hours, Minutes, Seconds), then two actions: "Ask about the 50th" (`mailto:`) for sponsors and partners, and "Follow the 50th" (Facebook).
- **Countdown logic:** unchanged from v1 (absolute instant `2027-09-19T00:00:00+08:00`, 1s tick aligned to the second, paused when hidden, clamped at zero, prerendered date sentence before hydration, visible digits `aria-hidden`, daily-updated accessible sentence).
- **Motion:** the "50th" draws its stroke (SVG path, 1.4s) then fills gold; digits change by sliding within masks; no pin on mobile, no pin on desktop either (v1.2).
- **Do not get wrong:** no venue, ticket, or programme claims until ★C6; no "RSVP" status lines.

### 9.8 Footer (`#contact`, stage)

- Closing line "See you on the runway." (until ★C5).
- Contact block first, large and tappable: Messenger, phone, email, Facebook (each only if it passed ★PG3).
- Links: Show, Join, Archive, Since 1977, Beyond Manila, 50th, Privacy.
- Credits: "Photography from the Fashion Forte Facebook archive; individual credits in the viewer."
- "© {build year} Fashion Forte."

### 9.9 `/privacy` and 404

- `/privacy`: short notice covering server logs, analytics cookies if ★C11 is enabled, the outbound channels (Facebook, Messenger, email are governed by those services), and the privacy contact (★C12). Draft banner PH-10.
- 404: black page, mirrored-F mark, "This page is not on the runway.", link home. Returns HTTP 404.

---

## 10. Animation system

_(House template §10 is Payment. This build takes no payments and `COMMERCE_MODE` does not exist; the slot holds the animation system, which is this build's core technical scope.)_

### 10.1 Lenis and ScrollTrigger

```ts
const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```

- Not created under reduced motion. Touch devices keep native scrolling (`syncTouch: false`), which preserves momentum and accessibility.
- `useScrollLock` calls `lenis.stop()` and `lenis.start()` for the menu and lightbox.
- After fonts load and after images with unknown height decode, call `ScrollTrigger.refresh()` once (debounced), so pinned section lengths are measured on final layout.
- Native in-page anchor links, browser find (Ctrl+F), and keyboard scrolling must all keep working. Test each in M5.

### 10.2 Motion tokens (`motion/tokens.ts`)

```ts
CustomEase.create("editorial", "0.22, 1, 0.36, 1");   // long, soft deceleration
CustomEase.create("curtain",   "0.76, 0, 0.24, 1");   // symmetric, for masks and wipes
export const DUR = { ui: 0.3, text: 0.8, image: 1.2, section: 1.2, intro: 2.2 };
export const STAGGER = { lines: 0.1, words: 0.06, chars: 0.04, looks: 0.08 };
```

These sit inside the brief's timing table (§7.6 of the brief) and replace it as the single source. Banned eases: `bounce`, `elastic`, `back` with overshoot above 1.2.

### 10.3 Reusable utilities (`motion/reveals.ts`)

| Utility | Use | Notes |
|---|---|---|
| `revealLines(el, opts)` | Headlines, manifesto, closing statement | SplitText `type: "lines", mask: "lines", autoSplit: true`, animates `yPercent: 100 → 0` |
| `revealWords(el)` | Section subheads | `type: "words"` with mask |
| `revealChars(el)` | Not used in v1.2 | SplitText dropped; text fades up 18px |
| `revealImage(el, dir)` | All image entrances | Animates a wrapper's `clip-path: inset()`; inner image scales 1.15 → 1.0 |
| `parallax(el, speed)` | Layered compositions | `yPercent` scrubbed; disabled below 1024px and under reduced motion |
| `drawRule(el)` | Divider rules, progress lines | `scaleX: 0 → 1`, transform-origin left |

Each utility returns its tween/timeline so `useGSAP` reverts it. SplitText instances are reverted on unmount and on breakpoint change (inside `gsap.matchMedia` contexts).

### 10.4 Pre-reveal state and failsafe

- An inline script in `<head>` adds `class="motion"` to `<html>` only if `matchMedia("(prefers-reduced-motion: reduce)")` is false. CSS hides `[data-reveal]` elements only under `html.motion`, so no-JS and reduced-motion visitors see content immediately and there is no flash of revealed content for everyone else.
- Failsafe: if GSAP has not initialized within 2.5s (script error, blocked CDN), a timeout removes `html.motion`.

### 10.5 Reduced motion (`prefers-reduced-motion: reduce`)

No Lenis, no pinning (the anniversary does not pin), no parallax, no character or line splitting, no mirrored-F curtain (cover shows its end state), no Flip animation (viewer opens instantly), no looping scroll indicator. Remaining entrances become 0.4s opacity fades. All content and functions remain.

### 10.6 Responsive motion

`gsap.matchMedia` contexts: `desktop` (1024px+), `tablet` (768 to 1023px: parallax at half intensity, no pins), `mobile` (below 768px: entrances only, no parallax, no pins), each combined with the reduced-motion check. Every context returns cleanup, so rotating a tablet or resizing a window rebuilds cleanly.

### 10.7 Budgets

Animate only `transform`, `opacity`, and `clip-path`. No animated `filter: blur`, box-shadow, width, height, or top/left. At most one pinned section active at a time. No ScrollTrigger `onUpdate` that touches React state; per-frame work stays in GSAP. Target 60fps on a mid-range Android (test device recorded in `HANDOVER.md`).

---

### 10.8 Interactive effects (V2)

Intro: mirrored-F curtain with a gold rule drawing between "1977" and "2027" and the headline rising, once per session, skippable by scroll or key, never blocking the photo or video (no preloader). Sitewide: a cursor label ("View", "Play") over photos on fine pointers, magnetic primary buttons, image hover zoom inside a fixed frame, parallax on plates, scroll-scrubbed runway walk, gallery filter transitions with Flip, a stage spotlight that follows the pointer on dark chapters, countdown digits that slide. Every effect is decorative: off under reduced motion, absent on touch where it needs hover, and nothing is reachable only through it.

## 11. Analytics / event map

- Loads only when ★C11 IDs are set; otherwise events push to `window.dataLayer`.
- Events: `cta_click {cta, location}` (designers, models, partners, guests, fifty, message_pill, cover_primary, cover_secondary), `social_click {platform, location}`, `viewer_open {look_id}`, `archive_expand {numeral}`, `countdown_view`.
- **Conversion definition (house convention):** `cta_click` for designers, models, partners, fifty, and message_pill. These fire on click, not on a confirmed conversation. Intentional.
- No names, emails, or free text in any event. The wrapper accepts only allowlisted keys.
- Privacy page discloses analytics before it is enabled.

---

## 12. Launch-integrity rules (HARD CONSTRAINTS)

1. **Traceable facts.** Preview: every rendered fact is class P or A in Appendix D. Launch: class A, or class P that the client approves in writing.
2. **No competitor content.** No text, coined headings, section order, layout signatures (counting preloader, numbered side rail, gold-highlighted word, greyscale-until-hover gallery), or Q-list facts from the competitor's preview.
3. **The years abroad are told plainly** (F-04). No "uninterrupted", "every year since 1977", or "five decades of shows".
4. **No unapproved founder facts at launch** (★G4).
5. **Correct countdown** with explicit `+08:00` offset (★G2).
6. **Photo rights and consent.** Preview: client's public Facebook photos only, credited, noindex. Launch: client originals with permission. No child as main subject without guardian consent.
7. **No stock or AI imagery.** No rehosted press or DFA photos.
8. **No fake success states** and no forms in Phase 1.
9. **Every control works**; null or failing channels do not render.
10. **No unconfirmed descriptors:** "independent", "first", "premier", award names (★C8, Q-04).
11. **Preview disclosure:** ribbon and noindex on every preview route (★PG5).
12. **Placeholders look like placeholders** in staging and never reach production.

A pitch that copies a rival or misstates a 50-year history loses even if it looks better.

---

## 13. Responsive, accessibility, performance, SEO, security

### 13.1 Responsive

QA widths: 360, 390, 768, 1024, 1280, 1440, 1920px, plus a 1024 x 600 landscape tablet and iOS Safari with the dynamic toolbar (use `svh`/`dvh`, never `vh`, for full-height sections). No horizontal overflow at any width (automated check). Touch targets 44px. No hover-only content (hover previews in §9.3 also appear on focus and as static images on touch).

### 13.2 Accessibility (WCAG 2.2 AA target)

Skip link; landmarks; one H1 (hero headline); H2 per section; visible focus ring (2px `--gold` on dark, 2px `--ink` on light, offset 3px); keyboard-operable menu, viewer, archive expanders, and join rows; focus management per §9.0, §9.2, §9.4; alt text required by type; decorative layers `aria-hidden`; SplitText output keeps the original text available to assistive technology (SplitText's built-in `aria` handling, verified with VoiceOver and NVDA in M5); countdown per §9.7; contrast per §6.1; reduced motion per §10.5; no essential information conveyed only through animation.

### 13.3 Performance (targets, measured on a production build, mobile, throttled)

Lighthouse mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+. LCP 2.5s or less, INP 200ms or less, CLS 0.1 or less. These are goals; if a target is missed, `HANDOVER.md` records the measured value and the cause.

- **LCP:** the hero image (or the hero headline if the image is below the fold on mobile) is in the prerendered HTML, preloaded, and never starts at `opacity: 0`, `visibility: hidden`, or a fully closed `clip-path`. The intro animates separate overlay elements. This is the single most common reason animated hero sites fail LCP.
- **Budgets:** initial JS under 170 KB gzipped (React, GSAP core, ScrollTrigger, SplitText, Flip, CustomEase, Lenis); hero image under 250 KB (AVIF/WebP); two font files preloaded (Bodoni Moda, Archivo), others `font-display: swap` with metric-matched fallbacks; show, archive, and heritage images lazy; viewer code loaded on first tile interaction (dynamic import); video (if ★C7) loads only when its section nears the viewport, with a poster, `muted playsinline`, paused off-screen and under reduced motion.
- **CLS:** every image has width and height from content; countdown digits use tabular numerals in fixed-width boxes; SplitText waits for fonts.

### 13.4 SEO

- Title: "Fashion Forte | Runway Series Since 1977 · 50th Anniversary 2027" (draft). Description (draft): "Fashion Forte is a long-running Philippine runway series for designers, founded by Nardie Montoya Presa. Explore the archive and count down to the 50th anniversary in 2027."
- Canonical to the production domain; OG and Twitter tags with PH-12 or an approved hero image.
- JSON-LD: `Organization` (name, url, logo, `foundingDate` only after ★G2, `founder` Person only after ★G4, `sameAs` verified socials). `Event` entries for `EVENTS` only when ★C4 supplies real dates and venues.
- `sitemap.xml` and `robots.txt` at build; staging hosts send `X-Robots-Tag: noindex` via `_headers`.
- Section anchors are not separate URLs; do not list them in the sitemap.

### 13.5 Security and privacy

`_headers`: HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation off), CSP allowing self, Cloudinary, and analytics hosts only, `frame-ancestors 'none'`. No secrets exist in Phase 1. External links `rel="noopener"`. RA 10173 (Data Privacy Act): Phase 1 collects no personal data on-site; analytics cookies, if enabled, are disclosed on `/privacy`. Phase 2 forms trigger a full privacy review (§16.3).

---

## 14. Build sequence

After every milestone: run the app, test at 390px first, then the other §13.1 widths, with reduced motion on and off; check the console; post a short summary. Max 2 to 3 files per working session.

### Preview (the pitch)

- **P0 Assets (same day).** Chief saves the photo set and reads the latest series from album titles (★PG1, ★PG4) and tests contact links (★PG3). Build assistant traces the logo (★PG2) and fills `content/` from Appendix D.
- **P1 First impression.** Scaffold, tokens, fonts, `motion/`, nav with "Message us" pill, preview ribbon, **Cover with the mirrored-F intro, and Order of Show**. Deploy to the preview URL. Check on a real phone. **Gate: if the first screen on a phone does not clearly beat the competitor's first screen, iterate before continuing.**
- **P2 Usefulness.** Your Walk Starts Here (all four doors tested end to end), Every Series In Order, footer contact block.
- **P3 Story.** The Mirrored F Since 1977, Beyond Manila, 50th: Fifty Years On with countdown, `/privacy`, 404.
- **P4 Pitch QA and send.** Real-device test (one iPhone, one mid-range Android) opened from a Facebook Messenger link (in-app browser), Lighthouse mobile, reduced motion, link check, dash audit, banned-word sweep, competitor-signature sweep (§12.2), noindex check. Send with the Appendix B.1 message.

### Launch (after the client says yes)

- **L0 Inputs.** Send Appendix B.2; collect ★G1 to ★G7 and the Q-list answers.
- **L1 Replace.** Official logo, original photos, approved bio, confirmed facts promoted to class A, client lines confirmed (★C5). Set `SITE_MODE = "launch"`, remove the ribbon.
- **L2 QA.** Reduced-motion pass; keyboard pass (menu, viewer, archive expanders, join rows); screen reader pass (VoiceOver iOS, NVDA Windows); Lighthouse on the production build; real-device test; cross-browser (Chrome, Safari, Firefox, Edge); Ctrl+F and anchor links with Lenis; overflow check; placeholder sweep (`PH-`); banned-word sweep (§6.6); dash audit; link check; Appendix D trace check (every fact class A or approved P); countdown test with the clock at 2027-09-18 23:59:50 +08:00 and in a UTC-8 time zone.
- **L3 Cutover.** Only after ★G1 to ★G7. Export DNS, preserve MX/SPF/DKIM/DMARC records before any change, attach the domain to Pages, verify HTTPS and the `www` redirect, keep any old site recoverable for 30 days.

---

## 15. Definition of done

### Preview done

1. Opened from a Facebook Messenger link on a phone, the cover loads with the photo visible in under 2.5s on 4G and the intro finishes in 1.6s.
2. All eight sections render from content; no hardcoded strings.
3. Every CTA reaches a real channel (tested by sending a message, placing a call, and opening a mail draft).
4. Every rendered fact maps to Appendix D class P or A; zero Q-list facts rendered.
5. Competitor-signature sweep passes (§12.2); no copied headings or text.
6. Ribbon visible; noindex header present on every route.
7. Zero console errors; no broken images; reduced motion verified; zero em and en dashes.

### Launch done

Client sign-off on the design (date logged); all sections render from content; every CTA resolves to a client-confirmed channel; countdown correct at three test instants (including zero) and in two time zones; mobile menu, viewer, and expanders keyboard-operable; reduced motion verified; zero console errors; Lighthouse and Core Web Vitals targets met or gaps documented; every rendered fact class A or approved P; no placeholders outside the registry; zero em and en dashes; `SITE_MODE = "launch"`, ribbon removed, all photos client originals with permission, Q-list resolved or removed, **`HANDOVER.md` complete (Appendix A)**.

---

## 16. Explicitly OUT of scope for Phase 1 (reserved spec, do NOT build now)

### 16.1 Activation constants

| Constant | Phase 1 | Phase 2 | Turns on |
|---|---|---|---|
| `NEWSLETTER.mode` | `"follow"` | `"api"` | Subscribe form posting to a Pages Function; double opt-in email via Resend; D1 `subscribers` table |
| `CTA.models.mode` | `"messenger"` | `"form"` | Model application form (requires ★P2) |
| `CTA.designers.mode` | `"messenger"` | `"form"` | Designer application form |
| `CTA.partners.mode` | `"mailto"` | `"form"` | Media and partnership enquiry form |
| `CTA.guests.mode` | `"follow"` | `"messenger"` or Phase 2 RSVP | Event RSVP |
| `CONTENT_SOURCE` | `"static"` | `"store"` | `getContent.ts` reads published JSON from D1 at build; same shapes (§7) |
| `ADMIN_ENABLED` (env) | absent | `"true"` | `/admin` responds; absent = 404. Renewal kill switch |

### 16.2 Reserved: content admin

Series editor (numeral, date, venue, looks with photos, credits; rights and consent checkboxes required before publish), heritage milestone editor (source field required; verification class is developer-only), events list. Each series can generate a `/series/[numeral]` page. Publish triggers a Pages deploy hook. WorkOS AuthKit, allowlisted admins (★P3).

### 16.3 Reserved: forms with personal data

Any form that collects personal data needs: purpose statement, consent checkbox, privacy notice update, retention period, Turnstile, rate limiting, and server-side validation. The model application additionally needs an age gate and guardian consent path (★P2), and must not collect body measurements or photos until the client defines who reviews them and how long they are kept.

**Building any of §16 during Phase 1 is scope creep: flag and defer.**

---

## 17. Working rules for the build assistant (Claude Code, Lovable, or equivalent)

- Phase 1 only. No forms that collect personal data, no fetch calls, no backend.
- All content through `getContent.ts`; visibility only through `lib/publish.ts`; motion only through `src/motion/`.
- Every animated component uses `useGSAP` with a scope ref; never create ScrollTriggers outside it.
- GSAP is the only animation engine. Do not install Framer Motion, AOS, or similar.
- The hero image is never hidden at first paint (§13.3).
- If a field is null or unverified, render its registered placeholder or hide it as specified. Never fill it with something plausible, especially years and biography.
- `--gold` is never text on `--paper`; use `--gold-ink` (§6.1).
- Never use the competitor signatures listed in §6.0 or any Q-list fact.
- Respect `SITE_MODE`; class P content renders only in preview.
- No em dashes or en dashes in anything you write.
- When the client brief and this file conflict, this file wins; note it in `HANDOVER.md` §9.
- On completion, produce `HANDOVER.md` from Appendix A.

---

## 18. Mandatory deliverable: the handover file

At the end of the build the assistant **must** generate `HANDOVER.md` at the repo root from **Appendix A**. Readers: (a) Altaventures and Fashion Forte at the review call, (b) whoever maintains the site or builds Phase 2. No handover = build incomplete.

---

# APPENDIX A: `HANDOVER.md` TEMPLATE

> Copy to `HANDOVER.md` at repo root and fill every field. Write "n/a" if truly not applicable; never leave a bracket.

```markdown
# HANDOVER: Fashion Forte · Phase 1

**Built by:** Altaventures Business Development Services
**Handover date:** [YYYY-MM-DD] · **Spec version built:** [vN]
**Preview URL:** [pages.dev url] · **Staging:** [fashionforte.altasme.com] · **Live URL:** [domain or "not live: gates open"] · **Repo:** [url]

## 1. What was delivered
- [Sections shipped per §4.1, and which series appear in the archive]
- [Each placeholder shipped, by PH ID, and its current behavior]

## 2. Run & deploy
- Install `npm install` · Dev `npm run dev` · Build `npm run build` · Preview `npm run preview`
- Cloudflare Pages: build command `npm run build`, output `dist`
- Env var names (values in Cloudflare only): VITE_META_PIXEL_ID, VITE_GA4_ID

## 3. Where to edit content
- `src/content/site.ts` (copy, contact, SITE_MODE), `show.ts`, `archive.ts`, `heritage.ts`, `beyond.ts`, `events.ts`, `config.ts`
- Adding a photo: upload to Cloudinary folder [name], add a record with credit, rightsConfirmed, subjectsNamed, possibleMinor
- Countdown target: `ANNIVERSARY.targetISO` in `config.ts`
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
- Draft copy awaiting approval: [list by section]
- SITE_MODE: [preview/launch] · Q-list items resolved: [list]
- Unpublished photos and why (rights, consent, minor): [count and IDs]
- Heritage milestones published / withheld: [list]
- Open content blockers: [every open ★C with current behavior]

## 6. Launch-integrity status
- [ ] ★G1 logo received
- [ ] ★G2 founding date and countdown target confirmed: [value, source]
- [ ] ★G3 photography minimum met with rights: [counts]
- [ ] ★G4 founder bio approved: [date, by whom]
- [ ] ★G5 channels verified; every CTA tested
- [ ] ★G6 design ownership confirmed: [summary]
- [ ] ★G7 written approval: [date, name, channel]
- [ ] Appendix D trace check run on [date]
- [ ] Banned-word sweep, dash audit, placeholder sweep run on [date]
- [ ] Reference fidelity sign-off: [date]
- Remaining placeholders: [PH IDs]

## 7. Quality results
- Lighthouse mobile (production build): Perf [ ] · A11y [ ] · BP [ ] · SEO [ ]; LCP [ ] · INP [ ] · CLS [ ]
- Test devices: [models, OS, browser] · Frame rate observations: [notes]
- Screen readers tested: [VoiceOver iOS version, NVDA version]
- Countdown tests: [instants and time zones checked]

## 8. Analytics
- Meta Pixel ID: [set/blank] · GA4 ID: [set/blank] · Conversions: cta_click (designers, models, partners, fifty, message_pill)

## 9. Known limitations / conflicts noted
- [Brief vs spec conflicts resolved per §17]
- [Reference recording deviations, with reasons]
- [Legacy redirect map]

## 10. Recommended next steps (plain language for Fashion Forte)
- [Documents and photos that would unlock hidden content]
- [What Phase 2 adds: newsletter, applications, RSVP, self-service series pages]
```

---

# APPENDIX B: Messages and Privacy outline

### B.1 Pitch message (send with the preview link, from Chief Alta, by Messenger to the Fashion Forte page)

> Good day, Sir Nardie and the Fashion Forte team! Congratulations on the coming 50th anniversary. We prepared a free preview of a website for Fashion Forte, built for phones and for running the shows: designers, models, sponsors, and guests can each reach your team in one tap. It also includes the Jakarta 2025 show and the URBANPage partnership.
>
> Preview: [link]
>
> Everything in it comes from your Facebook page and published articles, and it is not public on Google. If you like the direction, we will replace the photos with your originals, confirm every date and detail with you, and launch it on your own domain before the 50th. No obligation. Thank you!

(Keep it short. Do not mention or criticize the other developer.)

### B.2 After the client says yes: confirmation list

> Thank you for choosing Altaventures! To launch, we need:
> 1. Your logo files (vector if available).
> 2. Confirmation of the founding date, 19 September 1977, and whether the countdown should end on that date or on the date and time of your 50th celebration.
> 3. Original photos with the photographer's name for each, and permission to publish. Please confirm that no one under 18 appears, or that a parent or guardian has consented.
> 4. Sir Nardie's approval of the biography text we will send.
> 5. A few details to confirm for the history section: his birth date (and whether to show it), the shop in Malate, the first gala's ballroom, the 1980s bamboo award (event name and year), his years in Los Angeles, his 2015 Philippine Fashion Week collection, and the details of Series XXVIII and XXIX. Scans of old programmes or prints are very welcome.
> 6. Whether "What's your forte?", "Fashion is not merely what we wear...", and "Celebrating the Past. Inspiring the Present. Creating the Future." are Fashion Forte's own lines.
> 7. Which inbox and Messenger account should receive designer, model, sponsor, and media messages, and the current casting panel.
> 8. Upcoming show dates and 50th celebration details when ready.
> 9. Domain access, and written approval of the final site before launch.

### B.3 Privacy notice outline (draft headings; Fashion Forte approves text)

Who we are and how to reach our privacy contact · What this site collects (server logs; analytics cookies if enabled; no forms) · Links to Facebook, Messenger, and email are governed by those services · Your rights under the Data Privacy Act of 2012 · Changes to this notice · Effective date.

---

# APPENDIX C: Review log (what changed from the client brief, and why)

Rows 1 to 26 are from v1 and still apply except where a v1.1 row below replaces them.

| # | Brief issue | Resolution in this spec |
|---|---|---|
| 1 | "50 Years" and "Five Decades" imply continuous operation | Replaced by #27 and #31: the years abroad are now public (F-04) and told plainly |
| 2 | Countdown time zone and target | Absolute instant `+08:00` (§9.7), ★G2 |
| 3 | Four consecutive light sections | Superseded by #28 (new structure alternates stage and paper) |
| 4 | Anniversary sections and headline repeated | Superseded by #28 (one anniversary chapter) |
| 5 | Demo newsletter success state | `follow` mode only; `demo` refused on all hosts (§8.3) |
| 6 | Placeholder routes for CTAs | Every CTA resolves to a tested channel (§8) |
| 7 | Two animation engines | Framer Motion removed |
| 8 | SplitText licensing | Free since GSAP 3.13 |
| 9 | Nav without contact or anniversary | Superseded by #33 |
| 10 | No events data | `EVENTS` with follow fallback |
| 11 | Gold and gray fail contrast on light | Derived `--gold-ink`, `--gray-light` (§6.1) |
| 12 | Animated hero risks LCP | Mask halves animate, photo visible from first paint (§9.1) |
| 13 | Pinned horizontal timeline regardless of data | Removed; vertical milestones (§9.5) |
| 14 | Horizontal timeline keyboard access | No longer applicable |
| 15 | Per-second countdown and screen readers | Visible digits hidden; daily sentence |
| 16 | No consent rules for people in photos | Consent fields; no child as main subject |
| 17 | Dense masonry breaks focus order | Programme list and curated grids (§9.2) |
| 18 | No rule against frontend application forms | No personal-data forms in Phase 1 |
| 19 | Design ownership | Superseded by #29 and ★G6 |
| 20 | "Closely follows the reference" untestable | Superseded by #29: we do not follow the reference |
| 21 | `data/` folder naming | `content/` house pattern |
| 22 | "Independent" descriptor | Not used (★C8) |
| 23 | Flash of content before animation | `html.motion` pre-state with failsafe |
| 24 | Staging indexing, privacy, 404 | Added |
| 25 | Timing table | Motion tokens file |
| 26 | Em and en dashes | Removed |
| 27 | **The brief's headings and structure match the competitor's preview word for word** (likely written from its screen recording) | New concept "The Programme" (§6.0), new headings, new section order leading with the latest show and ways to take part (§4.1) |
| 28 | Competitor layout signatures (year-counting preloader, numbered 00 to 08 side rail, gold-highlighted word, greyscale-until-hover gallery, heritage-first order) | Explicitly banned (§12.2); replaced by mirrored-F curtain intro, programme typography, colour photos, present-first order |
| 29 | Brief asks to "recreate the reference" | Not followed. The reference is a rival's unpaid preview; recreating it is copying and a weak pitch |
| 30 | v1 gated the build on client inputs | Preview gates (★PG1 to ★PG5) use public sources; client gates move to launch (§2) |
| 31 | History needed sourcing without copying the competitor's research | Independent ledger (Appendix D); competitor-only facts become the Q-list for the client |
| 32 | No international or partner story | "Beyond Manila" chapter: Jakarta 2025 (DFA source), URBANPage, Top Models (§9.6) |
| 33 | Competitor preview has no reachable contact | Always-visible "Message us" on mobile; contact-first footer; four working doors (§8, §9.3) |
| 34 | Founder chapter and timeline as two long sections | One chapter, "The Mirrored F, Since 1977" (§9.5) |
| 35 | Footer closing line and motto may be competitor-coined | Used only after ★C5 confirms they are the client's lines |

---

# APPENDIX D: Source audit and content verification ledger

### D.0 Client-approved documents (class A, v2.0)

`docs/client/FashionForte_1977.md` and `docs/client/FashionForte_50_Years.md` were supplied by Fashion Forte through Altaventures on 2026-12-10 as approved content. Facts in them are class A and may render in preview and launch. They resolve Q-01 (born 6 November 1952), Q-02 (Malate shop, 25 April 1977), Q-03 (Luzon-Visayas Ballroom), Q-04 (1988 Singapore Fashion Connection, Bamboo Gown, reported grand prize), Q-05 (United States 1990, home 25 January 2012), Q-06 in part (2015 revival with Audie and Joey Espino; "Rhapsody of Hue" is not in the client documents and stays unused), Q-07 (Series XXVIII in August 2026 with Ulysses King's Threads Across Sands and Sergio Azuaga; Series XXIX's "1 Model. 1 Designer. 1 Look."), Q-09 (taglines are Fashion Forte's own). Still open: Q-08 (scans beyond those supplied), Q-10 (Estocado's title). Series XXVIII's date, 27 August 2026, is read from the date stamp on the client's portrait booth photograph. Copy is written fresh from these facts; nothing is taken from the competitor's wording.

Source of record: `FashionForte_Assets_and_Facts.md` (2026-12-10). Classes: **P** published by a credible third party or the client's own channel (usable in the preview); **A** client-confirmed (required at launch); **Q** seen only on the competitor's preview (never rendered; ask the client).

### D.1 Fact ledger: independently sourced (usable in the preview with the stated wording)

Class **P** = published by a credible third party or the client's own channel. Usable in a preview. Must be confirmed by the client before launch (becomes class A).

| ID | Fact | Source | Class | Safe preview wording |
|---|---|---|---|---|
| F-01 | Founded in 1977 by Nardie Presa | Client's Facebook page intro; 2023 Instagram captions; Agimat 2023 | P | "Since 1977" / "Founded by Nardie Montoya Presa in 1977" |
| F-02 | Exact date 19 September 1977 | Client brief | P (client-supplied via brief) | Use for the countdown; confirm at launch |
| F-03 | First show at the hotel now known as Sofitel Philippine Plaza (then Philippine Plaza) | Agimat 2023 ("the now Manila Sofitel Hotel") | P | "Born in 1977 at the Philippine Plaza" (confirm venue name style) |
| F-04 | Presa spent more than two decades in the United States (California) before returning | Daily Tribune, Sept 2023 | P | "After more than two decades in California, Presa came home" |
| F-05 | His reason for the hotel format: emerging designers were limited to malls and clubs | Daily Tribune, Sept 2023 | P | Paraphrase only |
| F-06 | Held at least four times a year | Daily Tribune, Sept 2023 | P | "Several shows a year" |
| F-07 | Director: Audie Espino (long-time director) | Tribune 2023; Philstar 2023; BusinessMirror 2022 and 2023; DFA 2025 | P | Credit line "Directed by Audie Espino" (confirm he wants credit) |
| F-08 | Home venue: Crowne Plaza Manila Galleria, Ortigas Center; Ruby Ballroom used for XXIII | Philstar 2023; Simpol 2025; Facebook page | P | "At home at Crowne Plaza Manila Galleria" |
| F-09 | Series XV: 20 October 2022, Crowne Plaza Manila Galleria (Resty Lagare's first local collection) | BusinessMirror, 31 Oct 2022 | P | Archive entry |
| F-10 | Series XVII: 29 June 2023, Barge Ramos "Filipinesque" as finale | Philstar Aug 2023; BusinessMirror Jul 2023; Positively Filipino | P | Archive entry |
| F-11 | Series XVIII (Sept 2023): Albert Andrada, Jezelle Amorado, Carl Arcusa, Toni Kimpo | Daily Tribune, 25 Sept 2023 | P | Archive entry (designer names with consent at launch) |
| F-12 | Series XXIII: 20 March 2025, Ruby Ballroom, standing-room crowd; La Presa summer collection opened; Ken Pizarro finale | Simpol.ph, 2025 | P | Archive entry |
| F-13 | The series doubles as a training ground for aspiring models; lineups include children's wear and child models | Simpol.ph, 2025 | P | Supports the model pathway; triggers the minors rule |
| F-14 | Series XXIV staged at Crowne Plaza, featuring bridal designs | The Market Monitor, 2025 | P | Archive entry |
| F-15 | **Fashion Forte International, Jakarta: 8 Feb 2025, Maia Hotel Jakarta**, collections by Nardie Presa and Resty Lagare; courtesy call at the Philippine Embassy beforehand (Presa, Audie Espino, Doods Domingo) | Philippine Embassy Jakarta (DFA) photo release | P (official) | **Differentiator: the competitor does not show this.** "Beyond Manila" chapter |
| F-16 | Model casting: setcards to panelists Nardie Presa, Haydee Padilla, Vladimir Estocado | Instagram captions indexed on Picuki (2023) | P (dated) | Model pathway copy; confirm current panel |
| F-17 | URBANPage: printed fashion and lifestyle magazine; Presa is publisher, Estocado editor-in-chief; event partner of the shows; every designer and model receives a copy | urbanpage.pages.dev | P | "In print with URBANPage" partner block |
| F-18 | URBANPage feature on Fashion Forte's first Top Models (Danielle Alexandrea Villalba, Emjay Macalintal) | urbanpage.pages.dev | P | Possible "Top Models" programme mention; names only with consent |
| F-19 | Earlier, a Fashion Forte show ran at FAB Restaurant, Holiday Inn Manila Galleria, directed by Geena Zablan; organizer said shows were booked months ahead | SunStar Baguio (undated) | P (undated) | Demand signal for pitch copy; not a dated milestone |
| F-20 | Presa studied pre-medicine at De La Salle University; his bamboo design won an international contest in the 1980s | Agimat 2023 (by Vladimir Estocado) | P | Founder chapter, pending bio approval at launch |
| F-21 | Presa described as publisher of URBANPage and a long-time designer-producer ("brainchild of designer-producer Nardie Presa") | Philstar 2023; URBANPage | P | Founder roles line |

### D.2 Facts seen only on the competitor's preview (do NOT use; ask the client)

These may be accurate (the competitor probably got them from the client), but we have no independent source, and lifting them from a rival's page is copying their research.

| ID | Claim on competitor preview | Ask the client |
|---|---|---|
| Q-01 | Born 6 November 1952 | Confirm, and whether he wants a birth year shown |
| Q-02 | Opened a shop in Malate on 25 April 1977 | Confirm |
| Q-03 | First gala in the Luzon-Visayas Ballroom of the Philippine Plaza | Confirm room name |
| Q-04 | 1988 Singapore Fashion Connection grand prize for a bamboo gown | Confirm event name and year (F-20 confirms a 1980s bamboo award) |
| Q-05 | Moved to Los Angeles in 1990, returned 25 January 2012 | Confirm dates (F-04 confirms "more than two decades") |
| Q-06 | 2015 return to Philippine Fashion Week with "Rhapsody of Hue"; revival of Fashion Forte with the Espinos | Confirm |
| Q-07 | Series XXVIII (Aug 2026) and XXIX (12 Nov 2026) details, "1 Model. 1 Designer. 1 Look." format | Confirm and supply photos |
| Q-08 | Archive scans: 1983 programme, "A Night with the Navy" print, early runway prints | Ask for the scans directly |
| Q-09 | "What's your forte?" and the motto ("Fashion is not merely what we wear...") | Confirm these are Fashion Forte's own lines, not the competitor's |
| Q-10 | Head photographer title for Vladimir Estocado, FPPI | Confirm title wording |

**END OF SPEC**
