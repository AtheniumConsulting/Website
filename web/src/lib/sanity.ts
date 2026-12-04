import { createClient } from "@sanity/client";

// Insights articles only. Page copy for every other page lives in the page code.
// The dataset is public for published content, so this client needs no token.
// Tracker task T123, GitHub issue 37.
const client = createClient({
  projectId: "vi3hulky",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
});

export type HeaderImage = { url: string; width: number; height: number; alt?: string };

export type ArticleCard = {
  title: string;
  slug: string;
  standfirst: string;
  author: string;
  publishDate: string;
  readingTime: number;
  headerImage?: HeaderImage;
};

export type ArticleSection = { subheading: string; body: unknown[] };

export type Article = ArticleCard & {
  servicePillar?: string;
  sections: ArticleSection[];
  keyPoint?: string;
  related?: string[];
  ctaLine?: string;
  ctaButton?: string;
  searchTitle: string;
  searchDescription: string;
};

// An article shows on the site only when it is Approved and its claims are not marked Not cleared.
const LIVE = `_type == "article" && approvalStatus == "Approved" && permissionStatus != "Not cleared" && defined(slug.current)`;

export function getArticles(limit?: number): Promise<ArticleCard[]> {
  const slice = limit ? `[0...${Math.floor(limit)}]` : "";
  return client.fetch(
    `*[${LIVE}] | order(publishDate desc) ${slice} {
      title, "slug": slug.current, standfirst, author, publishDate, readingTime,
      "headerImage": headerImage{ "url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, alt }
    }`,
  );
}

export function getArticle(slug: string): Promise<Article | null> {
  return client.fetch(
    `*[${LIVE} && slug.current == $slug][0] {
      title, "slug": slug.current, standfirst, author, publishDate, readingTime,
      "headerImage": headerImage{ "url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, alt },
      servicePillar, sections, keyPoint, related, ctaLine, ctaButton, searchTitle, searchDescription
    }`,
    { slug },
  );
}
