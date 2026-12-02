// The public address of the site. Set NEXT_PUBLIC_SITE_URL to override it, for example on a preview.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://athenium.co.za"
).replace(/\/+$/, "");
