# Design: UI, UX and styling

How a page is designed, from 2 December 2026:

1. **Structure comes from the wireframe for its page type.** The wireframes are in the Lighthouse, 02.Content Library / 02. Website Content / Website Wireframes. The page structure document (`ATH_WebsiteContent_PageStructure_v0_1.md`) is the authority on sections and fields. Where a wireframe differs, the page structure wins.
2. **The build target is the finished page in Web Pages.** The folder 02.Content Library / 02. Website Content / Web Pages holds the approved copy for each page (`.md`) and a preview (`.html`) where the copy has been placed on the wireframe. A page is built to match its preview, section by section, with the copy as written. See [PAGE-BUILD.md](./PAGE-BUILD.md) for the method.
3. **Branding is the shared brand.** Lato, the colour tokens, buttons, status tags and the accessibility rules below apply to every page. The wireframes and previews already use the same tokens.
4. **Option 9 is a review reference, not the structure.** Design Option 9 covers Home and the AOP page only. The owner chose it as the direction for polish, and Francois likes its ideas. After the pages are built to the wireframes, each page is reviewed against Option 9 for animation, colour, styling and interaction worth applying. The review is a written proposal with screenshots for each page, and nothing is applied until the owner approves it. Product pages must not all copy the AOP page.

The Option 9 source files are in 02.Content Library / 02. Website Content / Website Design Options:

- `ATH_WebsiteDesign_T063_Option9_Home_v0_2.html`
- `ATH_WebsiteDesign_T063_Option9_AOP_v0_2.html`
- `ATH_WebsiteDesign_T063_Option9_Critique_v0_1.md`

The team chose Option 9 on 2 December 2026, and Francois still records the choice in the tracker under T064. The style rules come from the Athenium Web Style Sheet (`ATH_WebStyleSheet_T062_v0_2.md`), which follows the Athenium Design System. Where this document and the Option 9 files differ, raise the difference with the owner.

Copy in the Option 9 files is sample copy. The approved copy is in the Web Pages folder and sits in the page code. Only Insights articles come from Sanity.

## Implementation status

An Option 9 build of Home and AOP exists on `main`, and the Home page was reloaded with the approved Home copy on 2 December 2026 (commit `a296ef4`). The owner then changed the method. Home and AOP are rebuilt from their wireframe and Web Pages preview under the page issues, and the Option 9 build stays in git history as the reference for the review pass. The pre copy Option 9 Home is at commit `07f9071`, and the Option 9 AOP page is at commit `b79d698`. Three differences from the source Option 9 files were deliberate and are worth keeping in the review:

1. The design review banner is removed, so the header sits at the top and the hero top padding is 24 pixels smaller.
2. The Before and After script swaps only the `before` and `after` classes. The source replaced the whole class list, which removed the reveal class and hid the panel.
3. The logo is `web/public/brand/white-horizontal-cropped.svg`, the project logo with the Option 9 crop. Only the viewBox differs.

## Design intent

A dark, photographic, confident opening, then light bands that carry the argument. The page explains one idea: a clean core is the route to Business AI. Real photography sits under a dark wash, headlines are short, and scale does the work. Gold is the only accent.

## Colour

| Token | Hex | Use |
|---|---|---|
| `--color-gold` | `#FBA91A` | Primary button, and small marks: eyebrow text on dark, link underlines, thin rules, focus ring on dark |
| `--color-dark` | `#2D363F` | Text and dark surfaces |
| `--color-black` | `#0F1419` | Photo wash and at most one high contrast band |
| `--color-grey` | `#505B60` | Captions on light surfaces only |
| `--color-off-white` | `#F9F9F9` | Alternate bands and cards |
| `--color-white` | `#FFFFFF` | Page background, and text on dark |
| `--color-orange` | `#EF5828` | Primary button hover and active |
| `--color-orange-dark` | `#EB5C46` | End of the brand gradient |

