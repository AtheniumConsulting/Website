import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/sanity";
import { SITE_URL } from "@/lib/site";

// The launch routes. Other people are building these pages, so some routes do not exist yet.
// Each one answers once its page is merged. The legal pages are left out because their routes are not decided yet.
// The Design Authority page (issue 75) is left out while it is blocked on removing client detail from the source slides.
// Add /extend-and-innovate/design-authority back when that page is merged.
const ROUTES = [
  "/",
  "/solutions",
  "/move-to-s4hana",
  "/extend-and-innovate",
  "/run-and-support",
  "/extend-and-innovate/clean-core-assessment",
  "/extend-and-innovate/clean-core-advisory",
  "/extend-and-innovate/enterprise-architecture",
  "/extend-and-innovate/application-development",
  "/products",
  "/products/aop",
  "/products/wsraas",
  "/products/epod",
  "/industries",
  "/insights",
  "/about",
  "/credentials",
  "/contact-us",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // The sitemap must still build when the dataset has no articles or cannot be reached.
  const articles = await getArticles().catch(() => []);

  return [
    ...ROUTES.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` })),
    ...articles.map((a) => ({
      url: `${SITE_URL}/insights/${a.slug}`,
      lastModified: a.publishDate,
    })),
  ];
}
