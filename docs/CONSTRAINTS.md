# Constraints

The fixed conditions the project works inside.

## Dates

| Date | Event |
|---|---|
| 2 December 2026 | Planning and issue set up. Port of the Option 9 Home page begins. |
| 9 December 2026 | Go or no-go decision by Francois (T021) |
| 10 December 2026 | Planned DNS switch (T146) |
| 11 December 2026 | Hard cutoff. The site cannot launch later. |
| 23 December 2026 | End of hypercare. The old hosting stays until then. |

The target is to deploy as early as the checks allow. The earlier the better, provided the gates below pass.

## Launch scope

In scope: Home (landing), Solutions, Products, Industries, Insights (Sanity), About and Why Athenium, Credentials, Contact, the legal pages and privacy notice, the cookie banner, the thank-you page and the 404 page.

Credentials moved into launch scope on 3 December 2026 (owner decision, pull request 148), because the About page and the footer link to it. Every credential on it still needs confirmation (GitHub issue 120).

Held until after launch: Careers.

Offerings follow the Tier List in the tracker. Tier 1 offerings get a full page, Tier 2 a short page, Tier 3 a one-line listing. A product page that is blocked ships as a listing.

## Gates that must pass before go

1. Pages carry only cleared claims and no client names.
2. The enquiry form delivers to the named mailbox, and the thank-you page loads.
3. The 29 mapped redirects reach the right pages.
4. Speed, accessibility and search checks pass (T137), and the team signs off accessibility and security.
5. Company email still flows in both directions after the DNS change.
6. The legal pages are reviewed by Johan van Zyl (T019).
7. Francois records the go decision.

## Technical

- Next.js app in `web/`, deployed on Vercel. Sanity Studio in `studio/`, project `vi3hulky`, dataset `production`, used for the Insights blog only.
- DNS is held at xneelo. Only the `athenium.co.za` and `www` records change. Nameservers and mail records stay.
- Company email runs on Microsoft 365 and must not be affected.
- The old site stays running at xneelo until hypercare ends. Cancelling that hosting is a commercial decision for Claire Kleyn.
- No tests, CI or extra tooling are added ahead of need. See [LESSONS.md](../LESSONS.md), lesson 2.

## Accessibility and performance

- The design meets WCAG 2.2 AA. Text contrast is at least 4.5 to 1, tap targets are at least 44 pixels, and no text falls below 12 pixels.
- The layout holds at 390 and 1440 pixels wide with no horizontal scroll.
- Motion stops when the reader asks for reduced motion.
- Option 9 pages are about 750 KB each because the animation player and data are embedded. The Next.js build loads the animation data as separate files, so the speed check (T137) stays achievable.

## People

- Francois van Heerden owns decisions and the go or no-go.
- Slade owns the build, hosting and DNS work.
- Brodie owns testing and most product copy. Jamin owns service copy and design work.
- Claire Kleyn owns finance and commercial matters. Johan van Zyl owns legal matters.
- Brodie and Jamin are over capacity. Reduced scope is the main protection for the date.

## Open items that constrain the build

- T064: Francois has not yet recorded the design choice. The team has chosen Option 9, and the tracker must record it.
- T017: the enquiry mailbox and the person who answers are not yet named.
- T142: xneelo access is in progress.
- Form fields, error colours and success colours are not defined in the design system, so the contact form has no approved treatment yet.
- Orange hover with dark text measures 3.56 to 1, below the 4.5 to 1 target for 16 pixel labels. The fix is tracked in the issue for the orbit diagram and hero label fixes.
