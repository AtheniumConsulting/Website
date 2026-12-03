import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { getArticles } from "@/lib/sanity";
import { ServiceAreaPage, type ServiceAreaCopy } from "@/components/service-area-page";

// Issue 69. Copy from Web Pages / ATH_PageText_MoveToS4HANA_T108_v0_1.md (T108), as written.
// The search title adds the brand after a pipe, as the Extend and Innovate page does.
export const metadata: Metadata = {
  title: "Move to SAP S/4HANA on a Clean Core | Athenium",
  description:
    "Plan your move from SAP ECC to S/4HANA. Athenium starts with a readiness assessment and keeps your core clean, so the new system stays simple to upgrade.",
};

const copy: ServiceAreaCopy = {
  title: "Move to S/4HANA",
  headline: "Move to SAP S/4HANA on a clean core",
  supportingLine:
    "Plan the move from SAP ECC with a readiness assessment first, then reach S/4HANA on a route that keeps your core clean.",
  button: "Book an S/4HANA readiness assessment",
  // The copy file names no diagram, so the hero shows text only.
  challenge: {
    heading: "The 2027 deadline is close and the route is not obvious",
    paragraphs: [
      "SAP has set the end of 2027 for mainstream maintenance of SAP ERP 6.0, with optional extended maintenance to the end of 2030. A move takes careful planning and often many months to deliver.",
      "The choices are hard to weigh. A new implementation, a conversion of your current system and a mix of both each carry different cost and risk. SAP's cloud offerings, RISE with SAP and GROW with SAP, add a further decision. Moving years of custom code into the new system carries the old core's problems across with it.",
    ],
  },
  // Our approach shows, as on Extend and Innovate, where Slade confirmed on 2 December 2026 that it is fine to show.
  approach: {
    heading: "Start with readiness and keep the core clean",
    paragraphs: [
      "We begin with a readiness assessment. It shows where your SAP estate stands and which route fits it. Clean core is the design principle throughout. Custom code stays out of the core and moves onto SAP Business Technology Platform (SAP BTP), so the new system stays simple to upgrade.",
      "From there we manage the journey to go-live, with the architecture, data and testing the move depends on.",
    ],
  },
  // The copy file says these five services have no pages of their own, so each is a card with no link.
  services: [
    {
      title: "S/4 Journey Management",
      description:
        "We manage your journey from SAP ECC to SAP S/4HANA, from the readiness assessment through to go-live.",
    },
    {
      title: "SAP S/4, LeanIX and BTP",
      description:
        "A full SAP S/4HANA implementation, with SAP LeanIX for enterprise architecture and SAP BTP for extensions, designed together.",
    },
    {
      title: "System Consolidation and Carve-Outs",
      description:
        "Bring SAP landscapes together after a merger or acquisition, or separate a business into its own system.",
    },
    {
      title: "System Upgrade and Automated Testing",
      description:
        "Upgrade SAP with automated regression testing, so the checks are repeatable from one release to the next.",
    },
    {
      title: "Large Scale Data Migration",
      description:
        "High-integrity SAP data migration for large volumes of data, so what arrives matches what you sent.",
    },
  ],
  // The proof section is left out, as the owner decided for Extend and Innovate on 2 December 2026. The three proof lines stay in the copy file.
  // Related products and related insights share one label and one grid for now (owner decision, 2 December 2026).
  relatedProducts: [{ name: "AOP", href: "/products/aop" }],
  // Related insights come from Sanity (see getRelatedInsights). They show only approved articles and hide when there are none.
  relatedInsights: [],
  closing: {
    line: "Find out how ready your SAP estate is for S/4HANA, before the 2027 deadline.",
    button: "Book an S/4HANA readiness assessment",
  },
};

async function getRelatedInsights() {
  "use cache";
  cacheLife("minutes");
  const articles = await getArticles(1);
  return articles.map((a) => ({ title: a.title, href: `/insights/${a.slug}` }));
}

export default async function MoveToS4HanaPage() {
  const relatedInsights = await getRelatedInsights();
  return <ServiceAreaPage copy={{ ...copy, relatedInsights }} />;
}
