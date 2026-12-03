import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { getArticles } from "@/lib/sanity";
import { ServiceAreaPage, type ServiceAreaCopy } from "@/components/service-area-page";

// Issue 70. Copy from Web Pages / ATH_PageText_ExtendAndInnovate_T106_v0_1.md (T106), as written.
export const metadata: Metadata = {
  title: "Extend SAP on BTP Without Touching the Core | Athenium",
  description:
    "Keep the SAP core clean and build on SAP BTP. Athenium assesses your core, governs your architecture and builds extensions ready for Business AI.",
};

const copy: ServiceAreaCopy = {
  title: "Extend and Innovate",
  headline: "Extend SAP without touching the core",
  supportingLine:
    "Build on SAP Business Technology Platform, keep the core clean, and make your estate ready for Business AI.",
  button: "Book a Clean Core Assessment",
  // The diagram is drawn from the approach copy. The alt text restates its line "move extensions onto SAP Business Technology Platform
  // (SAP BTP), where they connect to the core without changing it".
  heroLottie: "extend-and-innovate",
  heroAlt: "Extensions on SAP Business Technology Platform connect to a clean SAP core without changing it.",
  challenge: {
    heading: "Extensions built into the core slow every upgrade",
    paragraphs: [
      "Custom code and modifications inside the SAP core make every upgrade slower, costlier and riskier. Many organisations cannot see how far their core has drifted from standard, and new demand keeps arriving.",
      "Without a shared architecture and a clear design authority, each new extension adds cost and complexity. The estate then struggles to take on SAP Business AI.",
    ],
  },
  // Our approach shows on the page. The owner wondered whether it gives away how Athenium works, and Slade confirmed on 2 December 2026 that it is fine.
  approach: {
    heading: "Keep the core standard and extend around it",
    paragraphs: [
      "We start by measuring how clean your core is. Then we move extensions onto SAP Business Technology Platform (SAP BTP), where they connect to the core without changing it.",
      "Governance keeps it that way. A clear architecture, a design authority and the capacity to build what the business needs next let you extend with confidence.",
    ],
  },
  // BTP Enterprise Architecture, ABAP and BTP Factory, EDI Integration and Licensing Advisory have no page at launch (issues 77 and 81,
  // decision T001), so they show as normal cards that are not links, with no grey and no pill (Slade's suggestion, 2 December 2026).
  // Solution and Technical Design Authority is a plain card too while its page (issue 75) is blocked (owner decision, 3 December 2026).
  // Add its link back when that page is merged.
  // Link addresses come from the page list (T054). The pages behind them are built under their own issues.
  services: [
    {
      title: "Clean Core Assessment",
      description:
        "A 19-step assessment of your custom SAP code that ends in a clear verdict and a sequenced plan for what to fix first.",
      linkLabel: "View Clean Core Assessment",
      href: "/extend-and-innovate/clean-core-assessment",
    },
    {
      title: "Clean Core Advisory",
      description:
        "Advice on getting your SAP core clean and keeping it clean, using SAP's six-part clean core model.",
      linkLabel: "View Clean Core Advisory",
      href: "/extend-and-innovate/clean-core-advisory",
    },
    {
      title: "Enterprise Architecture and Advisory",
      description:
        "Enterprise architecture and business capability advice that links what the business must do to the technology that delivers it.",
      linkLabel: "View Enterprise Architecture",
      href: "/extend-and-innovate/enterprise-architecture",
    },
    {
      title: "BTP Enterprise Architecture",
      description:
        "Govern your SAP BTP landscape before you scale it, with a capability model, a design authority and an architecture function.",
    },
    {
      title: "Solution and Technical Design Authority",
      description:
        "Design authority across the scope of your programme, so solution and technical decisions stay consistent.",
    },
    {
      title: "ABAP and BTP Factory",
      description: "On-demand ABAP and SAP BTP development capacity, delivered as a managed service.",
    },
    {
      title: "Application Development",
      description: "Custom business process applications built on SAP BTP and tightly integrated with SAP.",
      linkLabel: "View Application Development",
      href: "/extend-and-innovate/application-development",
    },
    {
      title: "EDI Integration",
      description: "Functional and technical EDI and business-to-business integration for your SAP landscape.",
    },
    {
      title: "Licensing Advisory",
      description: "Advice on SAP and SAP BTP licensing and consumption, with a cost model.",
    },
  ],
  // The proof section is removed from this page at the owner's request (2 December 2026). The three proof lines stay in the copy file.
  // Related products and related insights share one label, "Related products and insights" (new wording, joining the two copy labels),
  // and one grid for now, because there is little to show in each.
  // The owner wants them back as two separate sections once there is enough information (2 December 2026).
  // Related products: the copy file lists AOP and EDI Bulk Fuels Exchange. EDI is left out for now because its page does not exist at launch (issue 81).
  relatedProducts: [
    { name: "AOP", href: "/products/aop" },
  ],
  // Related insights come from Sanity at request time (see getRelatedInsights below), so this list starts empty.
  // The insights cards show only approved articles and are hidden when there are none (owner decision, 3 December 2026).
  relatedInsights: [],
  closing: {
    line: "Find out how clean your SAP core is, and where to extend next.",
    button: "Book a Clean Core Assessment",
  },
};

async function getRelatedInsights() {
  "use cache";
  cacheLife("minutes");
  const articles = await getArticles(1);
  return articles.map((a) => ({ title: a.title, href: `/insights/${a.slug}` }));
}

export default async function ExtendAndInnovatePage() {
  const relatedInsights = await getRelatedInsights();
  return <ServiceAreaPage copy={{ ...copy, relatedInsights }} />;
}
