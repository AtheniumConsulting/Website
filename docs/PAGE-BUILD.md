# Page build method

How a page is built in `web/`. Read this with [DESIGN.md](./DESIGN.md), [CONVENTIONS.md](./CONVENTIONS.md) and [GUARDRAILS.md](./GUARDRAILS.md). It exists so that anyone, including a Claude agent on another machine, can pick up a page issue and build it the same way.

## The rule

Build each page from its wireframe and its finished page in Web Pages. Do not copy the Option 9 design for structure. Option 9 is a later review reference, and it only covers Home and AOP.

1. **Wireframe.** The page type fixes the sections, their order and the fields.
2. **Web Pages.** The text file holds the approved copy and the page fields. The preview file shows that copy placed on the wireframe. It is the build target.
3. **Brand.** Use the shared tokens, fonts, buttons and tags in [DESIGN.md](./DESIGN.md).
4. **Option 9 review.** After a page is built and checked, the owner reviews it against Option 9 for animation, colour, styling and interaction worth applying. Nothing from Option 9 is added during the first build.

## Where the sources are

All paths start at the Lighthouse root, `AgenticAI - The Lighthouse`. It is a synced folder, so its location differs on each machine. Find it first, then use these paths.

| Source | Path from the Lighthouse root |
|---|---|
| Wireframes | `02.Content Library/02. Website Content/Website Wireframes/` |
| Written copy and previews | `02.Content Library/02. Website Content/Web Pages/` (products are in its `Products/` folder) |
| Page structure (authority) | `02.Content Library/02. Website Content/ATH_WebsiteContent_PageStructure_v0_1.md` |
| Writing guide | `02.Content Library/02. Website Content/ATH_WebsiteContent_WritingGuide_v0_1.md` |
| Web style sheet | `02.Content Library/02. Website Content/ATH_WebStyleSheet_T062_v0_2.md` |
| Page list with addresses | `02.Content Library/02. Website Content/ATH_WebsitePageList_T054_v0_1.docx` |
| Option 9 (review reference only) | `02.Content Library/02. Website Content/Website Design Options/` |
| Tracker | `02.Content Library/02. Website Content/ATH_WebsiteLaunch_Tracker_v1_0.xlsx` |

## Page map

| Page | Route | Wireframe | Copy and preview in Web Pages | Issue |
|---|---|---|---|---|
| Home | `/` | `index.html` | `ATH_WebPage_Home_v0_1.md`, `ATH_WebPage_Home_Preview_v0_1.html` | 67 |
| Products overview | `/products` | `products-hub.html` | `Products/#ATH_WebPage_Products_v0_1.md`, `Products/#ATH_WebPage_Products_Preview_v0_1.html` | 78 |
| AOP | `/products/aop` | `product.html` | `Products/ATH_WebPage_AOP_v0_1.md`, `Products/ATH_WebPage_AOP_Preview_v0_1.html` | 100 |
| WSRaaS | `/products/wsraas` | `product.html` | `Products/ATH_WebPage_WSRaaS_v0_1.md`, `Products/ATH_WebPage_WSRaaS_Preview_v0_1.html` | 79 |
| ePOD | `/products/epod` | `product.html` | `Products/ATH_WebPage_ePOD_v0_1.md`, `Products/ATH_WebPage_ePOD_Preview_v0_1.html` | 80 |
| Insights hub | `/insights` | `insights-hub.html` | `ATH_WebPage_Insights_v0_1.md`, `ATH_WebPage_Insights_Preview_v0_1.html` | 83 |
| Credentials (launch, from 3 December 2026) | `/credentials` | `utility.html` | `ATH_WebPage_Credentials_v0_1.md`, `ATH_WebPage_Credentials_Preview_v0_1.html` | 92 |

Pages with no copy yet (Solutions, the service areas, Industries, About, Contact, legal pages, articles) follow the wireframe for their type, and wait for their copy file before they are loaded. Their issues say so.

Wireframe for each page type: `service-area.html`, `product.html` (full product), `short-page.html`, `service.html`, `products-hub.html` and `insights-hub.html` (hubs), `article.html`, `contact.html`, `thank-you.html`, `not-found.html` and `utility.html`.

