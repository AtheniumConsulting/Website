# Architecture

A short map of how the website fits together. It records what exists today and what the launch adds.

## Parts

| Part | Where | Status |
|---|---|---|
| Website | `web/`, Next.js with Tailwind and local Lato fonts | Option 9 build of Home and AOP on `main`, to be rebuilt from the wireframes and Web Pages. Home carries the approved Home copy |
| Content editor | `studio/`, Sanity Studio, project `vi3hulky`, dataset `production`, host `athenium-website` | Empty schema list. Used for the Insights blog only. Page content in Sanity is parked |
| Hosting | Vercel, with a test site (T119) | Test site exists. Production domain not yet added |
| DNS | xneelo, records for athenium.co.za and www | Unchanged until launch day |
| Company email | Microsoft 365 | Must not change |
| Source of truth for tasks | Website Launch Tracker in the Lighthouse | Mirrored by GitHub issues |
| Source of truth for content rules | Page Structure, Writing Guide and Style Sheet in the Lighthouse | Summarised in `docs/` |

## Data flow

Page copy lives in the page code, taken from the approved page text in the Lighthouse. Only the Insights blog is written in Sanity Studio, and the Next.js app reads published articles from Sanity. Pages render with the building blocks from the design. Vercel builds and serves the app. Visitors reach it through athenium.co.za, and a form submission goes to the named Microsoft 365 mailbox.

## Structure of `web/`

What exists today:
- `web/src/app/page.tsx` is the Home page and `web/src/app/products/aop/page.tsx` is the AOP page. Their styles are in `web/src/app/site.css`, which holds the Option 9 design styles and maps Lato onto the `next/font` variable.
- The header and footer are `web/src/components/site-header.tsx` and `site-footer.tsx`, rendered by `web/src/app/layout.tsx` on every page.
- One client component, `web/src/components/page-effects.tsx`, runs the page behaviour: menu, scroll header, reveal, pointer depth, network canvas, Before and After toggle and the animation layers. Each page mounts it.
- `web/src/lib/css-vars.ts` holds the `cv` helper that sets CSS custom properties per element.
- Animation data is in `web/public/lottie/`, played with `lottie-web` (light SVG build). The hero photograph is in `web/public/images/`. The hero illustrations (AOP, ePOD, WSRaaS, Industries, Extend and Innovate, Move to S/4HANA, Run and Support and the Home ground lines) are drawn by Python scripts in `web/scripts/lottie/`, which need only the standard library. Run `python web/scripts/lottie/scenes.py` and the other `scenes_*.py` files to regenerate them. The reduced motion still frame for each file is set in `STILL_FRAME` in `page-effects.tsx`. Product, hub and service area copy files set `heroLottie` and `heroAlt` to show one beside the hero text.

What the launch issues still build toward. Nothing below exists until its issue is done.

- Pages and layouts under `web/src/app/`, one route per page type.
- Shared building blocks (buttons, cards, bands, navigation, footer) split out of `site.css` by issue #39.
- Redirects in `web/next.config.ts`, from the 29 row Redirect Map (issue #45).
- Sitemap, robots and page metadata (issue #44).
- Enquiry form route and thank-you page (issues #42 and #61).

## Planned structure of `studio/`

One article type in `studio/schemaTypes/` for the Insights blog, with the article fields from the page structure document (issues #83 to #85). The page types for home, service area, product, service, hub, contact, utility, thank you and page not found are parked (issue #36).

## Decisions already made

- Sanity is for the Insights blog only. Page content in Sanity is parked by the owner (2 December 2026). The enquiry destination is a shared Microsoft 365 mailbox, subject to T017.
- Only the two website DNS records change at launch.
- The old site stays at xneelo until hypercare ends.
- Pages are built from their wireframe and the finished page in Web Pages, and Option 9 is a later review reference. See [DESIGN.md](./DESIGN.md) and [PAGE-BUILD.md](./PAGE-BUILD.md).

## Search settings

The sitemap is `web/src/app/sitemap.ts` and the robots file is `web/src/app/robots.ts`. Both read the site address from `web/src/lib/site.ts`, which accepts `NEXT_PUBLIC_SITE_URL` and defaults to `https://athenium.co.za`. The default metadata sits in `web/src/app/layout.tsx` and the default share image in `web/src/app/opengraph-image.tsx`. Each page sets its own title and description from the Page fields table in its copy file, and the page value replaces the default.
