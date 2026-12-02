import type { Metadata } from "next";
import { UtilityPage, type UtilityCopy } from "@/components/utility-page";

// Issue 86. Copy from Web Pages / ATH_PageText_About_T104_v0_1.md (T104), as written.
// The Page fields and review notes are not shown on the page.
// The credentials section follows the owner's decision of 2 December 2026: it uses the credentials from the Credentials page copy
// (ATH_WebPage_Credentials_v0_1.md) in place of the three proof items in the About copy file, and its heading is renamed to match.
// The first two card lines are new wording, written on 2 December 2026 at the owner's request from the bold items on the Credentials page
// (the years, and the partner names), with the detail left to that page. The B-BBEE line is the Credentials copy as written. They need approval.
// The SAP partnership is left out, as that copy does. Every credential is still to be confirmed with Francois, per that file's notes.
// The section labels above each heading (Who we are, Our approach, Why Athenium, Credentials) are new wording,
// added at the owner's request on 2 December 2026 to match the Home preview. The copy file has no labels. They need approval.
export const metadata: Metadata = {
  title: "About Athenium: Technology Applied Wisely in Africa",
  description:
    "Athenium is a South African technology services company. Our Account Executives come from industry and guide leaders to SAP decisions that hold.",
};

const copy: UtilityCopy = {
  pageName: "About",
  headline: "Technology applied wisely to Africa's resource industries",
  introduction:
    "Athenium is a South African technology services company. We help resource, mining, downstream fuel and FMCG businesses move, extend and run SAP with calm, experienced judgement.",
  sections: [
    {
      eyebrow: "Who we are",
      heading: "Our story",
      blocks: [
        {
          type: "paragraph",
          text: "Athenium exists for one purpose: the liberation of Africa's resources through the wise application of technology. An entrepreneur with a blue-chip technology background built the company around a simple belief. Technology should help people, machines and variable costs work together, so that a value chain stays competitive and sustainable.",
        },
        {
          type: "paragraph",
          text: "We call ourselves techno-sages. That means experienced, pragmatic and stoic. We look for solutions that work without fuss, and we take ownership of the outcome. We learn the hard lessons first, in our own projects and products, so that you do not have to.",
        },
      ],
    },
    {
      eyebrow: "Our approach",
      heading: "How we work",
      blocks: [
        {
          type: "list",
          items: [
            {
              lead: "Make the complex simple.",
              text: "Enterprise technology is a maze. Our job is to chart a clear route through it.",
            },
            {
              lead: "Take no shortcuts.",
              text: "We do the thorough work now, because it costs less than repairing a shortcut later.",
            },
            {
              lead: "Act as owners.",
              text: "Athenium is a company of owners. We treat your outcome as our own.",
            },
          ],
        },
      ],
    },
    {
      eyebrow: "Why Athenium",
      heading: "Why clients choose us",
      blocks: [
        {
          type: "paragraph",
          text: "Our Account Executives come from industry. They know your value chain, speak your language and guide your leadership team toward the technology decision that fits your business, even when another option would be easier to sell.",
        },
        {
          type: "paragraph",
          text: "Behind them sits deep SAP expertise. We move organisations to SAP S/4HANA, extend SAP on SAP Business Technology Platform, and run SAP estates for the long term. We also build our own products on SAP, so we know what it takes to keep a core clean.",
        },
      ],
    },
    {
      eyebrow: "Credentials",
      heading: "Recognition, partnerships and accreditation",
      blocks: [
        {
          type: "list",
          items: [
            {
              lead: "Three podium finishes in SAP BTP competitions",
              text: "Athenium finished on the podium in 2023, 2024 and 2025.",
            },
            {
              lead: "Who we work with",
              text: "Athenium works with Microsoft, AFSUG and Anthropic.",
            },
            {
              lead: "Level 2 B-BBEE contributor",
              text: "Athenium holds Level 2 Broad-Based Black Economic Empowerment (B-BBEE) status.",
            },
          ],
        },
        { type: "link", label: "See all credentials", href: "/credentials" },
      ],
    },
  ],
  closing: {
    line: "Tell us where your value chain feels heavy, and we will show you where technology can help.",
    button: "Talk to us",
  },
  closingRipple: true,
};

export default function AboutPage() {
  return <UtilityPage copy={copy} />;
}
