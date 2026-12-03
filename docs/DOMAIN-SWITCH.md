# Domain switch runbook

How `athenium.co.za` moves from the old WordPress site at xneelo to the new site on Vercel. This is the working runbook for GitHub issue 63 (tracker T169) and the launch day steps of T146. The approach and the undo plan are in `ATH_Website_LaunchPlan_T144_v0_1.md` in the Lighthouse (02.Content Library / 02. Website Content), and this document does not replace it.

The person who follows it is Slade. Francois decides to launch and to undo.

## The rule

Change only two DNS records at xneelo: the one for `athenium.co.za` and the one for `www.athenium.co.za`. Never move the nameservers. Never touch the mail, SPF or verification records, because company email runs on Microsoft 365 and must not change. The undo is the same two-record change in reverse.

## What you need

| Need | Where it is | Status |
|---|---|---|
| xneelo control panel login (T142) | Held by Slade. Use the password manager. Never paste it into a chat, an issue or a prompt | In progress |
| Vercel project `website` | The Vercel team that owns the project, with Root Directory `web` | Exists. Test site is `https://website-plum-chi-79.vercel.app/` |
| Vercel plan | Hobby today. Pro is needed before launch. The cost is for Claire Kleyn | To raise with Claire |
| A copy of the current DNS records | Saved in the Lighthouse, 02. Website Content | Not done |

Account access and secrets are team control points. Do not give a login or token to an AI agent.

## Step 1: record every current DNS record

Do this before anything else, because it is the undo. In the xneelo control panel, open the DNS settings for `athenium.co.za` and copy every record into a table with these columns:

| Type | Name | Value | Time-to-live | What it is for |
|---|---|---|---|---|

Include the two website records, the mail record (MX), SPF (a TXT record) and every verification record. Note the current time-to-live of each website record, because Step 3 depends on it. Save the table as `ATH_Website_DNSRecords_T142_v0_1.md` in 02. Website Content. It holds no passwords, so it is safe to save.

Done when a second person could rebuild the zone from the table.

## Step 2: add the domain in Vercel

1. In Vercel, open the project, then Settings, then Domains.
2. Add `athenium.co.za` and `www.athenium.co.za`.
3. Make the bare address `athenium.co.za` the main one, and set `www.athenium.co.za` to redirect to it. The Redirect Map expects this (rows 1 and 2 of the Redirect Map, in the Content Workbook v0_4).
4. Vercel shows the DNS records it wants for each name. Copy those values exactly as Vercel shows them, and add them to the table from Step 1 as the new values. Do not add them at xneelo yet.
5. Vercel will show the domains as waiting for DNS. That is the expected state.

Done when both domains are listed in Vercel and the new values are noted. Vercel redirects http to https by itself once the certificate is issued.

## Step 3: lower the time-to-live

The time-to-live decides how long other networks keep the old answer. The old value must expire before the switch, otherwise some visitors keep reaching the old site for hours.

1. In xneelo, set the time-to-live on the two website records to 300 seconds (5 minutes). Change nothing else on them.
2. Confirm xneelo shows 300.
3. Wait at least one full old time-to-live before the switch. If the old value was 4 hours, wait 4 hours. If it was 24 hours, wait a day.

The launch plan does this by 8 December. Doing it sooner is harmless and lets the switch happen earlier if Francois brings the go decision forward.

Done when xneelo shows 300 seconds on both records and the old value has run out.

## Step 4: pre-switch checks on the test site

On `https://website-plum-chi-79.vercel.app/`:

- Every row of the Redirect Map that applies returns the right 301 (issues 45 and 48).
- Every enquiry form sends a test enquiry to the chosen mailbox (T139, issue 42).
- The sitemap and robots file open.
- No unapproved claim or client name is on any page.

Francois records the go decision (T021).

## Step 5: launch day

Start before 09:00 so the team can watch all day.

1. Change the two website records at xneelo to the Vercel values from Step 2. Change nothing else.
2. In Vercel, wait for both domains to show as valid and the certificate as issued.
3. Check the address resolves to Vercel, from a command prompt:
   - `nslookup athenium.co.za`
   - `nslookup www.athenium.co.za`
4. Check both addresses over https and the two redirects:
   - `curl -I https://athenium.co.za` returns 200.
   - `curl -I https://www.athenium.co.za` returns a redirect to `https://athenium.co.za`.
   - `curl -I http://athenium.co.za` returns a redirect to `https://athenium.co.za`.
5. Open five old addresses from the Redirect Map and confirm each reaches the right new page. Example: `curl -I https://athenium.co.za/newsroom/` ends at `/insights`.
6. Send one test enquiry through each form.
7. Send an email to and from an `athenium.co.za` mailbox to prove mail still flows in both directions.
8. Post the result in the team chat.

Old WordPress addresses that no redirect covers will return the new 404 page. That is expected.

## Undo

Undo if any of these holds and cannot be fixed within one hour: the site does not load for visitors, enquiry forms fail, company email is affected, or a page shows content that must not be public. Francois decides and Slade carries it out.

1. In xneelo, set the two website records back to the values saved in Step 1.
2. If email is affected, restore the mail, SPF and verification records from the same table.
3. With the 5 minute time-to-live, most visitors see the old site again within an hour.
4. Tell the team in the chat, fix the problem on the test site, and agree a new launch date with Francois.

A problem with one page does not need an undo. Fix or unpublish that page.

## After launch

- Keep the old xneelo hosting until hypercare ends on 23 December (T151). Cancelling it is a commercial decision for Claire Kleyn.
- On 11 December check every old address (T147), submit the sitemap to Google (T148) and post on LinkedIn (T149).
- Set the time-to-live back to its normal value once the site has been stable for a week.

## Open points

1. The Vercel Pro plan cost needs Claire Kleyn. The plan must be in place before the domain is added for launch.
2. The old time-to-live value is not recorded yet. It sets how early Step 3 must happen.
3. The two PDF addresses (Redirect Map rows 28 and 29) will live in `web/public`, with the old upload addresses redirected to them (decided 3 December 2026). The final PDF files are still needed from Johan van Zyl or Francois. Until they are in place the old upload addresses break when WordPress goes offline.
4. The site uses addresses without a trailing slash (decided 3 December 2026). An old address that ends in a slash takes two hops, a 308 to the slash-less address and then the 301 to the new page. This is accepted.
