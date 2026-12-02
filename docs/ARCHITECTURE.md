# Architecture

A short map of how the website fits together. It records what exists today and what the launch adds.

## Parts

| Part | Where | Status |
|---|---|---|
| Website | `web/`, Next.js with Tailwind and local Lato fonts | Holding page only |
| Content editor | `studio/`, Sanity Studio, project `vi3hulky`, dataset `production`, host `athenium-website` | Empty schema list |
| Hosting | Vercel, with a test site (T119) | Test site exists. Production domain not yet added |
| DNS | xneelo, records for athenium.co.za and www | Unchanged until launch day |
| Company email | Microsoft 365 | Must not change |
| Source of truth for tasks | Website Launch Tracker in the Lighthouse | Mirrored by GitHub issues |
| Source of truth for content rules | Page Structure, Writing Guide and Style Sheet in the Lighthouse | Summarised in `docs/` |

## Data flow

Editors write and approve pages in Sanity Studio. The Next.js app reads published content from Sanity and renders it with the building blocks from the design. Vercel builds and serves the app. Visitors reach it through athenium.co.za, and a form submission goes to the named Microsoft 365 mailbox.

## Planned structure of `web/`

This is the target the launch issues build toward. Nothing here exists until its issue is done.

- Pages and layouts under `web/src/app/`, one route per page type.
- Shared building blocks (buttons, cards, bands, navigation, footer) introduced by issue #39.
- Animation data as separate files in `web/public/`, played with `lottie-web`.
- Redirects in `web/next.config.ts`, from the 29 row Redirect Map (issue #45).
- Sitemap, robots and page metadata (issue #44).
- Enquiry form route and thank-you page (issues #42 and #61).

## Planned structure of `studio/`

Schema types in `studio/schemaTypes/` for home, service area, product, service, hub, article, contact, utility, thank you and page not found, with the common fields from the page structure document (issue #36).

## Decisions already made

- Sanity is the content editor. The enquiry destination is a shared Microsoft 365 mailbox, subject to T017.
- Only the two website DNS records change at launch.
- The old site stays at xneelo until hypercare ends.
- The Option 9 design is the build target. See [DESIGN.md](./DESIGN.md).
