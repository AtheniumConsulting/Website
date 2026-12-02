# Athenium Website

The Athenium Consulting website. Athenium exists for the liberation of Africa's resources through wise application of technology, and this site is where we present that work to the market.

## Status

Reset to basics on 9 November 2026. The previous scaffold and landing page were removed because they were over engineered and the page looked flat. Everything remains in git history, ending at the merge of pull request 23.

On 24 November 2026 a bare Next.js project was added for launch task T118, and an empty Sanity Studio for T120.

On 2 December 2026 the owner chose design Option 9, and an Option 9 build of Home and AOP is on `main`. The owner then set the method: pages are built from their wireframe and the finished page in the Lighthouse Web Pages folder, and Option 9 is applied afterwards as a reviewed polish. Home and AOP are rebuilt under that method. See `docs/PAGE-BUILD.md`. The Studio has one content type, the Insights article, and `web/src/lib/sanity.ts` reads approved articles from it. There are no tests or CI, and they wait until the owner asks for them.

The site must go live by 11 December 2026. Work is tracked in GitHub issues 34 to 64, each titled with its Website Launch Tracker task ID.

## Run it

The Next.js app lives in `web/`. The Sanity Studio lives beside it in `studio/`.

```
cd web
npm install
npm run dev
```

Then open http://localhost:3000.

## Files

- [CLAUDE.md](./CLAUDE.md) holds the working rules.
- [BRAND.md](./BRAND.md) holds the few brand values the site must carry: accent colour and font.
- [LESSONS.md](./LESSONS.md) records what went wrong and what to do differently.
- [docs/](./docs) holds the guardrails, conventions, constraints, design, CI/CD process and architecture.

## Next

Build the remaining pages with their copy in the page code, add the Insights blog in Sanity, then build the enquiry form and the redirects, then test and launch. Francois records the design choice under T064 and gives the go decision under T021. The team keeps authority over the four control points in CLAUDE.md.
