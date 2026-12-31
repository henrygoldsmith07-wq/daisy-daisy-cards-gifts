# daisy-daisy-cards-gifts

Independent zero-dependency static site for Henry Goldsmith. Open index.html via any static server. No build or paid services required.

## Functional scope
Forms prepare a visible request or call note. Email links open the visitor's email app; no message is automatically sent. A reference is local, not a server booking. No payments, confirmed bookings, delivery promises or invented prices.

## Before owner launch
Confirm contact details, hours, service/menu content and accessibility needs with the owner. Replace the candidate GitHub Pages canonical/social URLs with the actual deployment URL. Search indexing is blocked by robots.txt pending owner launch approval. Remove that block and submit sitemap.xml only at approved launch. No real merchant checkout is configured.

## Security and privacy
No third-party scripts, fonts, trackers or card handling. Executable JavaScript is self-hosted and CSP permits only self scripts. Form input is escaped or inserted as text. Gift shortlists use localStorage; visit details stay in the current tab.

Prepared 15 November 2026.

## Verification — 15 November 2026
Browser checks: 375px, 390px, 768px and 1440px widths; no horizontal overflow. Form flows exercised without sending an email or calling. All local assets, scripts, JSON-LD, single h1 and external-link protections checked. Not tested: live telephone ownership, owner acceptance, live checkout, Safari/Firefox, Lighthouse, formal WCAG certification or Google Rich Results.

## 15 November 2026: reference-led design and evidence pass
See DESIGN.md for sources, design decisions and attribution. Live Maps and publicly accessible social details were audited; full private/social archives were not accessible. Site changes use confirmed details, original code-native illustrations and keyboard/touch interaction. No client launch or payments enabled.
## Final polish — 15 November 2026
Scroll-reveal section entrances (IntersectionObserver, reduced-motion safe), pointer parallax on the hero visual (fine-pointer only), Daisy shortlist-count pop feedback, and added structured data: contactPoint, hasOfferCatalog (barbers) and FAQPage schema, plus og:locale/og:site_name/twitter parity and sentence-case ribbon copy. All zero-dependency, still no pricing or unverified claims. Verified one h1, strict script policy, no overflow at 375/768/1440/1920, and keyboard/touch flows.

## Vibrancy & real flower photos — 15 November 2026
- Added a real-photo gallery (Fresh flowers & gift styling) using free Unsplash images, self-hosted and optimised under `assets/photos/`. Photos are labelled illustrative styling, not a live inventory.
- Photo sources (Unsplash, free licence): bouquet-2 `photo-1496062031456-07b8f162a322`, tulips `photo-1506197603052-3cc9c3a201bd`, bouquet-1 `photo-1490750967868-88aa4486c946`, single-rose `photo-1518895949257-7621c3c786d7`, gift-bouquet `photo-1519225421980-715cb0215aed`, floral-pink `photo-1466692476868-aef1dfb1e735`.
- Brand vibrancy pass: richer rose/gold/sage palette, gradient headline and section headings, gradient primary buttons, glowing hero halo (blur, pointer-events none), selected-card emphasis, and a responsive 3/2 + 3/4 photo grid. All motion/depth respects `prefers-reduced-motion`; no external requests; strict CSP unchanged; one h1 retained.

## Four additional flower photos - 15 November 2026
- Owner-supplied Unsplash photographs optimised into `assets/photos/`: `blossom-white.jpg` (jei-lee, yRXuXvy4sQ4, 1200x1800), `garden-colour.jpg` (lanfeng, oi9iEi79sqQ, 1100x1512), `blue-stems.jpg` (ryunosuke-kikuno, cFxUZ7UAf-c, 1200x1803), `garden-roses.jpg` (rikonavt, oEWdQsbRVZk, 1100x1956).
- Gallery rebuilt as a masonry column flow so portrait and landscape frames keep their true aspect ratios: 3 columns on desktop, 2 under 980px, 1 under 520px. Every image stays self-hosted, lazy-loaded with explicit width and height, and the copy still labels the photos as illustrative styling rather than stock.
- Strict CSP unchanged, no third-party image hosts, one h1 retained.

## Three more owner-supplied photos - 15 November 2026
- `bee-bloom-1.jpg` (Ankith Choudhary, AbBZKCPzLQQ, 1200x1792), `bee-bloom-2.jpg` (Christos Gavriel, xg2DXbP8qao, 1200x2536), `bee-bloom-3.jpg` (Dmitry Grigoriev, yxXpjF-RrnA, 1600x1068). All three are Unsplash photographs of bees on yellow flowers, captioned truthfully ("Garden visitors", "Bees at work", "Pollinators welcome") — not presented as stock bouquets. Gallery now holds 13 photos.

