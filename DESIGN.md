---
name: Fashion Forte
description: The printed show programme of a Manila runway series, set for the web.
colors:
  stage: "#000000"
  ink: "#0b0b0b"
  charcoal: "#1c1c1c"
  paper: "#f3f2ef"
  paper-rule: "#d3d0c8"
  stage-rule: "#2a2a2a"
  gold: "#c9a85b"
  gold-deep: "#a78a4d"
  gold-ink: "#7a5f24"
  mute-paper: "#5e5c57"
  mute-stage: "#a3a3a3"
  white: "#ffffff"
typography:
  display:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni 72', Didot, 'Times New Roman', serif"
    fontSize: "clamp(64px, 6.6vw, 124px)"
    fontWeight: 420
    lineHeight: 0.94
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni 72', Didot, 'Times New Roman', serif"
    fontSize: "clamp(44px, 7.2vw, 112px)"
    fontWeight: 420
    lineHeight: 0.94
    letterSpacing: "-0.02em"
  headline-sm:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni 72', Didot, 'Times New Roman', serif"
    fontSize: "clamp(36px, 5vw, 76px)"
    fontWeight: 420
    lineHeight: 0.94
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni 72', Didot, 'Times New Roman', serif"
    fontSize: "clamp(34px, 4.2vw, 58px)"
    fontWeight: 420
    lineHeight: 1
  caption-serif:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni 72', Didot, 'Times New Roman', serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(16px, 0.35vw + 15px, 18px)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.1em"
    fontVariation: "'wdth' 72"
  label-action:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    letterSpacing: "0.1em"
    fontVariation: "'wdth' 72"
rounded:
  none: "0px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 5vw, 80px)"
  section: "clamp(88px, 12vw, 184px)"
  nav: "64px"
  ribbon: "28px"
  column-gap: "6%"
  stack: "56px"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.stage}"
    typography: "{typography.label-action}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "54px"
  button-primary-hover:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.stage}"
  button-primary-paper:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.label-action}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "54px"
  button-primary-paper-hover:
    backgroundColor: "{colors.gold-ink}"
    textColor: "{colors.white}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    typography: "{typography.label-action}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "54px"
  button-ghost-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.stage}"
  text-link:
    typography: "{typography.label-action}"
    padding: "6px 0"
  nav-pill:
    backgroundColor: "{colors.white}"
    textColor: "{colors.stage}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "38px"
  nav-pill-hover:
    backgroundColor: "{colors.gold}"
  ribbon:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.mute-stage}"
    height: "{spacing.ribbon}"
    padding: "0 40px"
---

# Design System: Fashion Forte

## Overview

**Creative North Star: "The Show Programme"**

The site is set like the printed programme Fashion Forte hands out at every show: a cover, an order of show, the back catalogue, the founder, the 50th. It is printed on two stocks. Stage is true black, carrying white Didone headlines and runway photography edge to edge. Paper is a cool off-white programme stock, set in ink with condensed caps running heads and hairline rules. Sections alternate between the two stocks, and the alternation is the page's rhythm.

Density is low and editorial: very large Bodoni Moda headlines, generous section padding, asymmetric 12 column splits, and photographs at full bleed or in staggered runway sequences. Structure comes from 1px rules, never from boxes, cards or shadows. The real FF monogram is the only ornament: it parts like stage curtains to open the cover once per session and sits at very low opacity behind the desktop headline.

Motion is a curtain rising. Headline lines slide up out of a mask, images reveal from the bottom edge upward, and content is visible by default with JavaScript off or under reduced motion. Gold is a thread, not a fill.

**Key Characteristics:**
- Two stocks: black stage and cool paper, alternating by section.
- Roman Didone display (Bodoni Moda, weight 420), never italic.
- Condensed Archivo caps (72% width, 0.1em tracking) for every running head, label and action.
- Hairline rules as the only structure; square corners throughout.
- Numbers set like a printed running order: lining Didone figures and Roman numerals.
- Gold reserved for the 50th, the curtain monogram, rules on stage and interaction states.

## Colors

A near monochrome programme in black, ink and paper, threaded with one antique gold.

