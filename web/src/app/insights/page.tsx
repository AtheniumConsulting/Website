import type { Metadata } from "next";
import { HubPage, type HubCopy } from "@/components/hub-page";

/*
  Insights hub, issue #83, tracker task T113.
  Copy is loaded as written from Web Pages / ATH_WebPage_Insights_v0_1.md (Ready for review, v0.1, 30 November 2026).
  The filter is left out at launch, as the copy says.

  Interim items until the Insights blog in Sanity feeds the page (issues #35 to #37):
  1. The two cards are static. They carry the two launch article titles from the copy file.
  2. Each card goes to "#" because no article pages exist yet.
  3. The LinkedIn address is unconfirmed (copy note 2), so the link goes to "#".

  Text below that the Web Pages preview shows but the copy file does not contain is kept in previewOnly,
  so the owner can confirm it: the breadcrumb, the meta lines, the excerpts and the read label.
*/

export const metadata: Metadata = {
  title: "Athenium insights on SAP BTP, clean core and governed AI",
  description: "Articles on SAP BTP, clean core and governed AI from the Athenium team.",
};

const previewOnly = {
  crumbs: [{ label: "Home", href: "/" }],
  readLabel: "Read article",
  cards: [
    {
      meta: "3 min read",
      excerpt:
        "SAP ships new capability faster than heavily customised systems can absorb it. Keeping the core clean, with custom work moved to SAP BTP, lets you upgrade more often, with less cost and effort.",
    },
    {
      meta: "20 August 2026 · 5 min read",
      excerpt:
        "Joule or Claude was never the decision. What remains is engineering: under whose authority AI acts, within what scope, and with what evidence.",
    },
  ],
};

const copy: HubCopy = {
  crumbs: previewOnly.crumbs,
  current: "Insights",
  eyebrow: "Insights",
  headline: "Insights from the people who build and run SAP.",
  introduction:
    "Our thinking on SAP BTP, clean core and governed AI, written by the people who do the work. Many of our articles first appear on LinkedIn. Follow Athenium there to read new pieces as they are published.",
  heroLink: {
    label: "Follow Athenium on LinkedIn",
    href: "#",
    newTabNote: "(opens in a new tab)",
  },
  groups: [
    {
      articles: [
        {
          title: "Keeping the core clean: how SAP BTP protects your SAP ERP",
          href: "#",
          meta: previewOnly.cards[0].meta,
          excerpt: previewOnly.cards[0].excerpt,
          readLabel: previewOnly.readLabel,
        },
        {
          title: "Joule and Claude are not competitors. The orchestration layer is the product.",
          href: "#",
          meta: previewOnly.cards[1].meta,
          excerpt: previewOnly.cards[1].excerpt,
          readLabel: previewOnly.readLabel,
        },
      ],
    },
  ],
  cta: {
    line: "Have a question about your SAP landscape?",
    button: "Talk to us",
    href: "#contact",
  },
};

export default function InsightsPage() {
  return <HubPage copy={copy} />;
}