## 16 November 2026 — hardening and contract checks
- Content-Security-Policy is now self-only for scripts and styles; the unused `data:` image permission and frame permission were removed, and no inline `style` attributes remain in `index.html`.
- `experience.js` is no longer loaded; `app.js` carries the three helpers it used. Dead inline card gradients, inert scroll-reveal/parallax CSS and the matching `data-reveal` markup were removed; sections render statically.
- Accessibility: the three step titles are `h3` under the section `h2`, the drawer focus trap skips the honeypot field, occasion filtering announces a DOM-derived result count, invalid fields point at the error message via `aria-describedby`, and the enquiry form uses its own descriptive validation messages. Without JavaScript, a visible notice offers phone and email contact routes because the shortlist cannot work.
- The photo viewer preserves each image's aspect ratio while changing photographs.
- Persisted shortlist data is now sanitised by a small pure module (`shortlist.js`): rejects malformed or duplicate entries, bounds name lengths and caps quantities at 20. That module also composes the enquiry text, so the email body is directly testable; the refactor was verified byte-for-byte against the previous output.
- Long enquiries show a tip advising the copy-to-clipboard route, because some mail clients truncate long `mailto:` URLs.
- Accessibility contrast audit: all text/background token pairs meet WCAG AA; the small footer note was raised from 3.91:1 to 4.85:1 and a regression test now enforces it.
- Live-browser fixes: the closed drawer's `hidden` attribute was being overridden by `display:flex`, and narrow viewports overflowed because grid children had `min-width:auto`. Both are fixed, with regression tests; contact and inline FAQ links were raised to 44px touch targets. Verified in Chromium at 215, 375, 768 and 1440 CSS pixels: no horizontal overflow, no console errors, every visible control at least 44px tall, and working mobile menu, drawer, enquiry and gallery interactions.
- Completed Twitter card metadata (title and description to match Open Graph) and gave the dynamically built viewer image default dimensions and an empty alt before load.
- Removed 308 dead rules from the four shared stylesheets whose class/id tokens appear nowhere in the markup or loaded scripts (about 25 KB of CSS). Computed styles for 28 representative elements were captured before and after and were byte-identical; `@media print` and reduced-motion blocks were preserved. A first automated attempt that broke the hero was detected, reverted from backup, and replaced with a conservative parser.
- Added a zero-dependency local server: run `node serve.js` and open `http://localhost:8000` (set `PORT` to override).
- Added zero-dependency contract checks in `tests/site.test.js` and a DOM-stub behaviour test for the shortlist-to-enquiry journey in `tests/flow.test.js`. Run both with `node --test tests/site.test.js tests/flow.test.js` (Node 18+; no install or build required).
- Not verified this session in a live browser: rendering, responsive layout and multi-browser behaviour. Owner decision (16 November 2026): the noindex meta, robots.txt block and placeholder canonical/social URLs stay in place until launch, and the unloaded source modules are retained as historical source.

## Specific-website-design pass — 22 December 2026
Design pass on the existing page, no new business facts. First-screen text sizes cut from 7 mobile / 6 desktop to 3 (13, 16, display) by moving small UI text to 13px or 16px, the brand name to 16px and the hero lead to 16px; the enquiry preview block moved to 13px. Corner radii collapsed from nine values to one stated scale (4px surfaces, controls and inputs; 999px pills; the only 50% is the browser-native radio input in the closed shortlist drawer). Shadows removed (0 computed page-wide with the drawer open). Four `.eyebrow` labels removed; the hero's single location line stays. Meta description shortened from 176 to 159 characters. Mobile bar "Call" text set to the hero cream for 6.03:1 contrast. No copy claims, prices, phone, hours, structured data, CSP or JavaScript changed. `node --test tests/*.test.js` passes 24/24. See DESIGN.md for the idea sentence, references, rejected directions, signature move and counts.

