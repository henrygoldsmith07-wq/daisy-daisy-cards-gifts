# Design and public-source audit — 15 November 2026

Henry supplied blue floral shopfront and card-rack references.

## Applied guidance
Unslop by Damir Sokolovsky (@heydamir), CC BY 4.0: https://github.com/heydamir/unslop
Anthropic frontend-design: https://github.com/anthropics/skills/tree/main/skills/frontend-design
UI/UX Pro Max was explicitly excluded by Henry.

Inspiration: https://www.inspora.design/posts/3d-website-with-claude-code ; https://www.inspora.design/posts/portfolio-website ; https://studio.motionsites.ai/explore/vasari-vhs-hero
No template code, source photographs or commercial assets copied. Illustrations are original SVG/CSS, not inventory or premises photographs.

## Evidence
Contact details, expanded hours and coordinates were checked directly on Google Maps on 15 November 2026. Facebook About confirms email; Instagram activity verified on 2 Nov 2026.

Full source URLs, dates, queries, conflicting claims and access limits are preserved in shared prospect records. Social timelines are partially login-gated; no claim of complete private/archive access. No prices, current inventory, dietary guarantees or review quotes added.

## Implementation
4px spacing rhythm, quieter navigation, sentence-case labels, one primary hero action, subject-specific composition, native form controls, touch/keyboard controls and reduced-motion support. Original booking/enquiry flows retained. Zero third-party runtime, tracking or paid dependencies.

## Verified outcomes — 15 November 2026
Browser widths: 375, 390, 768, 1440 and 1920px; no horizontal overflow. Mobile menu opens and closes on Escape. Primary hero and menu targets are at least 44px tall on 375px. CSS and JS return 200 locally; one h1, labelled fields, strict script policy and safe external links verified. Tested card-rack keyboard selection, shortlist add/remove, stale-result clearing and prefilled email preparation. No email or phone call initiated.

Not verified: Safari/Firefox, Lighthouse score, formal WCAG certification, complete social archives, real phone answer, owner acceptance or actual payments. GitHub Pages remains disabled; candidate canonical URLs need final launch configuration.

## Experience refinement — 15 November 2026
Kept the approved identity and verified business facts. Added locally hosted DM Sans/Fraunces Latin WOFF2 fonts with SIL OFL licenses from the official Google Fonts repository, richer original material illustrations, more intentional typography, and clearer interactions. No Google font/CDN requests occur at runtime. The web app still uses vanilla HTML/CSS/JavaScript with no runtime packages. Fonts total about 130 KB per site. No source photographs or generated paid imagery used.
## Final polish — 15 November 2026
Scroll-reveal section entrances (IntersectionObserver, reduced-motion safe), pointer parallax on the hero visual (fine-pointer only), Daisy shortlist-count pop feedback, and added structured data: contactPoint, hasOfferCatalog (barbers) and FAQPage schema, plus og:locale/og:site_name/twitter parity and sentence-case ribbon copy. All zero-dependency, still no pricing or unverified claims. Verified one h1, strict script policy, no overflow at 375/768/1440/1920, and keyboard/touch flows.

## Photo gallery expansion - 15 November 2026
Ten photographs now carry the gallery, four of them added on the owner's instruction: white blossom on pale blue, pink garden roses, blue chrysanthemum stems in glass, and a coral-and-cream coneflower border. The mix of tall and wide frames ruled out the old fixed 3:2 / 3:4 cropping, which cut the tops and bottoms off portraits.

Decision: the gallery became a CSS multi-column masonry flow (3 / 2 / 1 columns) with `break-inside: avoid` on each figure. That keeps every photograph at its native aspect ratio, needs no JavaScript or layout measuring, and reflows cleanly for print at two columns. Hover lift was dropped inside the column flow because transforms during column balancing look unstable.