Brand gradient runs from `#FBA91A` to `#EB5C46`. Hairlines are `rgba(45,54,63,0.12)` on light and `rgba(255,255,255,0.14)` on dark.

Rules: one gold fill per view, which is the primary button. Gold is never text on light, because it measures 1.95 to 1 on white. Grey is never used on dark. The logo never sits on gold.

## Typography

Lato only, on a 16 pixel base, at the weights loaded in `web/src/app/layout.tsx`: 300, 400, 600, 700 and 900.

| Element | Desktop | Mobile | Weight |
|---|---|---|---|
| Page headline (H1) | `var(--h1)`, which is `clamp(40px, 7vw, 72px)`, 900, line height 1.08, tracking -0.02em | 40px | 900 |
| Section headline (H2) | `var(--h2)`, which is `clamp(32px, 4.5vw, 48px)`, 700, line height 1.08, tracking -0.02em | 32px | 700 |
| H3 | 30px | 24px | 700 |
| Intro line | `var(--lede)`, 20px | 18px | 300 |
| H4, H5, H6 | 24, 20, 18px | 20, 18, 18px | 600 |
| Body, lead, caption | 16, 18, 12px | 16, 18, 12px | 400 |
| Eyebrow | 12px uppercase, 0.18em tracking | 12px | 600 |

Lines run to 65 to 75 characters. Headings balance their line breaks.

The type tokens sit on `:root` in `web/src/app/site.css`. Home, the hub, service area, legal, product and article pages, and the Thank you and Not found pages all read them, so one change moves every page. The owner chose the Option 9 scale for every page on 2 December 2026 (PR 133). Article body subheadings stay at 28px, because 48px is too large inside running text.

Hero and closing bands use `--black`. The slate `--dark` is for panels and cards inside a band. Every hero carries the quiet network canvas drawn by `page-effects.tsx`. Pages carry no breadcrumb row.

## Layout

- Twelve columns, content up to 1200 pixels, 24 pixel gutter (16 on mobile) and a 24 pixel outer margin at least.
- Breakpoints at 640, 1024 and 1440 pixels. Option 9 switches layout at 1023 and 639 pixels.
- Spacing uses 4, 8, 12, 16, 24, 32, 48 and 64 pixels. Bands are separated by 64 pixels (48 on mobile).
- Radius is 4 pixels on buttons and inputs, 8 on cards and 16 on feature panels.
- Cards carry a hairline border and no shadow until hovered. A light shadow may appear on hover only. Source: Web Style Sheet v0.2.
- Bands alternate between white, off white, and dark. At most one black band per page.

## Components

**Navigation.** Logo at the left, then Solutions, Products, About and Insights, then a Talk to us button. The header is dark with the white logo. The phone menu has touch-sized links.

**Buttons.** Minimum height 44 pixels, padding 12 by 24 pixels, 4 pixel radius, Lato 600 at 16 pixels, with an 18 pixel icon where one is used.
- Primary: gold fill, dark label. Hover is an orange fill. Active keeps the orange fill and adds a 2 pixel dark inner border.
- Secondary: dark fill, white label, on light surfaces.
- Talk to us on a dark surface: 1 pixel white outline and white label, white fill with dark label on hover.
- Tertiary: text only, underlined on hover.
- Focus ring: 2 pixels with a 2 pixel offset, dark on light and gold on dark. Disabled sits at 40 percent opacity.
- One primary button per page, taken from the approved list in the Writing Guide.

**Status tags.** Small labels on cards and proof items: Delivered, Live, Demo-ready, Projected, Roadmap, and ATHENIUM IP. They map to the evidence tag on each proof item.

**Cards.** Route cards are not numbered, because they have no sequence. The four phases are numbered 01 to 04 because the order matters.

**Footer.** Dark, white logo, Talk to us, legal links, office details. Link heights are padded to a usable touch size.

## Option 9 reference: Home and AOP

This section records what Option 9 shows. It is the reference for the review pass, and not the structure of any page. Page structure follows the wireframes.

