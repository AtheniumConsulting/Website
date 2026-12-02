import type { NextConfig } from "next";
import { redirects } from "./redirects";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return redirects;
  },
  // Article header images come from the Sanity image host.
  images: { remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
