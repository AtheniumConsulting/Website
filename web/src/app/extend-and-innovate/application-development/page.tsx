import type { Metadata } from "next";
import { ShortServicePage, type ShortServiceCopy } from "@/components/short-service-page";

// Issue 76. Copy from Web Pages / ATH_PageText_ApplicationDevelopment_T091_v0_1.md (T091), as written.
export const metadata: Metadata = {
  title: "Business Process Application Development for SAP",
  description:
    "Custom business applications built on SAP BTP, tightly integrated with SAP and kept off the core. See the Athenium products built this way.",
};

const copy: ShortServiceCopy = {
  serviceName: "Business Process Application Development",
  headline: "Custom business apps that connect tightly to SAP",
  button: "Talk to us",
  text: [
    {
      label: "What it is",
      paragraphs: [
        "Business Process Application Development builds custom applications on SAP Business Technology Platform (SAP BTP). Each one connects tightly to SAP and runs beside the core, so it extends SAP without changing it.",
      ],
    },
    {
      label: "The problem it solves",
      paragraphs: [
        "Standard SAP does not cover every process. Teams fill the gaps with paper, spreadsheets or generic apps that do not connect to SAP, so data is captured by hand and late. Custom code inside the core closes the gap, but slows every upgrade.",
      ],
    },
  ],
  // What we do shows as three plain cards, with the bold lead-in as the card title and the sentence as its text.
  doLabel: "What we do",
  points: [
    {
      lead: "Start from the process",
      text: "We begin with the business process and the SAP data it needs.",
    },
    {
      lead: "Build beside the core",
      text: "We build the application on SAP BTP and integrate it tightly with your SAP system.",
    },
    {
      lead: "Deliver it as a project",
      text: "We deliver the application as a project, with the option of ongoing development capacity afterwards.",
    },
  ],
  // The proof section is left out, as the owner decided for Extend and Innovate on 2 December 2026. The two proof lines stay in the copy file.
  // Here the copy file says the proof carries the weight of the page, so the owner may want it back (see the pull request).
  closing: {
    line: "Tell us which process your people still run on paper or spreadsheets, and we will advise how to build it.",
    button: "Talk to us",
  },
};

export default function ApplicationDevelopmentPage() {
  return <ShortServicePage copy={copy} />;
}
