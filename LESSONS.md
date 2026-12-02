# Lessons learned

Recorded on 9 November 2026 when the first build was removed.

## What happened

Over one long session the work produced a scaffold, CI, tests, Sanity schemas, a design contract, a direction process, framework research and a landing page, across seven stacked pull requests. The owner rejected the first two landing pages on sight. One was too literal to the brand system with no taste. The next was restrained to the point of looking like a wireframe.

## Lessons

1. Show a picture first. The owner judges a design by looking at it, so a visual comp comes before any document, rule set or code.
2. Do not build infrastructure before one design is approved. Tests, CI, schemas and registries add weight and no value until a page is liked.
3. Rules can produce a flat page. A direction that bans imagery, gradients and motion yields a wireframe. Test the direction against the screen early.
4. Placeholders are not a design. Orange brackets across a page read as unfinished. Use realistic sample content, flagged as sample, to judge the design.
5. Name the missing inputs at the start. Reference sites, approved photography and positioning were missing and belong to others. Ask for them, and do not substitute process.
6. Keep volume proportionate. Seven pull requests of notes and frameworks before one pleasing page was too much. Prefer one small thing the owner can react to.
7. Admired sites in this space rely on real photography under a dark wash, a short headline and strong scale.

8. Port the approved comp faithfully, then test it in a browser. The Option 9 port on 2 December reproduced the design closely and exposed a defect in the source comp, where a script removed the class that kept the Before and After panel visible. A comp is not proven until it runs.
9. Keep the source of truth in one place. The design lives in the Lighthouse, the rules live in `docs/`, and the task status lives in the tracker and the GitHub issues. State each fact once and link to it.

## Exception recorded on 24 November 2026

The 11 December launch date left no room to wait for an approved design before setting up the project. The owner approved a bare Next.js skeleton for T118: Lato, brand colours and a holding page. Lesson 2 still applied to everything else.

## Update recorded on 2 December 2026

The owner chose design Option 9 on 2 December 2026, and Francois still records the choice under T064. Lesson 2 now permits what the approved design needs: the page build and the building blocks. On the same day the owner narrowed Sanity to the Insights blog and parked page content in Sanity, so only the article type is built there. Tests and CI still wait until the owner asks for them.

The owner also directed that work is committed straight to `main` for now, without pull requests, so that the launch date holds. The rule in CLAUDE.md that says to use one pull request per task and never push to `main` has not been changed. Each direct commit is therefore an owner-approved exception. The owner decides when pull requests resume.

## Update recorded later on 2 December 2026

The owner corrected the method. Option 9 designed only Home and AOP, and its pages are not the structure for the others. The wireframes define the structure for each page type. The finished pages in the Lighthouse Web Pages folder place the approved copy on those wireframes, and they are the build target. Option 9 is applied afterwards, page by page, as a reviewed polish. The first Option 9 build of Home and AOP stays in git history as the reference.

10. Build to the structure that was already defined. A design comp for two pages is not a template for the rest. Find which source owns structure, which owns copy and which owns styling before building, and keep them in that order.

## Still true

- Commits use `slade-athenium`, with no Claude attribution.
- The brand values are in [BRAND.md](./BRAND.md).
- Open work sits in the Website Launch Tracker (ATH_WebsiteLaunch_Tracker_v1_0.xlsx in the Lighthouse, 02.Content Library / 02. Website Content). The older GitHub issues were closed on 24 November 2026. On 2 December 2026 new issues 34 to 64 were opened for development and deployment work only, and an `in-progress` label marks work that has started. Each title starts with its tracker task ID, and the tracker remains the record for content and decisions.