Home page, in order:
1. Opening view. The dusk terminal photograph from the Higgsfield folder sits behind a dark veil (`--veil` is 0.30 in the style block). The headline, a supporting line and the primary button sit over four floating layers shown at a 46 degree tilt, with rising data particles.
2. Three routes, one clean core. The three service areas as cards.
3. From a modified core to a clean core. A Before and After toggle (`aria-pressed`) with a diagram that shows all elements.
4. One route, in four phases. A progress track across the four phases.
5. Built on our own SAP expertise. The offering card with sub modules.
6. A governed stack, from sign-on to sign-off. A black band with a drawing seal on the human review step.
7. SAP depth, applied with industry judgement.
8. Latest insights. Two or three articles pulled from Sanity.
9. Closing call to action with a ripple behind the button.
10. Footer.

AOP product page, in order: opening view with four floating layers, the problem, two modules on one governed platform, a governed stack, a clean core diagram with a scan line (AOP assesses a clean core and is one), what each reader gets, the evidence documented and tagged, and a closing call to action.

Every other page type follows its wireframe and the page structure in `ATH_WebsiteContent_PageStructure_v0_1.md`. Option 9 supplies only the polish chosen in the review pass.

## Motion

This is the Option 9 motion set. It is applied page by page in the review pass, once the owner approves it for that page. It is not part of the first build of a page.

Motion is original Lottie animation played with `lottie-web` (MIT licence). In Next.js the animation data loads from separate files in `web/public/`.

| Animation | Where |
|---|---|
| Rising data particles | Hero layers |
| Orbiting clean core diagram | Not on Home. Kept off by decision on 2 December 2026, because the approved Home copy has no images and no orbit labels. Issue 64 stays open for the page that is later named for it. |
| Progress track | Four phases |
| Drawing seal | Human review step |
| Scan line | AOP clean core diagram |
| Ripple | Behind the closing button |

CSS keyframes used by Option 9: `bob`, `bob2`, `dash`, `drip`, `nudge`, `pulse`, `ring`, `rise`, `spin`. Easing is `cubic-bezier(0.22, 0.8, 0.24, 1)`. Transitions run 150 to 300 milliseconds. Elements animate in once, using an `IntersectionObserver`.

Every animation stops under `prefers-reduced-motion: reduce`, and the static state must still read correctly.

## Imagery and icons

- Approved photographs only, under a dark wash of 55 to 86 percent. Otherwise the surface stays solid dark.
- Lucide line icons in one colour.
- Logo: white horizontal on dark, black horizontal on light. At least 97 pixels wide on mobile and 160 on desktop.
- Every image has alt text.

## Accessibility

- WCAG 2.2 AA is the target. Text contrast is at least 4.5 to 1. Tap targets are at least 44 pixels. No text falls below 12 pixels.
- Layouts hold at 390 and 1440 pixels wide with no horizontal scroll.
- Hero layer labels are 14 pixels, with sub lines at 16 pixels in 88 percent white. The 46 degree tilt keeps them readable.
- Themed text selection, scrollbar colour and accent colour are set.
- Focus rings and reduced motion rules are present on every page.

## Known issues to carry into the build

1. The orbit diagram text is small on a phone and needs a mobile layout when a page is named for it. It is not rendered on any page today.
2. The AOP hero layer labels are smaller than ideal on desktop.
3. The proof row follows the hero metric pattern. The 253 and 19 steps figures need Francois to confirm (T014). Until then they are removed or tagged Projected.
4. Dark text on the orange hover measures 3.56 to 1. The team accepts it or keeps the hover gold with an underline.
5. Form fields, error colours and success colours have no approved treatment. Propose one visual for the contact form and show it before building.
6. Insights, copyright and office details are placeholders by design until real content arrives.

Issues 1, 2 and 4 are tracked in the GitHub issue for the orbit diagram and hero label fixes.
