# CLAUDE.md

Guidance for Claude Code in this repository. The repository holds the Next.js website in `web/`, the Sanity Studio in `studio/`, and the foundation documents in `docs/`. Read [LESSONS.md](./LESSONS.md) before proposing any build.

## Foundation documents

Read the ones that apply before you start. They hold the detail that this file only summarises.

- [docs/GUARDRAILS.md](./docs/GUARDRAILS.md) holds the limits, the control points and the content rules.
- [docs/CONVENTIONS.md](./docs/CONVENTIONS.md) holds naming, branches, commits, code style, writing rules and the content model.
- [docs/CONSTRAINTS.md](./docs/CONSTRAINTS.md) holds the dates, launch scope, gates, technical limits and open items.
- [docs/DESIGN.md](./docs/DESIGN.md) holds the design method, the brand styling and the Option 9 reference.
- [docs/PAGE-BUILD.md](./docs/PAGE-BUILD.md) holds the method for building a page, with the Lighthouse source paths and the page map.
- [docs/CICD.md](./docs/CICD.md) holds the change flow, checks, release, rollback and secrets handling.
- [docs/DOMAIN-SWITCH.md](./docs/DOMAIN-SWITCH.md) holds the runbook for moving athenium.co.za to Vercel, with the undo.
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) holds the map of parts and data flow.
- [BRAND.md](./BRAND.md) holds the brand values the site must carry.

The open launch work sits in GitHub issues, each titled with its Website Launch Tracker task ID. The tracker stays the record for content and decisions.

## Working

- Show the owner a visual first. Keep each step small enough to react to.
- Build nothing that the owner has not asked for. Pages are built from their wireframe and their finished page in the Lighthouse Web Pages folder. Option 9 covers Home and AOP only, and is a review reference applied after a page is built. No CI or tests until the owner asks for them.

## Voice

Write all copy in South African English in the Athenium voice. It is stoic, direct and substantive. Do not use emojis, contractions, em dashes or semicolons.

## Content

A claim about an offering must trace to harvested material. Do not name a client, state a contract value or include personal information unless the team has supplied and approved it.

## Git and review

- Create one branch and one pull request per task. Never push to `main`.
- Commit as `slade-athenium <slade.rose@athenium.co.za>`. Confirm `git config user.name` and `git config user.email` before each commit.
- Do not add `Co-Authored-By`, `Claude-Session` or any other Claude attribution to commit messages or pull request descriptions.
- Never commit secrets, keys or tokens. Never paste them into prompts.

## Human control points

The team decides these. Stop and ask before acting on any of them.

1. Pull request approval before any merge to `main`.
2. Secrets, API keys and account access.
3. Production release.
4. Security and accessibility sign-off.

## Referrals

Pricing, budgets, invoicing and commercial terms go to Claire Kleyn. Legal matters, including POPIA, go to Johan van Zyl, external legal counsel.
