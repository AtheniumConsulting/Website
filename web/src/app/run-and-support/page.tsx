import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { getArticles } from "@/lib/sanity";
import { ServiceAreaPage, type ServiceAreaCopy } from "@/components/service-area-page";

// Issue 71. Copy from Web Pages / ATH_PageText_RunAndSupport_T109_v0_1.md (T109), as written.
// The search title adds the brand after a pipe, as the Extend and Innovate page does.
export const metadata: Metadata = {
  title: "Managed SAP Services That Keep Your Core Clean | Athenium",
  description:
    "Managed SAP support from first call to final fix. Co-source with your team or outsource fully, with a core that stays clean as we fix.",
};

const copy: ServiceAreaCopy = {
  title: "Run and Support",
  headline: "Run SAP with a team that keeps your core clean",
  supportingLine:
    "Managed SAP services from first call to final fix, with a service desk, service levels you can measure and a core that stays clean.",
  button: "Talk to us about managed SAP services",
  // The copy file names no diagram, so the hero shows text only.
  challenge: {
    heading: "Running SAP in house ties up scarce skills",
    paragraphs: [
      "Daily support takes scarce SAP skills away from improvement. Calls queue, knowledge sits with a few people, and keeping the system healthy competes with making it better.",
      "Quick fixes make it worse. Each one that adds custom code to the core makes the next upgrade harder, and the clean core you worked to reach slips away.",
    ],
  },
  // Our approach shows, as on Extend and Innovate, where Slade confirmed on 2 December 2026 that it is fine to show.
  approach: {
    heading: "Support that keeps a clean core clean",
    paragraphs: [
      "We learn your processes first and agree an operations manual. Our management, consulting and service desk streams work together before handover, so support starts with knowledge of your landscape.",
      "Then a remote support hub and service desk handle your incidents, requests, changes and problems. Calls move up through levels L0 to L3 as they need deeper skill. We measure and report on service levels, review them with you, and keep the core clean as we fix.",
    ],
  },
  // The copy file says these four services have no pages of their own, so each is a card with no link.
  services: [
    {
      title: "Remote support hub and service desk",
      description:
        "A remote hub and service desk log and route every incident, request, change and problem, from L0 to L3.",
    },
    {
      title: "Co-sourced support",
      description: "Share SAP support with us. Your team and ours work together on the same landscape.",
    },
    {
      title: "Fully outsourced support",
      description: "Hand day-to-day SAP support to us, from the first call to the final fix.",
    },
    {
      title: "Clean core upkeep",
      description: "We keep the core clean as we fix, so quick fixes do not add custom code to it.",
    },
  ],
  // The proof section is left out, as the owner decided for Extend and Innovate on 2 December 2026. The two proof lines stay in the copy file.
  // Related products and related insights share one label and one grid for now (owner decision, 2 December 2026).
  relatedProducts: [{ name: "WSRaaS", href: "/products/wsraas" }],
  // Related insights come from Sanity (see getRelatedInsights). They show only approved articles and hide when there are none.
  relatedInsights: [],
  closing: {
    line: "Tell us what you run on SAP today, and we will advise which support model fits.",
    button: "Talk to us about managed SAP services",
  },
};

async function getRelatedInsights() {
  "use cache";
  cacheLife("minutes");
  const articles = await getArticles(1);
  return articles.map((a) => ({ title: a.title, href: `/insights/${a.slug}` }));
}

export default async function RunAndSupportPage() {
  const relatedInsights = await getRelatedInsights();
  return <ServiceAreaPage copy={{ ...copy, relatedInsights }} />;
}
