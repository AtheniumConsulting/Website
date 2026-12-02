# Guardrails

The limits that hold for every contributor and every Claude Code session. They are short on purpose. If a task seems to need an exception, stop and ask the owner.

## Human control points

The team decides these. Stop and ask before acting on any of them.

1. Pull request approval before any merge to `main`.
2. Secrets, API keys and account access.
3. Production release, including any DNS change.
4. Security and accessibility sign-off.

## Never

- Push to `main`. Every change travels through a branch and a pull request.
- Commit or paste a secret, key or token. This covers Sanity tokens, Vercel tokens, mailbox credentials and anything in an `.env` file.
- Name a client, state a contract value or include personal information unless the team has supplied and approved it.
- Publish a claim about an offering that does not trace to harvested material and a Cleared status in the Claims Register.
- Present a product as live or in production unless it is.
- Change a mail, SPF or verification DNS record, or move the nameservers.
- Interpret law. POPIA, PAIA, record keeping periods and the meaning of any contract or terms go to Johan van Zyl, external legal counsel.
- Decide pricing, budgets, invoicing or commercial terms. These go to Claire Kleyn.
- Add Claude attribution to a commit message or pull request description.

## Always

- Read [LESSONS.md](../LESSONS.md) before proposing a build.
- Show the owner a visual before a document, rule set or code. Keep each step small enough to react to.
- Build only what the owner asked for. No scaffold, CI or tests ahead of an approved design.
- Use one branch and one pull request per task.
- Commit as `slade-athenium <slade.rose@athenium.co.za>` and confirm `git config user.name` and `git config user.email` before each commit.
- Link each branch and pull request to its GitHub issue, and link each issue to its tracker task.
- Report outcomes faithfully. State pass, fail, unavailable and blocked as distinct results, and say when a check was not run.

## Content guardrails

- Every proof item carries an evidence tag: Delivered, Projected or Roadmap. Projected and Roadmap items say so on the page.
- No unproven figures. If a percentage or outcome is not verified, leave it out.
- Describe hackathon results as podium finishes, never as wins.
- Use a descriptor instead of a client name, for example "a major downstream fuel retailer".
- Every page has an approval status and a permission status, recorded in its issue and the tracker. An Insights article also carries them in Sanity. A page with an uncleared claim does not publish.

## When a guardrail and a deadline collide

The guardrail wins and the date moves. The launch plan has an undo for exactly this reason.