### Primary
- **Programme Gold** (gold): the 50th anniversary mark, the curtain monogram, text selection, the focus ring on stage, the hover fill of stage buttons and the nav pill, the active Join row heading and hovered footer contacts.
- **Rule Gold** (gold-deep): hairline rules on stage (Join rows, footer contacts) and the scroll-scrubbed runway edge line in Since 1977.
- **Printer's Gold** (gold-ink): gold's voice on paper, where the bright gold would fail contrast: the hover fill of paper buttons and the focus ring on paper.

### Neutral
- **Stage Black** (stage): the stage stock. Cover, Join, Since 1977, the 50th, menu and viewer backdrops.
- **Ink** (ink): text on paper, the paper button fill, and the footer stock, a closing page a hair softer than stage.
- **Charcoal** (charcoal): the preview ribbon only.
- **Programme Paper** (paper): the paper stock. Order of Show, Archive, Beyond Manila, and the scrolled nav over paper.
- **Paper Rule** (paper-rule): hairlines on paper and the nav's bottom rule over paper.
- **Stage Rule** (stage-rule): neutral hairlines on stage (milestones, menu links) and the edge line track.
- **Paper Mute** (mute-paper): secondary text on paper: meta lines, captions, credits roles.
- **Stage Mute** (mute-stage): secondary text on stage: ribbon, countdown units, fine print, contact keys.
- **White** (white): headlines and primary text on stage, the stage button fill.

### Named Rules
**The Two Stocks Rule.** Every section sits on stage or paper. The only other surfaces are ink for the footer, charcoal for the ribbon, and translucent stage or paper behind the scrolled nav. No tinted panels, no third background.

**The Gold Thread Rule.** Gold appears as a mark, a hairline or a state, never as a block of fill at rest and never as a glow. On paper it always becomes gold-ink.

## Typography

**Display Font:** Bodoni Moda Variable (with Bodoni 72, Didot, Times New Roman)
**Body and Label Font:** Archivo Variable (with Archivo, Helvetica Neue, Arial)

**Character:** A fashion print pairing: a high contrast Didone at optical size auto for every heading and number, against a plain grotesque that compresses to 72% width for programme style running heads.

### Hierarchy
- **Display** (420, clamp(64px, 6.6vw, 124px) on desktop, clamp(46px, min(13.4vw, 7.4svh), 96px) on mobile, 0.94): the cover headline only, set in stacked lines.
- **Headline** (420, clamp(44px, 7.2vw, 112px), 0.94): section titles. A smaller step, clamp(36px, 5vw, 76px), serves subsection titles such as the show floor strip. The footer closing line runs larger, clamp(48px, 8vw, 128px).
- **Title** (420, clamp(34px, 4.2vw, 58px), 1): Join row audiences, founder name, Beyond Manila words, milestone years. Milestone headings step down to clamp(24px, 2.2vw, 32px).
- **Serif caption** (400, 19px, 1.3): look captions, series notes, the purpose statement (clamp(28px, 3.4vw, 52px), 1.14, max 24ch).
- **Body** (400, clamp(16px, 0.35vw + 15px, 18px), 1.6): running copy, held to 36ch to 62ch depending on context.
- **Label** (600, 12.5px, 0.1em, uppercase, 72% width): running heads, meta lines, captions, nav links, countdown units, credits roles. Actions use the same voice at 13.5px.

### Named Rules
**The Roman Didone Rule.** Bodoni Moda is set roman at weight 420 (400 for long serif passages). Never italic, never bold. Emphasis comes from scale, not slope.

**The Running Order Rule.** Numbers that carry meaning (look numbers, years, dates, the countdown) are set in the Didone with lining tabular figures. Series are numbered in Roman numerals; the anniversary is always "50".

**The Running Head Rule.** Uppercase belongs only to the condensed Archivo label voice. No uppercase Didone, no tracked body text.

## Layout

A centred wrap of max 1600px with a fluid gutter (spacing.gutter). Sections carry fluid vertical padding (spacing.section). Below 1024px everything stacks in a single column with 48px to 56px gaps. From 1024px the page uses asymmetric splits rather than equal columns: 5fr / 7fr (cover, founder, Beyond Manila), 4fr / 8fr (Order of Show, milestones), 7fr / 4fr (Join), with a 6% to 7% column gap. Side columns that annotate a longer one (show aside, Join preview) are sticky at the nav height plus 40px.