## How to build a page

1. Read the issue, then the copy file. Its **Page fields** table gives the page title, web address, search title, search description, tags and button. Its numbered sections are the sections of the page. Its **Notes for review** list open points, and those open points stay open.
2. Open the wireframe for the page type and the preview in a browser, and compare them. The preview is the wireframe with the copy in it. The preview files are about 1.5 MB because the fonts are embedded, so do not paste them into a prompt. Read the `.md` file for the text and the wireframe `.html` for the structure.
3. Build the page in `web/src/app/<route>/page.tsx` with the same sections, order and fields as the preview, and the copy as written. Do not rewrite, shorten or add copy. If the copy looks wrong, comment on the issue.
4. Keep what the preview shows in the page and drop what only helps review. Leave out the draft banner, the numbered review notes and the dashed placeholder boxes. Where the preview has a placeholder for an image, show a neutral placeholder block with the alt text from the copy file, until the approved image arrives.
5. Put shared sections in components, so the next page of the same type reuses them. The layout for a page type is built once, by whichever issue reaches it first, and the other issues reuse it. Components go in `web/src/components/`.
6. Set the page metadata from the Page fields table, the search title and the search description. Use the Next.js metadata export.
7. Evidence tags (Delivered, Projected, Roadmap) show on the page only where the copy file says they do. A tag marked editor only stays out of the page.
8. Check it: `npm run lint`, `npm run build`, then the page in a browser at 390 and 1440 pixels wide, with no horizontal scroll, no text under 12 pixels and tap targets of at least 44 pixels. Compare it with the preview, section by section, and say in the issue what differs and why.
9. Show the owner a screenshot of the page before the next page of the same type is started.

## Technical notes

- `web/AGENTS.md` warns that this Next.js version has breaking changes. Read the relevant guide in `web/node_modules/next/dist/docs/` before writing code.
- Run from `web/`: `npm install` once, then `npm run dev`. The site opens at `http://localhost:3000`.
- The header and footer are shared in `web/src/components/site-header.tsx` and `site-footer.tsx`, and they come from Option 9. They stay as they are until the review pass, and the menu and footer links are issue 41. The primary Talk to us button goes to the `#contact` anchor in the footer until the Contact page exists.
- `web/src/app/site.css` holds the Option 9 styles for the current Home and AOP pages. Do not extend it for new pages. Put styles for the page types in a new plain `.css` file, imported by the page, with a class prefix per page type (for example `sp-` on the thank-you and 404 pages in `web/src/app/state-pages.css`), so they cannot clash with the class names in `site.css` (`.wrap`, `.band`, `.card`, `.hero` and `.btn` are all used there). Do not use CSS modules (`*.module.css`). The Turbopack css rule in `next.config.ts` treats them as global CSS, so the imported `styles` object is empty and the page renders unstyled, with no error from the build. When Home and AOP are rebuilt, remove the Option 9 page rules from `site.css` and keep the header and footer rules.
- The animation player (`lottie-web`), its data in `web/public/lottie/`, and `web/src/components/page-effects.tsx` now serve every page. The network canvas sits behind every hero and each page type mounts `PageEffects`. Hero illustrations are added after the page is built, through `heroLottie` in the copy file, once the Visual Asset Register row exists and Francois has approved the art (T048).
- No Sanity for page copy. Page text lives in the page code. Only Insights articles come from Sanity (issues 35 to 37).
- No client names, contract values or personal information on any page.
- Copy follows the Athenium voice: South African English, no contractions, no dashes, no semicolons, no emoji. If the copy file breaks this, comment on the issue and do not edit the copy.

## Git and review

The rules are in [CLAUDE.md](../CLAUDE.md) and [CICD.md](./CICD.md). Work on a branch for the issue and open one pull request per issue. Do not push to `main`. The owner's direct commits to `main` apply to the owner's own work only. The commit identity in CLAUDE.md names the owner, so use your own configured git identity, and never use another person's. Do not add Claude attribution lines to commits or pull request descriptions.

## Human control points

Pull request approval before any merge, secrets and account access, the production release, and security and accessibility sign-off belong to the team. Copy status is Ready for review until the owner or Francois approves it, so pages built from it are for the test site only.
