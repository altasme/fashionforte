# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 18 + Vite + TypeScript with build-time prerender (vite-react-ssg), Tailwind CSS, GSAP (ScrollTrigger) and Lenis, deployed as static assets on Cloudflare Workers. Chosen by the user on 2026-12-10, matching the build spec (CLAUDE.md section 3).

## Users

- **Fashion Forte's founder and team** (Nardie Montoya Presa, director Audie Espino, PR lead Vladimir Estocado) judging a competitive preview, most likely opened from the Facebook page on a phone, next to a rival developer's preview.
- **After launch:** emerging and established Filipino designers who want a runway, aspiring models, sponsors and media, and guests who want show dates.

## Product Purpose

The website for Fashion Forte, a Manila fashion show series founded by Nardie Montoya Presa in 1977, leading up to its 50th anniversary on 19 September 2027. Success for the preview: the client picks Altaventures. Success after launch: designers, models, sponsors and guests reach a real person through a working channel.

## Positioning

A site set like the printed show programme Fashion Forte has always handed out, leading with the latest show and the ways to take part, where every call to action reaches a real person (Messenger, phone, email, Facebook). The rival preview leads with heritage and has no working contact path.

## Operating Context

Shows are staged at Crowne Plaza Manila Galleria, Ortigas Center, several times a year, numbered in Roman numerals (Series XV, XVII, XXIII, XXIV and on). URBANPage, a printed magazine Presa publishes, covers the shows. Casting goes through a panel; setcards are sent by Messenger.

## Capabilities and Constraints

- Phase 1 is a static frontend only: no forms that collect personal data, no fake success states, no CMS.
- Preview runs on a noindex URL with a visible "Preview prepared for Fashion Forte by Altaventures" ribbon.
- Facts shown must trace to the sourced ledger (CLAUDE.md Appendix D, class P); facts seen only on the competitor's preview never render.
- No photo where a child is the main subject; names in captions only with consent.
- No en or em dashes anywhere in copy.
- Open: number and date of the most recent series (PG4); whether the Messenger link and phone number are the channels to show (PG3).

## Brand Commitments

- Name: Fashion Forte. Logo: the FF monogram (an F and a mirrored F) with the condensed "FASHION FORTE" wordmark, supplied as raster (`assets/brand/`).
- Black and gold belong to the brand (the 50th anniversary cover artwork uses a gold "50th").
- The anniversary is shown as "50", readable at a glance; Roman numerals are kept for the series.
- Voice: editorial, warm, precise; a platform for designers, not a pageant of superlatives. No "first", "biggest", "premier", "iconic", "award-winning".

## Evidence on Hand

- Client-supplied photo set (68 images, in `src/assets/photos/` after processing): runway looks, designer bows, packed ballroom, finale line-ups, step-and-repeat portraits, founder portraits, an early show programme cover and an early runway print.
- Runway video of a Nardie Presa collection (43s, vertical, "Fabmanilaph" watermark).
- Sourced facts: CLAUDE.md Appendix D and `docs/FashionForte_Assets_and_Facts.md`.
- No testimonials, ticket prices, sponsorship packages or 50th programme details exist yet; none may be invented.

## Product Principles

1. Every control reaches a real person or a real section.
2. Present first: the latest show and the ways to take part come before the history.
3. Heritage is told truthfully, including the two decades Presa spent in California.
4. The photographs are the content; the design frames them like a printed programme.

## Accessibility & Inclusion

WCAG 2.2 AA target; readable with JavaScript off and under reduced motion.
