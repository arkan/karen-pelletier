# Choisir le langage visuel éditorial

Type: prototype
Status: resolved

## Question

Quel concept visuel traduit le mieux l'équilibre retenu entre autorité académique et chaleur personnelle ? Comparer quelques explorations concrètes appliquées au premier écran et à une publication, puis choisir une direction unique pour la typographie, la couleur, la densité, le portrait et les motifs graphiques.

## Comments

- The product context is captured in `PRODUCT.md` before visual exploration.
- The throwaway prototype lives at `src/pages/prototype/visual-language.astro` and runs with `npm run dev` at `/prototype/visual-language?variant=A`.
- Variant A, “Transparent Seminar”, uses translucent research-topic sheets, condensed typographic authority, a compact colour portrait, and a horizontal evidence record.
- Variant B, “Research Atlas”, uses a dark plum field, a connected research map, a narrative headline, a monochrome portrait, and publication evidence as the next waypoint.
- Variant C, “Signed Plate”, uses a registered near-white sheet, one grotesque voice, a large monochrome portrait plate, strict hairlines, and publication metadata as editorial furniture.
- Variant D, “Topographic Current”, deliberately carries forward the existing warm palette, serif-led voice, full-screen scale, and wave motif. Layered contour lines connect the research themes to a publication record, while an oval colour portrait keeps the composition personal.
- Variant E, “Research Horizon”, stays closest to the current site's monumental simplicity. A centred name, broad warm wave fields, short research statements, and a publication embedded in the lower horizon create a quiet, spacious academic landing page.
- The second exploration round was constrained to concepts that retain the site's established character: a large page, warm colours, generous whitespace, and waves with an editorial role.
- Variant F, “Currents in Depth”, extends D into a long editorial narrative. A layered topographic current links five scroll chapters: opening profile, research themes, current research, publications, and teaching.
- Variant G, “Horizon Chapters”, extends E through four full-screen horizons. Each section uses a broad wave as a transition to the next chapter, preserving a calm, monumental rhythm while adding the content depth of the original site.
- Variant H, “Tidal Index”, combines D and E with the original site's long-form architecture. After the wave-led opening, a sticky academic index accompanies the about, research, publication, teaching, and contact sections.
- F–H were verified at 1440 × 900 and 390 × 844. All three scroll without horizontal overflow, preserve sticky navigation, respect reduced-motion preferences, and compile successfully in the Astro production build. The production version of the prototype route remains redirected to the homepage.
- Karen selected H as the structural base, then used a `$grill-me` session to define a distinct variant I, “Opening Current”. H remains unchanged.
- Variant I keeps H's long editorial body, desktop sticky index, mobile section numbering, publication treatment, teaching sequence, and restrained serif/sans typography.
- The I opening returns to the original site's first-screen composition: no portrait, no research-theme index, a left-aligned full-viewport introduction, and the original single wave silhouette.
- The display name remains on two lines with H's serif character, but uses a more open line height so the lines never overlap. The olive academic title sits above it and a thin “Explore the research ↓” action replaces the original filled button.
- The original beige wave gains H's fine olive contour. Its contour draws once on load and the wave shifts by at most 28 px during the first scroll; reduced-motion mode disables both effects.
- The wave flows directly into the beige About section. The remaining colour progression is olive research, powder-pink publications, apricot teaching, and a dark brown-olive contact footer.
- Navigation is centred and unbranded on the opening. The small Karen Pelletier signature appears once the hero leaves the viewport. A compact keyboard-accessible mobile menu preserves access to section links when the desktop index is hidden.
- Variant I was verified at 1440 × 900 and 390 × 844, including overflow, mobile menu, Escape dismissal, scroll-dependent signature, wave offset, reduced-motion behaviour, and the Astro production build.

## Answer

The chosen visual language is variant I, “Opening Current”. It combines the original site's warm, wave-led first screen with H's more rigorous long-form academic architecture. The result uses a large left-aligned two-line serif name, an olive research title, no portrait in the opening, a discreet editorial scroll action, and a beige wave with a fine olive contour. The name's line height must remain open enough to avoid overlap on every breakpoint.

After the opening, the wave becomes the beige About field and the page continues through H's indexed sequence: About, olive Research, powder-pink Publications, apricot Teaching, and a dark contact footer. The index is sticky on desktop and replaced by numbered section headings plus a compact menu on mobile. Motion is limited to one-time content reveals, a short contour trace, and a maximum 28 px wave shift, all disabled by reduced-motion preferences.

The prototype is local-only at `/prototype/visual-language?variant=I`; its production build route redirects to the homepage. The precise licensed font files and hosting method remain a later implementation decision, but the approved typographic character is H's high-contrast editorial serif paired with its restrained sans-serif utility voice.
