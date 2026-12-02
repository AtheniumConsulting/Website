import type { Metadata } from "next";
import { HubPage, type HubCopy } from "@/components/hub-page";

/*
  Products overview, issue #78, tracker task T110.
  Copy is loaded as written from Web Pages / Products / #ATH_WebPage_Products_v0_1.md (Ready for review, v0.1, 30 November 2026).
  The filter is not used. Release is gated on the team's approval of the copy.
  The three products that are not available yet show as normal cards that are not links, with no grey and no pill
  (Slade's suggestion, 2 December 2026). The copy file marks them "Not yet available", and that text is no longer shown.
*/

export const metadata: Metadata = {
  title: "Products built by Athenium, beside SAP",
  description:
    "Athenium builds its own products on SAP BTP for fuel, mining and FMCG value chains. Each one runs beside SAP and keeps your core clean.",
};

const copy: HubCopy = {
  crumbs: [{ label: "Home", href: "/" }],
  current: "Products",
  eyebrow: "Products",
  headline: "Products built by Athenium, beside SAP.",
  introduction:
    "We build our own products on SAP Business Technology Platform (SAP BTP) for fuel, mining and FMCG value chains. Each one runs beside SAP and keeps your core clean.",
  groups: [
    {
      eyebrow: "Available now",
      heading: "Ready to see in action",
      cards: [
        {
          title: "AOP",
          subtitle: "Athenium Orchestration Platform",
          description: "A governed AI platform that assesses your SAP core and shows you what to fix.",
          href: "/products/aop",
          linkLabel: "View product",
        },
        {
          title: "WSRaaS",
          subtitle: "Wet Stock Reconciliation as a Service",
          description:
            "Real-time wet stock reconciliation across the whole Tank-to-Bank chain, so losses show up as they happen.",
          href: "/products/wsraas",
          linkLabel: "View product",
        },
        {
          title: "ePOD",
          subtitle: "Electronic Proof of Delivery",
          description: "Electronic proof of delivery, from dispatch to signature, connected to SAP.",
          href: "/products/epod",
          linkLabel: "View product",
        },
      ],
    },
    {
      cards: [
        {
          title: "Field Asset Management",
          description:
            "One searchable record of every physical asset, with locations, movements and QR code scanning in the field.",
          plain: true,
        },
        {
          title: "Sophia Weighbridge",
          description:
            "Tracks each vehicle through the weighbridge, from weigh-in to weigh-out, and records every step against the SAP delivery.",
          plain: true,
        },
        {
          title: "Mobile Arrivals",
          description: "Mobile check-in for vehicles arriving at a terminal, with document scanning.",
          plain: true,
        },
      ],
    },
  ],
  cta: {
    line: "Need something we have not listed? Tell us what you need.",
    button: "Talk to us",
    href: "#contact",
  },
};

export default function ProductsPage() {
  return <HubPage copy={copy} />;
}