## 26 December 2026 — branded 404 page
The 404 page was a 225-byte unstyled dead end: no `<body>`, no CSP, no stylesheet, no shop contact route, and a `./` link that breaks on nested paths. Rebuilt `404.html` to match the site: the same strict self-only CSP, viewport, `noindex, nofollow`, self-hosted fonts and the four site stylesheets plus a small `404.css` layout sheet; the Daisy Daisy header, one `h1`, a "Back to the website" button, the shop phone, the published address and opening hours, and the site footer. No JavaScript, no inline styles, no external assets and no new business facts — every detail is copied from `index.html`. Asset and home links use the candidate GitHub Pages base path `/daisy-daisy-cards-gifts/` so the page stays styled at any 404 depth; update those paths together with the canonical URL if the site moves to a custom domain (a contract test ties the 404 base path to the canonical URL). `tests/site.test.js` adds a 404 contract check (CSP, viewport, noindex, single `h1`, no scripts or inline styles, local assets exist, no external assets, facts match the home page). `node --test tests/*.test.js` passes 25/25. Verified in headless Chrome at 390 and 1440 CSS pixels against a local server that serves the repo under `/daisy-daisy-cards-gifts/` and returns `404.html` with status 404 for unknown paths: all five stylesheets and both fonts load, DM Sans and Fraunces apply, the accent button is `#4d6459` with 999px radius, panels are 4px with no shadow, no horizontal overflow, and no page script errors (the only console entries were the expected 404 response and an ad-block extension's blocked requests).

## 27 December 2026 — live shop status in the hero
The hero status line now uses the page's own published hours instead of static text: `hours.js` exposes a pure `DDShopStatus(now)` (Monday–Friday 09:00–17:00, Saturday 09:00–16:00, Sunday closed, resolved in Europe/London with `Intl.DateTimeFormat`), and `app.js` writes "Open now · closes 17:00" or "Closed · opens tomorrow at 09:00" into `#status-text` and toggles `is-open` on the status pill. With JavaScript off the line still reads "See opening hours below". `tests/site.test.js` checks fixed-date cases in GMT and BST and the script order (`shortlist.js`, `hours.js`, `app.js`); `node --test tests/*.test.js` passes 27/27.


## 29 December 2026 — design bar pass
Design bar pass (Henry, 29 Dec): one strong anchor per screen, one accent colour, real materials and soft shadows, big numerals, one idea per screen, plus the unslop, taste and dark-mode rules. New `design.css` (loaded last in `index.html`, and linked from `404.html`) adds: a two-step soft shadow scale (`--shadow-1`, `--shadow-2`) on cards, panels, FAQ rows and gallery photos, with a lift on hover; big numerals for the three steps (46 px Fraunces in the accent colour, 22 px Fraunces headings); the hero status as a pill with a green dot when open and a rose dot when closed; a `prefers-color-scheme: dark` theme following the dark-mode rules (tinted black, lighter surfaces, softened accent, ~90% white text, thin light top edge on cards, dimmed bright photos); and the shaded `#how` / `#questions` background warmed to #f3ede3 (was the cool #edf2f6 left from an earlier palette). `node --test tests/*.test.js` passes 28/28 (new design-layer contract test). Phone-size before/after screenshots (390 × 844, light and dark): `D:\openbot-scratch\OPEN-93\before-fold.png`, `after-fold.png`, `after-dark-fold.png`, `el-how-light.png`.


## 29 December 2026 — today's row in the opening hours table
`DDShopStatus` now also returns the Europe/London day index; `app.js` marks today's row in `#hours-table` with `aria-current="date"` and `design.css` colours it in the accent colour. `node --test tests/*.test.js` passes 28/28.

## 30 December 2026 - browser-compat clean-up (Round 5)
- direction.js drops the MediaQueryList.addListener fallback left over from Safari 14 and earlier (2020): the 801px breakpoint listener now registers with addEventListener only, so widening past the mobile breakpoint still closes the open menu through one code path. A contract check in tests/site.test.js asserts the branch stays gone.
- Re-audited every loaded script, stylesheet and the markup for other retired-browser branches: none remain. experience.js, visit-collection.js/.css and direction.css are still unloaded and stay in the repository as historical source per the owner 16 November decision.
- No visible change. node --test tests/*.test.js passes 29/29.

## 30 December 2026 - the 404 page stops printing a year (Round 6)
- The home page footer prints #year, which app.js sets from the visitor clock, so it rolls over on its own. The 404 page had a typed 2026 and loads no scripts, so it would have gone stale on 1 January: the year is dropped there.
- A contract check in the 404 test now fails if a four-digit year is hard-coded back into that page. node --test tests/*.test.js passes 29/29.
