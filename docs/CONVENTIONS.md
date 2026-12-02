# Conventions

How work is named, written and organised in this repository.

## Repository layout

| Path | Holds |
|---|---|
| `web/` | The Next.js website |
| `studio/` | The Sanity Studio and the Insights article schema |
| `docs/` | The foundation documents listed in [CLAUDE.md](../CLAUDE.md) |
| `BRAND.md`, `LESSONS.md`, `README.md`, `CLAUDE.md` | Root documents |

## Branches and pull requests

- One branch and one pull request per task. Name the branch in lower case with hyphens, for example `port-option-9-home` or `t125-building-blocks`.
- The pull request title states the outcome in plain words. The description names the GitHub issue (`Closes #39`) and the tracker task ID.
- Keep a pull request small enough to review in one sitting. Show the visual in the description when the change is visible.
- No `Co-Authored-By`, `Claude-Session` or other Claude attribution in a commit message or pull request description.
- Merge only after the team approves the pull request.

## Commits

- Author is `slade-athenium <slade.rose@athenium.co.za>`.
- Subject line in the imperative, under 72 characters, for example `Add the product page layout`.
- Body explains why when the reason is not obvious from the diff.

## Issues and the tracker

- Every issue title starts with its tracker ID, for example `T125 Build the design building blocks`. New work without a tracker row has no prefix until the row exists.
- The tracker is the Website Launch Tracker (`ATH_WebsiteLaunch_Tracker_v1_0.xlsx`) in 02.Content Library / 02. Website Content in the Lighthouse.
- The tracker Notes column records the issue number as `GH #n`. Closing an issue and marking the tracker row Done happen together.
- Labels: `website`, `design`, `content`, `operations` for the kind of work. `m4-build`, `m5-content-load`, `m6-test` and `m7-live` for the tracker milestone. `blocked` and `needs-decision` for waiting states, and `in-progress` once work has started. `page` marks the build issue for one website page, and `post-launch` marks work held until after 11 December 2026. Each `page` issue sits under tracker task T126, with content loading under T132 or T133.

## Code

- TypeScript, strict. Match the style already in `web/` and `studio/`. Do not reformat adjacent code.
- Next.js in `web/` is a version with breaking changes. Read the relevant guide in `web/node_modules/next/dist/docs/` before writing code, as `web/AGENTS.md` instructs.
- Styling uses Tailwind with the brand tokens in `web/src/app/globals.css`. Add a token there before using a new value. Do not hard code colours in components.
- Components live beside the page that first needs them. Move one to a shared folder only when a second page uses it.
- Fonts are the local Lato files in `web/src/fonts`, loaded in `web/src/app/layout.tsx`. The document language is `en-ZA`.
- Icons are Lucide line icons in one colour.
- Page copy lives in the page code. Only Insights articles come from Sanity. Sample copy stays flagged as sample until the approved text replaces it.
- Every image has alt text. Every page sets a search title (60 characters at most) and a search description (155 characters at most).
- Remove imports, variables and functions that your own change made unused, and nothing else.

## Writing

All copy and documents use South African English in the Athenium voice. It is stoic, direct and substantive.

1. No contractions. Write "it is", not "it's".
2. No em dashes, en dashes or double hyphens. Use a comma, a full stop or a new sentence.
3. No semicolons.
4. Active voice. Short paragraphs of three sentences at most.
5. Headlines are declarative statements, not questions.
6. Use rand, never dollars.
7. No emoji.
8. Spell out SAP terms on first use on each page, for example "SAP Business Technology Platform (SAP BTP)".
9. Write dates in full, for example 24 November 2026.
10. One primary button per page, taken from the approved list in the Writing Guide. "Talk to us" sits in the header and footer.
11. Before finalising any copy, apply the 4C check: does it cut through, is it compelling, is it clear, is it consistent with the Athenium brand.

The Writing Guide (`ATH_WebsiteContent_WritingGuide_v0_1.md` in the Lighthouse) is the source for these rules. Page sections, fields and word counts come from `ATH_WebsiteContent_PageStructure_v0_1.md`.

## Page content and Sanity

Sanity is for the Insights blog only. The owner parked page content in Sanity on 2 December 2026, so the other pages carry their copy in the page code.

- Copy comes from the approved page text in the Lighthouse. Keep each page's copy in one place beside the page, not scattered through components.
- Each page still follows the sections, fields and word counts in the page structure document, including the common fields: title, slug, search title, search description, share image, service area or pillar, industry tags, page owner, approval status, permission status and last reviewed.
- Approval status and permission status are checked in the page issue and the tracker before release, because they are not fields in a CMS for these pages.
- The Insights article type holds the article fields from the page structure document.
