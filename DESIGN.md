---
name: Karen Pelletier
description: A warm editorial research record shaped by one continuous current.
colors:
  paper: "#faf6f2"
  beige: "#f2e5d8"
  blush: "#f2dfd3"
  apricot: "#e4b48f"
  olive: "#747044"
  olive-dark: "#4f4a2f"
  ink: "#55443b"
  light: "#fff9f3"
  hairline: "color-mix(in srgb, #55443b 30%, transparent)"
typography:
  display:
    fontFamily: "\"ivymode\", \"Iowan Old Style\", \"Palatino Linotype\", Palatino, serif"
    fontSize: "clamp(5.3rem, 10.5vw, 10.4rem)"
    fontWeight: 300
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "\"ivymode\", \"Iowan Old Style\", \"Palatino Linotype\", Palatino, serif"
    fontSize: "clamp(3.3rem, 6.6vw, 7rem)"
    fontWeight: 300
    lineHeight: 0.93
    letterSpacing: "-0.035em"
  title:
    fontFamily: "\"ivymode\", \"Iowan Old Style\", \"Palatino Linotype\", Palatino, serif"
    fontSize: "clamp(1.55rem, 2.7vw, 2.65rem)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "normal"
  body:
    fontFamily: "\"ivymode\", \"Iowan Old Style\", \"Palatino Linotype\", Palatino, serif"
    fontSize: "clamp(1.16rem, 1.65vw, 1.52rem)"
    fontWeight: 300
    lineHeight: 1.38
    letterSpacing: "normal"
  label:
    fontFamily: "\"proxima-nova\", \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 100
    lineHeight: 1.5
    letterSpacing: "0.07em"
rounded:
  flat: "0px"
  portrait-organic: "49% 51% 46% 54% / 56% 45% 55% 44%"
spacing:
  page-gutter: "clamp(24px, 6vw, 92px)"
  page-gutter-mobile: "18px"
  section-block: "clamp(90px, 13vh, 150px)"
  section-inline: "clamp(30px, 7vw, 110px)"
components:
  navigation:
    backgroundColor: "color-mix(in srgb, #faf6f2 91%, transparent)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.flat}"
    padding: "0 clamp(22px, 4vw, 68px)"
    height: "68px"
  opening-hero:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.flat}"
    padding: "clamp(62px, 9vh, 108px) clamp(24px, 6vw, 92px) 0"
  thin-action:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.flat}"
    padding: "0 0 8px"
  sticky-index:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.flat}"
    padding: "70px clamp(24px, 4vw, 60px)"
  featured-publication:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.flat}"
    padding: "32px 0"
  archive-record:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.flat}"
    padding: "32px 0 42px"
  contact-chapter:
    backgroundColor: "{colors.olive-dark}"
    textColor: "{colors.light}"
    typography: "{typography.headline}"
    rounded: "{rounded.flat}"
    padding: "clamp(90px, 13vh, 150px) clamp(30px, 7vw, 110px)"
  footer:
    backgroundColor: "{colors.olive-dark}"
    textColor: "{colors.light}"
    typography: "{typography.label}"
    rounded: "{rounded.flat}"
    padding: "28px clamp(30px, 7vw, 110px) 32px"
---

# Design System: Karen Pelletier

## Overview

**Creative North Star: "Opening Current"**

Opening Current presents the profile as a guided research record: warm, editorial, scholarly, quiet, and precise. Large Ivymode statements establish the argument, while restrained Proxima Nova utility text supplies the evidence, labels, navigation, and actions.

The visual philosophy is an unfolding sequence of flat tonal chapters joined by one continuous current. It deliberately rejects a generic card-based CV portfolio; hierarchy comes from scale, pacing, color fields, hairline rules, and verified scholarly records rather than decoration.

**Key Characteristics:**

- Flat tonal chapters on warm paper.
- Editorial display type paired with exceptionally light utility text.
- Hairline rules and thin actions instead of containers or raised controls.
- One organic wave and one portrait crop soften an otherwise square system.
- Restrained motion strengthens hierarchy and orientation.