The Order of Show runs a 6 column looks grid with deliberate staggering on desktop: a 4 column look, a 2 column look dropped by 46%, an offset 4 column look, a full width look, then a 4 and 2 pairing. On mobile all looks are full width except the small look, inset by one column. Images keep printed proportions: 4:5 portraits, 3:2 and 16:9 landscapes, 4:3 in the horizontal show floor strip.

The cover on mobile puts the video in the top 58svh with the copy on black overlapping its fade by 56px; on desktop the headline column sits left on black at 5/12 with the media filling the right 7/12 at full height. The nav is a sticky 64px bar under a 28px ribbon; links appear from 1100px, a full screen Didone menu below.

## Elevation & Depth

Flat. Depth comes from the two stocks, from photographs, and from gradient fades that dissolve the cover media into the stage black. There are no drop shadows. Box shadow appears only as a 1px line: the inset outline of ghost buttons and the bottom rule of the nav over paper. The scrolled nav is the one translucent layer, with a 10px backdrop blur.

### Named Rules
**The Hairline Rule.** Lists, rows, meta blocks and contact lines are divided by 1px rules (paper-rule on paper, stage-rule or gold-deep on stage), never by cards, fills or shadows.

## Shapes

Square corners everywhere: buttons, image frames, the viewer, the menu. The single rounded element is the nav's Message us pill (rounded.pill), which reads as a ticket against the square page. Image frames clip their photographs and carry a neutral placeholder tone while loading. The FF monogram is the only recurring silhouette and is coloured through its own alpha mask so it can take any stock's colour.

## Components

### Buttons
Square, condensed and quiet until touched.
- **Shape:** square corners (rounded.none), 54px minimum height.
- **Primary on stage:** white fill, stage text, condensed label caps; fills gold on hover over 0.3s.
- **Primary on paper:** ink fill, white text; fills gold-ink on hover.
- **Ghost:** transparent with an inset 1px white outline at 55% opacity; fills white with stage text on hover. Used for secondary actions on stage, including all but the first Join row on mobile.
- **Focus:** a 2px gold outline offset 3px on stage, gold-ink on paper.

### Text Link
Condensed caps with a 1px underline drawn as a background. On hover the underline retracts to the right over 0.45s and the trailing arrow nudges 5px forward. External links use an up-right arrow.

### Navigation
A sticky 64px bar that changes surface with the section beneath it: transparent over the cover, 86% stage with blur over stage, 92% paper with blur and a paper-rule underline over paper. Links are condensed caps with a 1px underline that draws in from the left on hover and for the current section. The brand is the monogram plus wordmark; the only action is the Message us pill. Below 1100px a Menu label opens a full screen stage menu of Didone links divided by stage rules.

### Preview Ribbon
A 28px charcoal band above the nav in 12px stage mute text with a close control.

### Running Order Rows (signature)
The programme's list form, used in Join, the Archive series list and the footer contacts: full width rows between hairlines, a Didone title or numeral on the left and running head meta or an action on the right. In Join on desktop the active row's heading turns gold and shifts 8px right while a sticky 4:5 preview crossfades to that row's photograph.

### Look Card
A clipped image frame that scales to 1.03 over 1.2s on hover and opens a full screen viewer, captioned below by a large Didone look number and a serif caption, like a printed running order.

### Curtain Monogram (signature)
On first load per session, two stage panels carrying the left and right halves of the gold FF monogram part sideways to open the cover (1.1s, power4 in out), then headline lines rise out of their masks.

## Do's and Don'ts

### Do:
- **Do** alternate stage and paper by section, and keep each section on one stock.
- **Do** set every heading and meaningful number in Bodoni Moda at weight 420, roman, with lining figures.
- **Do** set every label, running head, nav link and action in condensed Archivo caps (72% width, 600, 0.1em).
- **Do** divide content with 1px hairlines and keep corners square.
- **Do** switch gold to gold-ink whenever it lands on paper.
- **Do** reveal by masks that open upward, and keep content visible with JavaScript off or reduced motion.
- **Do** let photographs run edge to edge or in staggered, printed proportions (4:5, 3:2, 16:9).

### Don't:
- **Don't** set Bodoni Moda in italic or bold.
- **Don't** use gold as a resting fill, a background panel or a glow.
- **Don't** add cards, tinted panels, drop shadows or rounded corners; the nav pill is the only rounded element.
- **Don't** add ornament beyond the FF monogram; icons are limited to arrows, chevrons and the close mark.
- **Don't** introduce a third background stock.