Attribution: all thirteen images are Unsplash photographs under the Unsplash licence, self-hosted as JPEGs. They are styled as illustration of flower work, not as a live stock list, and the caption under the gallery says so. Three of the thirteen (added the same day on the owner's instruction) are macro shots of bees on yellow flowers; they are captioned truthfully as garden visitors rather than as stock bunches.

## 16 November 2026 — Vasari × Jiro visit collection
Applied Henry’s two supplied prompts as a scoped, additive vanilla HTML/CSS/JS section after existing content. Physical perspective covers, chapter controls, masked dialog reveal and sticky illustrated/photo column beside four numbered cards. Existing forms and content retained. Original licensed local fonts retained; no fictional film assets, PestGuard copy, invented claims, external font calls or React dependencies. Native dialog manages focus and Escape; normal anchor destinations work without JS; reduced motion disables animation. Responsive flow replaces the fixed scaled artboard to preserve readable type and zoom.
Unslop by Damir Sokolovsky (https://heydamir.design/unslop), CC BY 4.0, guided restraint and material hierarchy.
Reference: https://jiro.build/ and user-provided pasted-text.txt / pasted-text-2.txt.

## 16 November 2026 — Vasari × Jiro visit collection
Applied Henry’s two supplied prompts as a scoped, additive vanilla HTML/CSS/JS section after existing content. Physical perspective covers, chapter controls, masked dialog reveal and sticky illustrated/photo column beside four numbered cards. Existing forms and content retained. Original licensed local fonts retained; no fictional film assets, PestGuard copy, invented claims, external font calls or React dependencies. Native dialog manages focus and Escape; normal anchor destinations work without JS; reduced motion disables animation. Responsive flow replaces the fixed scaled artboard to preserve readable type and zoom.
Unslop by Damir Sokolovsky (https://heydamir.design/unslop), CC BY 4.0, guided restraint and material hierarchy.
Reference: https://jiro.build/ and user-provided pasted-text.txt / pasted-text-2.txt.

Verified 16 November: structural validation, single h1, unique IDs, resolved anchors and assets, JavaScript/JSON-LD parsing. Browser tests: desktop 1920px and mobile 375px; chapter selection, arrow keys, native dialog open, Escape with focus restoration, action destinations, no document or dialog overflow; reduced-motion transition duration zero. Daisy truncated markup discovered and restored from ee23393, preserving all 13 photographs. No production payments, owner confirmation or formal accessibility audit performed.

## 16 November 2026 — integrated whole-page refinement
Henry requested improvement of all four active sites and supplied three coffee photographs. Moved the reference collection immediately after each hero, added Explore navigation, reconciled colour/type hierarchy and reduced competing gradients and glow. Daisy: distinct photographic covers, compact gallery with optional full browsing. Honeybee: supplied coffee hero/editorial photography, illustrated-image caveats and a warm cream/green palette. Graham: shop-inspired pale blue/black/gold; Best Cut: acid-yellow/forest-green with bold sans headline. Shared gallery viewer includes native dialog, arrows, Escape and focus restoration. Existing forms, source-backed contacts and noindex status preserved. No change to Imperial or public hosting.

### Henry’s correction: premium, remove tacky designs
Supersedes the decorative direction above. Removed active 3D shelf/visit collection, hero rack, clip-art hero scenes, neon palette, gradient text, glows and decorative reveal/parallax/pop effects. Chose editorial photography for Daisy/Honeybee and restrained typographic shop identity panels for the barbers; kept shortlist, filters, request forms and direct contact routes. Source modules for the earlier shelf remain in the repository but are no longer loaded.

Final checks: 16 November 2026. No horizontal overflow at 375, 768 and 1440px. Mobile menu opens and closes on Escape. Gallery expands to 13 images; native image dialog supports arrows and Escape with focus restoration. Daisy prepares a complete unsent enquiry email. Honeybee rejects Tuesday, accepts Wednesday and prepares an unsent email. Both barber service selections populate the note and prepare a complete unsent call summary. Local image dimensions reconciled to original JPEG headers to reserve layout space. Hero fonts report loaded; decorative shelves/racks/parallax absent. No formal Lighthouse/WCAG or Safari/Firefox audit. Supplied coffee photos kept as originals after Windows blocked the preparation PS1; total photos are approximately 9.4 MB, with only the 0.54 MB hero fetched eagerly.

## Premium refinement — 16 November 2026
Preserved approved identity and section order, following Unslop by Damir Sokolovsky (CC BY 4.0). Improved service-row hierarchy, selected-service feedback, form grouping, mobile spacing, safe-area clearance, FAQ targets, focus visibility and outside-click navigation dismissal. Daisy enquiry wording describes the actual unsent handoff. Local JPEG responsive derivatives preserve original assets, native lazy loading remains enabled, and gallery enlargement uses the larger derivative. No new business claims or paid services. See QA-2026-11-16.md for actual checks.

## Background-led direction — 16 November 2026
Henry requested photographs as backgrounds. Daisy and Honeybee now use the existing responsive images as full-bleed hero backdrops, with dark readability scrims and an honest illustrative-photo caption. The image remains a native responsive img behind the content rather than a CSS download so source selection and priority are preserved. Barbers have no saved shop photography: their former boxed wordmarks now form oversized decorative backgrounds across the hero, retaining their identities without implying stock photos are their premises. No new photography, factual claims, dependencies or motion.

## Specific-website-design pass — 22 December 2026

**Idea sentence.** This page feels like standing at the card rack in Daisy Daisy because the first screen is a real rose photograph with the shop's promise over it, and the thing a visitor builds is a shortlist of occasions that writes itself into an email to the shop.

**Real material used.** Shop name; 17 Station Road, Llanishen, Cardiff CF14 5LS; 029 2075 6793; rebekahellaltd@gmail.com; hours Mon–Fri 9am–5pm, Sat 9am–4pm, Sun closed; independent card and gift shop; cards, wrap and gifts for every occasion; the thirteen self-hosted Unsplash flower photographs (labelled illustrative, not stock or premises); the existing shortlist, occasion filter, gallery viewer and request form. No prices, reviews, staff or claims were added.

**References (idea copied, not layout or assets).**
1. A florist's rose close-up: one real rose photograph filling the first screen, the shop's promise set over the quiet side of the frame. Reasons: (a) the supplied rose photograph is the strongest real asset and carries the mood without a stock scene; (b) one flower at true scale reads as a card shop with taste, not a template; (c) the dark scrim keeps cream text legible without a boxed hero card.
2. A greetings-card back page: a short list of occasions the visitor is thinking about, built as they browse. Reasons: (a) people buy cards by occasion, not by SKU; (b) the shortlist is the shop's real mechanic and needs no prices; (c) the filter chips let the same rack answer "birthday" or "wedding" in one tap.
3. A shop counter note: the shortlist becomes a written enquiry the visitor sends from their own email app. Reasons: (a) the site prepares an email, it does not take orders; (b) the reference and the "nothing has been sent yet" line make the handoff honest; (c) the shop confirms design, stock and price when it replies.

**Builder's defaults, and what replaced each.**
- Seven first-screen text sizes mobile (11.5, 12, 13, 14, 16, 22, 48) / six desktop (12, 13, 14, 18, 28, 93.6) → three: 13 small, 16 body, one display size for the h1 (48 mobile / 93.6 desktop).
- Small UI text at 11.5–14px (brand sub, nav, buttons, chips, status, caption, strip, mobile bar) → 13px or 16px; brand name 22px → 16px; hero lead 18px → 16px; the enquiry preview block 14px → 13px.
- Nine corner radii on the first screen (2, 3, 4, 8, 10, 12, 16px, 999px, 50%) → one stated scale: 4px for surfaces, controls and inputs, 999px for pills and round markers, 0 for the status line. The only 50% left is the browser-native radio input inside the closed shortlist drawer.
- One computed shadow on the first screen, from declarations on `.btn-primary`, `.item:hover`, `.drawer` and `.card-rail::after` → none; 0 computed shadows and 0 gradients page-wide with the drawer open.
- Four `<p class="eyebrow">` labels ("In the shop", "How reserving works", "Find us", "Before you set off") → removed; section headings carry the structure, and the hero's single location line stays.
- 176-character meta description → 159 characters naming the shop, address, offer and phone.

**Three directions.**
1. Rose photograph with the shortlist-to-email mechanic (picked, kept from the background-led build and tightened): full-bleed rose photograph, cream promise over the quiet side, two pill actions, 13/16/display type, 4px surfaces, no shadows.
2. Card-rack grid as the hero: the first screen as a dense wall of card fronts — rejected: the photographs are illustrative flowers, not the shop's stock, and a grid of invented cards would imply inventory the shop has not supplied.
3. Receipt-style enquiry builder: a till-receipt hero that fills in as you pick occasions — rejected: it turns a warm card shop into a checkout and hides the rose photograph, which is the strongest real asset.

**Signature move.** The shortlist that writes itself into an email: add occasions from the rack, the drawer counts them, and "Prepare my enquiry" builds the full message with a reference, a mailto link and a copy button — nothing is sent until the visitor opens their own email app. Rejected candidates: (a) a live stock or price badge on each card — cut: no real stock or price data exists; (b) a hero carousel of the thirteen photographs — cut: one strong rose beats a carousel and the images are illustrative.

**Swap, squint and blind.**
- Swap: another card shop's name and address on the hero and footer breaks it (wrong address, wrong phone, wrong hours); the rose photograph, the occasion chips and the shortlist enquiry are this shop's real material.
- Squint: at 110px the rose photograph, the two-line serif headline, the cream pill button and the mobile bar survive; blurred, the cream pill and the headline block remain.
- Blind: not run for this page in this pass; self-review only.

**Finish-rule counts (first screen, measured in Chrome at 390×844 and 1440×900).**

| Rule | Before | After |
| --- | --- | --- |
| Text sizes | 7 mobile (11.5, 12, 13, 14, 16, 22, 48) / 6 desktop (12, 13, 14, 18, 28, 93.6) | 3 mobile (13, 16, 48) / 3 desktop (13, 16, 93.6) |
| Fonts | 2 (Fraunces, DM Sans) | 2 (Fraunces, DM Sans) |
| Text colours | 5 mobile / 4 desktop | 4 (ink, ink-soft, cream, dark button text) |
| Radii | 9 values (2, 3, 4, 8, 10, 12, 16px, 999px, 50%) | stated scale: 4px surfaces/controls/inputs, 999px pills; 50% only on the two native radio inputs in the closed drawer |
| Shadows | 1 computed on first screen; declarations on 4 selectors | 0 computed page-wide |
| Gradients | 0 | 0 |
| Eyebrow labels | 4 `.eyebrow` | 0 |
| Meta description | 176 characters | 159 characters |

**Checks actually done (22 December 2026).**
- `node --test tests/*.test.js`: 24/24 pass.
- Chrome headless via CDP at 390×844 and 1440×900: screenshots looked at; no sideways scroll (390 / 1440); first screen 3 text sizes, 2 fonts, 4 text colours, 0 shadows, 0 gradients. Whole-page audit with the drawer open: radii only 4px, 999px and the native radio 50%; 0 shadows; 0 gradients; 2 font families.
- States: mobile menu opens (`aria-expanded="true"`, nav flex, no overflow); "Birthday" chip shows 3 of 8 items and announces "Showing 3 occasions for Birthday."; add to shortlist sets count 1 and the drawer lists "Birthday cards"; empty submit shows "Enter the name the shop should use." with `aria-invalid` and focus on the name field; valid submit builds "Your enquiry is ready" with the mailto link and full enquiry text (13/16/24 sizes, no overflow); remove empties the shortlist; Escape closes the drawer and clears `inert`; gallery viewer opens as a native dialog and Escape closes it; no-JS first screen shows the h1 and primary button; reduced motion leaves 0 moving elements; 404 renders "Page not found" with noindex; first Tab shows the skip-link outline (solid 3px, offset 4px).
- Mobile bar "Call" text set to the hero cream (`#fff9ee`) on the rose pill: 6.03:1 contrast, and the first screen drops to 4 text colours.

**Unchecked / not done.** Cold review by a fresh reviewer; Safari/Firefox; formal WCAG audit; Lighthouse/performance measurement; real phone answer, owner approval or launch; GitHub Pages remains disabled and canonical URLs still point at the non-live Pages URL.

**Files changed.** index.html, polish.css, DESIGN.md, README.md.


## 29 December 2026 — design bar pass

New `design.css`, loaded last: soft shadow scale on cards, panels and photos; big Fraunces step numerals; hero status pill; dark theme via `prefers-color-scheme` (tinted black `#121814`, lighter surfaces `#1b2420`, softened accent `#8fb8a3`, ~90% white text, thin light top edge, dimmed photos); warm `#f3ede3` tint on the shaded sections. All facts unchanged; no new business content.
