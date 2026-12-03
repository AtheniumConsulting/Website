import type { Metadata } from "next";
import { ProductPage, type ProductCopy } from "@/components/product-page";

// Issue 79. Copy from Web Pages / Products / ATH_WebPage_WSRaaS_v0_1.md (T071), as written.
export const metadata: Metadata = {
  title: "WSRaaS: real-time wet stock reconciliation from Athenium",
  description:
    "WSRaaS reconciles your wet stock in real time across the whole Tank-to-Bank chain, so losses become visible as they happen.",
};

const copy: ProductCopy = {
  title: "WSRaaS",
  productName: "Wet Stock Reconciliation as a Service (WSRaaS)",
  headline: "Every litre accounted for, from terminal to till.",
  pitch:
    "WSRaaS reconciles your wet stock in real time across the whole Tank-to-Bank chain, so losses become visible as they happen.",
  button: "Book a WSRaaS assessment",
  heroAlt: "Illustration of a forecourt showing how WSRaaS follows fuel from delivery to sale",
  problem: {
    heading: "Losses hide where your data does not meet",
    paragraphs: [
      "Downstream fuel operators lose margin to theft, leaks and shrinkage. The cause is rarely a single failure. System data, tank telemetry and delivery data sit in separate places and never meet.",
      "So reconciliation is done by hand, slowly and after the fact. By the time a variance shows up at month end, the litres are long gone and the compliance risk is already on the books.",
    ],
  },
  features: {
    heading: "One reconciliation for every litre",
    items: [
      {
        title: "Real-time reconciliation",
        description:
          "Nets theoretical stock from your SAP transactions against actual tank gauge, meter and dispensed readings as the data arrives.",
        icon: "pulse",
      },
      {
        title: "Tank-to-Bank coverage",
        description:
          "Follows every litre from the terminal through distribution to the forecourt and the C-store.",
        icon: "route",
      },
      {
        title: "Modular by design",
        description:
          "Four modules: Sell-in, Dispensed, Sell-through and Reconciliation. Start with one and add the rest when you are ready.",
        icon: "modules",
      },
      {
        title: "Deploy where you need it",
        description:
          "Runs on your infrastructure, on Athenium's, or across both, to meet your residency and control requirements.",
        icon: "servers",
      },
      {
        title: "Connects to your systems",
        description:
          "Integrates with SAP ECC, SAP S/4HANA and the GVR forecourt suite through APIs.",
        icon: "plug",
      },
      {
        title: "Managed for you",
        description:
          "Delivered as a managed service, so you avoid a development project and the capital outlay that comes with it.",
        icon: "shield",
      },
    ],
  },
  cleanCore: {
    heading: "Built beside SAP, never inside it",
    paragraphs: [
      "WSRaaS runs side by side with SAP on SAP Business Technology Platform (SAP BTP) and Azure, and never modifies the SAP core. Your upgrades stay simple.",
      "It is Athenium's own code, built on open standards. The backend runs on any database, the front end uses standard SAP Fiori, and the hosting can move with you.",
    ],
  },
  readers: [
    {
      reader: "Operations Director",
      benefit: "Every litre accounted for, so losses are visible and margin is protected.",
    },
    {
      reader: "Finance",
      benefit: "A managed service, with no development project and no capital outlay.",
    },
    {
      reader: "IT and SAP architects",
      benefit:
        "Clean integration with SAP S/4HANA and ECC, enterprise security, and nothing added to the core.",
    },
    {
      reader: "Wet stock controllers",
      benefit: "Automated, real-time reconciliation instead of month-end spreadsheets.",
    },
  ],
  // The copy file marks the evidence tags (Delivered, Delivered) as editor only, so none show on the page.
  // The site counts (253 point of sale sites and 27 DOMS sites) are shown on the owner's instruction of 3 December 2026. The client has not yet
  // agreed (T014). Francois decides whether they stay or come off before the release. Remove them from the first item if they come off.
  proof: {
    heading: "Live today, built to enterprise standards",
    items: [
      {
        text: "Live in production with a major downstream fuel retailer, across 253 forecourt point of sale sites and 27 DOMS sites, reconciling real forecourt data.",
      },
      {
        text: "A documented enterprise architecture: role-based access, encryption in transit and at rest, full audit logging, and separate development, test and production environments.",
      },
    ],
  },
  closing: {
    line: "See what WSRaaS would show on your forecourts.",
    button: "Book a WSRaaS assessment",
  },
  heroLottie: "wsraas-hero",
  motion: { proofUnderline: true },
};

export default function WsraasPage() {
  return <ProductPage copy={copy} />;
}