## Colors

The palette moves through warm paper, quiet botanical contrast, and muted human tones without becoming lifestyle-oriented.

### Primary

- **Research Olive:** The principal evidence field, selection color, and active accent; use light text on full olive chapters.
- **Archive Olive Dark:** The decisive closing tone for footers and high-contrast focus contexts.

### Secondary

- **Measured Apricot:** A warm chapter field reserved for teaching and thesis material.

### Tertiary

- **Editorial Blush:** The publication-selection field, warm but subordinate to the research chapter.
- **Quiet Beige:** The about and archive field, and the fill beneath the opening current.

### Neutral

- **Warm Paper:** The default page and navigation surface.
- **Warm Ink:** Primary text, rules, and line work on light fields.
- **Soft Light:** Text and rules on olive fields; it is warmer than pure white.
- **Hairline:** A translucent ink mixture for structural rules, never a heavy frame.

### Named Rules

**The Chapter Color Rule.** Use each tonal field as a full editorial chapter, not as a small badge, chip, or decorative card fill.

**The Warm Contrast Rule.** Pair olive fields with Soft Light and pale fields with Warm Ink; do not introduce pure black or cold white.

## Typography

**Display Font:** Ivymode (with Iowan Old Style, Palatino Linotype, Palatino, and serif fallbacks)
**Body Font:** Ivymode (with the same editorial fallbacks)
**Label Font:** Proxima Nova (with Helvetica Neue, Arial, and sans-serif fallbacks)

**Character:** Ivymode brings authored, high-contrast editorial authority at its single loaded display weight (300). Proxima Nova is deliberately quieter: the single verified Thin face (100) carries navigation, metadata, labels, and actions; font synthesis stays disabled so unverified weights are never fabricated.

Adobe font-license and kit verification is a pre-deployment operational requirement, not a design token.

### Hierarchy

- **Display** (300, fluid hero scale, 0.88 line-height): The two-line public name and only the largest opening statements.
- **Headline** (300, fluid chapter scale, 0.93 line-height): Research questions, section titles, archive groups, and the contact invitation.
- **Title** (300, fluid record scale, 1.08 line-height): Publication and course titles with compact editorial leading.
- **Body** (300, fluid prose scale, 1.38 line-height): Biographical and research prose, usually in short columns.
- **Label** (100, compact utility scale, 0.07em tracking, uppercase): Navigation, metadata, counters, captions, and text actions.

### Named Rules

**The Two-Weight Rule.** Use Ivymode only at its verified 300 face and Proxima Nova only at its verified Thin 100 face; do not synthesize intermediate or bold utility weights.

**The Evidence Voice Rule.** Let Ivymode state the argument and Proxima Nova index the evidence.

## Layout

The desktop profile is a continuous two-column record capped at 1600px: a sticky research index occupies `minmax(220px, 24vw)` and the chapter stream takes the remaining width. The opening copy is capped at 1400px; archive groups and record lists narrow to 1320px and 1240px respectively so metadata remains scannable.

Page gutters are fluid on desktop and become the fixed mobile gutter at the compact breakpoint. Chapter spacing is deliberately generous and often viewport-aware; repeated grids split editorial prose or align date, record, and action without wrapping the content in cards.

At 1000px, the sticky index narrows to 190px and multi-column records collapse to two columns. At 720px, the index disappears, the navigation becomes a menu, all editorial grids stack, and chapter padding uses the mobile gutter. Full-height emphasis remains only where it carries the opening, about, or research narrative.

**The Continuous Record Rule.** Preserve one readable stream with section borders and sticky orientation; do not fragment the page into independent dashboard tiles.

## Elevation & Depth

The system is flat. It uses no shadows. Depth comes from adjacent tonal chapters, a translucent blurred navigation surface, sticky positioning, and one-pixel rules; nothing should appear to float above the research record.

### Named Rules

