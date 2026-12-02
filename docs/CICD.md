# CI/CD process

How a change travels from a branch to the live site. The project has no CI configuration yet, by design. See [LESSONS.md](../LESSONS.md), lesson 2. This document records the process the team follows now and the checks that run by hand until the owner asks for automation.

## Environments

| Environment | What it is | Who can change it |
|---|---|---|
| Local | `npm run dev` in `web/` at http://localhost:3000 | The contributor |
| Preview | A Vercel deployment of a branch or pull request | Created by pushing the branch |
| Test site | The Vercel test deployment linked to T119 | Created from the pull request or `main` |
| Production | athenium.co.za and www, on Vercel | Slade, after the go decision |

Content lives in Sanity project `vi3hulky`, dataset `production`. The Studio is deployed to the Sanity host `athenium-website` with `sanity deploy`, run from `studio/`.

## Change flow

Current practice, from 2 December 2026: the owner directed that work is committed straight to `main` for now, without pull requests, so that the launch date holds. The flow below is the standing process and has not been changed. Steps 5 to 7 are skipped while the exception lasts, and every commit still passes the local checks. The owner decides when pull requests resume. See [LESSONS.md](../LESSONS.md).

1. An issue exists for the task, linked to its tracker row.
2. Branch from `main`, one branch per task, for example `t125-building-blocks`.
3. Build in small steps. Show the visual to the owner before the next step.
4. Run the local checks below.
5. Commit as `slade-athenium` with no Claude attribution.
6. Push the branch and open a pull request that names the issue and the tracker task. Add a screenshot or the preview link.
7. The team reviews and approves. Only the team merges to `main`.
8. After merge, close the issue and mark the tracker row Done together. Mark an issue that has started with the `in-progress` label and a status comment.

## Local checks

Run in `web/` before every pull request:

```
npm run lint
npm run build
```

For a visible change, check the page at 390 and 1440 pixels wide, with no console errors and no horizontal scroll. A change to `studio/` also needs the Studio to start with `npm run dev` in `studio/` and the changed type to open.

Report each check as pass, fail, unavailable or blocked. Do not write that a check passed if it was not run.

## Checks before go

These are the tracker test tasks, run by Brodie against the test site.

| Check | Tracker | Issue |
|---|---|---|
| Speed, accessibility and search checks | T137 | #49 |
| Browsers and phones | T138 | #50 |
| Every enquiry form | T139 | #51 |
| Team test of the whole site | T140 | #52 |
| Fixes from the team test | T141 | #53 |

The accessibility and security sign-off belongs to the team. Claude prepares the evidence and stops for the sign-off.

## Secrets

Secrets live only in the Vercel project settings and the Sanity management console. They never enter the repository, a prompt or an issue. The team decides who holds each secret. A new secret needs the owner's approval first.

Expected secrets: the Sanity read token if the dataset is private, and the form mailbox credentials once decision T017 names the mailbox. The enquiry form reads five settings from the Vercel project settings: `ENQUIRY_TENANT_ID`, `ENQUIRY_CLIENT_ID`, `ENQUIRY_CLIENT_SECRET`, `ENQUIRY_MAILBOX` and `ENQUIRY_TO`. They are described in `web/src/lib/enquiry-delivery.ts`. Until they are set, the form shows an error and sends nothing.

## Release to production

Production release is a human control point. The steps are in the launch plan `ATH_Website_LaunchPlan_T144_v0_1.md` in the Lighthouse:

1. Record every current DNS record at xneelo and save the copy in 02. Website Content.
2. Add athenium.co.za and www to the Vercel project and note the record values.
3. Lower the time-to-live on the two website records to 5 minutes.
4. Francois gives the go decision (T021, issue #34).
5. On launch day, change only the two website records at xneelo to the Vercel values. Change nothing else.
6. Confirm Vercel shows the domain as valid and the certificate as issued, both addresses open over https, five old addresses redirect correctly, each form delivers, and company email flows in both directions.
7. Post the result in the team chat.

Issue #57 (T146) tracks the switch. Issues #58 and #59 track the post-launch checks and the sitemap.

## Rollback

Undo if the site does not load, the forms fail, company email is affected, or a page shows content that must not be public, and the fault cannot be fixed within one hour. Francois decides and Slade carries it out.

1. At xneelo, set the two website records back to the saved values.
2. If email is affected, restore the mail, SPF and verification records from the same copy.
3. With a 5 minute time-to-live, most visitors see the old site again within an hour.
4. Tell the team, fix the fault on the test site and agree a new date with Francois.

A single page problem does not need an undo. Unpublish or fix that page in Studio.

## After launch

- Keep the old xneelo hosting until 23 December 2026.
- Return the time-to-live to its normal value after the site has been stable for a week.
- Add an uptime alert (T145, issue #56).

## When automation is justified

The owner decides when to add CI, tests or deployment checks. A proposal states the failure it prevents, the cost to maintain it, and the check that shows it works.
