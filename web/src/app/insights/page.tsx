import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { HubPage, type HubCardGroup, type HubCopy } from "@/components/hub-page";
import type { ArticleCardProps } from "@/components/article-cards";
import { getArticles } from "@/lib/sanity";

/*
  Insights hub, issue #83, tracker task T113.
  Copy is loaded as written from Web Pages / ATH_WebPage_Insights_v0_1.md (Ready for review, v0.1, 30 November 2026).
  The filter is left out at launch, as the copy says.

  The article cards come from Sanity through getArticles, cached for a few minutes.
  With no approved articles the card band is not rendered, so the page runs from the hero to the closing call to action.
  The LinkedIn address is confirmed by the owner.
*/

export const metadata: Metadata = {
  title: "Athenium insights on SAP BTP, clean core and governed AI",
  description: "Articles on SAP BTP, clean core and governed AI from the Athenium team.",
};

const crumbs = [{ label: "Home", href: "/" }];

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

async function getArticleCards(): Promise<ArticleCardProps[]> {
  "use cache";
  cacheLife("minutes");
  const articles = await getArticles();
  return articles.map((a) => ({
    title: a.title,
    href: `/insights/${a.slug}`,
    meta: `${formatDate(a.publishDate)} · ${a.readingTime} min read`,
    excerpt: a.standfirst,
    readLabel: "Read article",
  }));
}

const copy: HubCopy = {
  crumbs,
  current: "Insights",
  eyebrow: "Insights",
  headline: "Insights from the people who build and run SAP.",
  introduction:
    "Our thinking on SAP BTP, clean core and governed AI, written by the people who do the work. Many of our articles first appear on LinkedIn. Follow Athenium there to read new pieces as they are published.",
  heroLink: {
    label: "Follow Athenium on LinkedIn",
    href: "https://www.linkedin.com/company/athenium-consulting/",
    newTabNote: "(opens in a new tab)",
  },
  groups: [],
  cta: {
    line: "Have a question about your SAP landscape?",
    button: "Talk to us",
    href: "#contact",
  },
};

export default async function InsightsPage() {
  const articles = await getArticleCards();
  const groups: HubCardGroup[] = articles.length > 0 ? [{ hiddenHeading: "Articles", articles }] : [];
  return <HubPage copy={{ ...copy, groups }} />;
}