**The Flat Chapter Rule.** Never add drop shadows to sections, publication records, actions, or navigation; use tone and hairline separation instead.

## Shapes

Most geometry is square and edge-to-edge, with zero-radius actions, rules, chapters, and record rows. Organic form is concentrated in the continuous wave and the portrait's asymmetric crop; the rounded scrollbar thumb is browser chrome, not a reusable component shape.

**The Singular Organic Rule.** Curves belong to the current and portrait silhouette; keep functional components flat and rectilinear.

## Components

Components feel restrained and evidence-led: each one clarifies position, sequence, provenance, or the next verified action.

### Sticky Navigation

The 68px navigation is a quiet orientation layer: translucent Warm Paper, a 12px backdrop blur, one Hairline below, uppercase Thin labels, and an underline that grows in 280ms with the expressive easing curve. The current language keeps a fine Warm Ink underline while the alternate language reveals the same line on hover or focus. The signature is concealed over the opening and returns after the current; at 940px the links become a full-width paper menu below the bar, where the active entry uses an Olive label and a darker version of its existing separator instead of a second underline.

### Opening Hero + Continuous Wave

The portrait-free opening fills the first viewport with a left-aligned two-line name, a small olive research role, and one thin downward action. A beige wave closes the frame while its olive contour traces once; modest scroll-linked vertical drift stops at 28px and is removed under reduced motion.

### Thin Text Actions

Actions are links, not filled buttons: uppercase Thin labels, a one-pixel underline, generous icon gap, and a fine inline arrow. Hover moves only the arrow; keyboard focus uses a 2px context-aware outline with a 5px offset—Olive Dark on pale fields and Soft Light on dark fields.

### Sticky Research Index

The desktop index is a full-height Warm Paper rail separated by one Hairline. Ivymode numerals and Proxima Nova labels establish sequence without badges; the entire index disappears below 720px.

### Publication Record and List

Records are evidence-led rows bounded by one-pixel rules. Date, metadata, title, source, and verified action occupy a grid; missing links remain explicit text and never become invented actions. Featured and archive records stack cleanly on mobile without acquiring card backgrounds, radii, or shadows.

### Contact Chapter

The fifth chapter absorbs the former footer invitation into a generous Olive Dark correspondence scene. Its oversized Ivymode statement leads to a short invitation, the approved email as the primary action, then LinkedIn and the English CV as secondary continuations. The email stays on one line on desktop and breaks deliberately after the at-sign on mobile. It reuses the established reveal system and adds only a fine hover and focus underline.

### Footer

The minimal Olive Dark footer is separated from the Contact chapter by a Soft Light hairline. It contains only the copyright and a return-to-top action; contact channels never repeat here.

### Motion and Accessibility

Link underlines use 280ms; content reveal combines 620ms opacity with 760ms vertical movement; line reveals use an 840ms clip. The expressive easing is `cubic-bezier(0.22, 1, 0.36, 1)`. Focus within immediately exposes clipped interactive groups, and reduced-motion removes scroll drift, tracing, clipping, transforms, and meaningful transition duration.

**The Restrained Motion Rule.** Animate orientation and reading order only; motion must never compete with publication evidence.

## Do's and Don'ts

### Do:

- **Do** build hierarchy with full-width tonal chapters, large editorial type, and one-pixel rules.
- **Do** keep scholarly metadata compact, uppercase, and visibly attached to its record.
- **Do** preserve the sticky index on wide screens and the linear reading order on mobile.
- **Do** provide visible keyboard focus and reduced-motion behavior for every interactive or revealed element.

### Don't:

- **Don't** turn publications, teaching entries, or research themes into cards, chips, or floating panels.
- **Don't** add shadows, generic rounded controls, gradients, stock imagery, or extra decorative illustrations.
- **Don't** use unverified font faces or synthesize Proxima Nova weights beyond the Thin 100 face.
- **Don't** animate evidence for spectacle or leave interactive content clipped when it receives focus.
