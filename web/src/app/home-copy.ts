// Home page copy, word for word from ATH_WebPage_Home_v0_1.md (T103, Ready for review, v0.1 of 27 November 2026).
// Approval sits with Francois. Do not reword. If the copy looks wrong, comment on issue 67.
// Page fields, sections 1 to 7 and the Insights titles keep the order of the copy file.

export type SolutionIcon = "swap" | "extend" | "run";

export const homeCopy = {
  // Page fields
  metadata: {
    title: "Athenium: SAP BTP, S/4HANA and managed SAP support",
    description:
      "Athenium builds, extends and runs SAP for Southern Africa's fuel, mining and FMCG value chains, keeping your SAP core clean.",
  },

  // 1. Hero
  hero: {
    eyebrow: "SAP BTP, S/4HANA and managed SAP",
    headline: "SAP BTP that works the way your industry does.",
    supportingLine:
      "Athenium builds, extends and runs SAP for Southern Africa's fuel, mining and FMCG value chains, keeping your SAP core clean.",
    button: "Talk to us",
    // The Contact page does not exist yet, so the button goes to the footer contact anchor.
    buttonHref: "#contact",
  },

  // 2. Proof strip. The evidence tags are editor only and are not shown on the page.
  proof: [
    "Three podium finishes in SAP BTP competitions: 2023, 2024 and 2025.",
    "AOP runs in production at a client and has passed a rigorous enterprise AI governance assessment.",
    "Wet stock reconciliation live in production with a major downstream fuel retailer.",
  ],

  // 3. Service areas
  solutions: {
    eyebrow: "Solutions",
    heading: "From migration to managed support",
    cards: [
      {
        title: "Move to S/4HANA",
        description:
          "We plan and deliver your move to SAP S/4HANA, keeping the core clean so it is ready for what comes next.",
        href: "/move-to-s4hana",
        icon: "swap" as SolutionIcon,
      },
      {
        title: "Extend and Innovate",
        description:
          "Build what standard SAP does not give you on SAP Business Technology Platform (SAP BTP), beside the core and ready for Business AI.",
        href: "/extend-and-innovate",
        icon: "extend" as SolutionIcon,
      },
      {
        title: "Run and Support",
        description:
          "Managed SAP support from first line to expert level, so your systems stay stable and your core stays clean.",
        href: "/run-and-support",
        icon: "run" as SolutionIcon,
      },
    ],
  },

  // 4. Products
  products: {
    eyebrow: "Products",
    heading: "Our own products, built for SAP landscapes",
    cards: [
      {
        title: "AOP",
        description: "A governed AI platform that assesses your SAP core and shows you what to fix.",
        href: "/products/aop",
      },
      {
        title: "WSRaaS",
        description:
          "Real-time wet stock reconciliation across the whole Tank-to-Bank chain, so losses show up as they happen.",
        href: "/products/wsraas",
      },
      {
        title: "ePOD",
        description: "Electronic proof of delivery, from dispatch to signature, connected to SAP.",
        href: "/products/epod",
      },
    ],
    // Link below the cards. The address comes from the page map in docs/PAGE-BUILD.md.
    allLink: { label: "See all products", href: "/products" },
  },

  // 5. Why Athenium
  why: {
    heading: "Connected technologies meet industry expertise",
    paragraphs: [
      "We understand the resource, mining, downstream fuel and FMCG value chains of Southern Africa, and the conditions they operate in.",
      "Our Account Executives come from industry, and they guide leadership teams from the business problem to the right SAP answer. We build B2B applications with tight SAP integration, shaped around how your operations actually work.",
    ],
  },

  // 6. Latest insights. The copy file says "Pulled in automatically. Nothing to write."
  // Sanity is not connected yet, so these are the two launch article titles from
  // ATH_WebPage_Insights_v0_1.md. There are two articles at launch, so the section follows the
  // Insights page preview. Each card links to the Insights page until article pages exist.
  insights: {
    heading: "Latest thinking",
    cards: [
      "Keeping the core clean: how SAP BTP protects your SAP ERP",
      "Joule and Claude are not competitors. The orchestration layer is the product.",
    ],
    cardHref: "/insights",
  },

  // 7. Closing call to action
  closing: {
    line: "Tell us where your SAP landscape needs to go next.",
    button: "Talk to us",
    buttonHref: "#contact",
  },

  // Labels that the Web Pages preview and the wireframe show but the copy file does not contain.
  // They are kept apart so the owner can see them. They are not copy file wording.
  previewOnly: {
    whyEyebrow: "Why Athenium",
    insightsEyebrow: "Insights",
    solutionLinks: ["Explore Move to S/4HANA", "Explore Extend and Innovate", "Explore Run and Support"],
    productLink: "View product",
    allInsights: { label: "All insights", href: "/insights" },
    // From the cards section of ATH_WebPage_Insights_Preview_v0_1.html, in the same order as the titles above.
    // The first card's publish date in the preview is the placeholder "[Publish date]", so it is left out.
    insightsCards: [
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
    readLabel: "Read article",
  },
};
