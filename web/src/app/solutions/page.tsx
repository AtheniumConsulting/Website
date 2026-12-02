import type { Metadata } from "next";
import { HubPage, type HubCopy } from "@/components/hub-page";

/*
  Solutions overview, issue #68, tracker task T105.
  Copy is loaded as written from Web Pages / ATH_PageText_Solutions_T105_v0_1.md (Page fields: Ready for review, v0.1, 27 November 2026).
  The filter is not used. The review notes in that file are not displayed. Release is gated on the team's approval of the copy.
  The card descriptions are the fallback text the copy file supplies. The links go to pages that other issues build.
  Owner decisions, 2 December 2026: the "Solutions" hero label is added (new wording, not in the copy file),
  the section label and heading are added (also new wording), and the Products card is left out so that only the three pillars show. The copy file still lists four cards and needs updating.
*/

export const metadata: Metadata = {
  title: "SAP Solutions: Move, Extend and Run on a Clean Core",
  description:
    "Athenium moves, extends and runs SAP for oil and gas, mining and FMCG. Choose your service area and keep the SAP core clean.",
};

const copy: HubCopy = {
  crumbs: [{ label: "Home", href: "/" }],
  current: "Solutions",
  eyebrow: "Solutions",
  headline: "Move, extend and run SAP on a clean core",
  introduction:
    "Athenium works with oil and gas, mining and FMCG businesses across the SAP lifecycle. All our work follows one principle: keep the SAP core clean, so upgrades stay simple and new technology, including Business AI, can build on it. Choose the area that matches where you are today.",
  groups: [
    {
      eyebrow: "Service areas",
      heading: "Choose your starting point",
      cards: [
        {
          title: "Move to S/4HANA",
          description:
            "Move to SAP S/4HANA on a clear route, starting with a readiness assessment and a clean core as the design principle.",
          href: "/move-to-s4hana",
          linkLabel: "Explore Move to S/4HANA",
        },
        {
          title: "Extend and Innovate",
          description:
            "Keep extensions off the core. Build them on SAP Business Technology Platform (SAP BTP) and make your estate ready for Business AI.",
          href: "/extend-and-innovate",
          linkLabel: "Explore Extend and Innovate",
        },
        {
          title: "Run and Support",
          description:
            "Managed SAP services that keep a clean core clean, with service levels you can measure and a team that knows your landscape.",
          href: "/run-and-support",
          linkLabel: "Explore Run and Support",
        },
      ],
    },
  ],
  cta: {
    line: "Tell us where your SAP estate stands today, and we will point you to the right route.",
    button: "Talk to us",
    href: "#contact",
  },
  heroNetwork: true,
};

export default function SolutionsPage() {
  return <HubPage copy={copy} />;
}
