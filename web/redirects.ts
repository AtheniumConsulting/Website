type Redirect = { source: string; destination: string; statusCode: 301 };

// Source: Redirect Map in ATH_WebsiteContent_Workbook_v0_4.xlsx (Lighthouse, 02.Content Library / 02. Website Content), rows 3 to 27.
// Tracker task T131, GitHub issue 45.
//
// Not in this file:
// - Rows 1 and 2 (www to the bare address, and http to https). Vercel does these from the domain settings (issue 63).
// - Rows 21 to 27 (old WordPress page numbers such as /?page_id=1686). They are handled in src/proxy.ts, because a redirect rule here would pass the query on to the new address and loop.
// - Rows 28 and 29 (the PAIA manual and Channel Confirmation PDFs). The new file address is a pending decision.
//
// Sources have no trailing slash. Next.js matches the old address with or without one.
// Destinations have no trailing slash either, so a visitor is sent once and not twice.
// The statusCode is 301, as the workbook records.

const page = (source: string, destination: string): Redirect => ({
  source,
  destination,
  statusCode: 301,
});

export const redirects: Redirect[] = [
  page("/newsroom", "/insights"),
  page("/about-company", "/about"),
  page("/sap-btp", "/extend-and-innovate"),
  page("/analytics", "/extend-and-innovate"),
  page("/s4-hana-migrations", "/move-to-s4hana"),
  page("/keeping-the-core-clean", "/insights/clean-core-whitepaper"),
  page("/project-management-services", "/run-and-support"),
  page("/sap-advisory-services", "/extend-and-innovate/enterprise-architecture"),
  page("/resource-augmentation", "/run-and-support"),
  page("/athenium-services", "/solutions"),
  page("/electronic-data-interchange", "/products"),
  page("/oil-and-gas", "/industries"),
  page("/software-solutions", "/"),
  page("/hardware-systems", "/"),
  page("/cloud-platforms", "/"),
  page("/data-transfer-solutions", "/"),
  page("/sense-respond", "/"),
  page("/digital-operations", "/"),
];
