import type { Metadata } from "next";
import { ShortServicePage, type ShortServiceCopy } from "@/components/short-service-page";

// Issue 74. Copy from Web Pages / ATH_PageText_EnterpriseArchitecture_T088_v0_1.md (T088), as written.
export const metadata: Metadata = {
  title: "Enterprise Architecture and Advisory by Athenium",
  description:
    "Align IT with the business. Athenium builds your business capability model, design authority and enterprise architecture function. Talk to us.",
};

const copy: ShortServiceCopy = {
  serviceName: "Enterprise Architecture and Advisory",
  headline: "Align IT with the business through one clear architecture",
  button: "Talk to us",
  text: [
    {
      label: "What it is",
      paragraphs: [
        "Enterprise Architecture and Advisory combines business capability and enterprise architecture. A capability model describes what your organisation must do. Enterprise architecture links it to the applications, data, integrations and infrastructure that deliver it, so IT and business concerns stay aligned.",
      ],
    },
    {
      label: "The problem it solves",
      paragraphs: [
        "IT and the business drift apart. Applications and data multiply without a shared view of what the organisation needs them to do. Decisions get made project by project, spend grows, and leaders cannot see the whole picture.",
      ],
    },
  ],
  // What we do shows as three plain cards, with the bold lead-in as the card title and the sentence as its text.
  doLabel: "What we do",
  points: [
    {
      lead: "A capability model",
      text: "We build a business capability model that describes what the organisation does, whatever its structure, processes or people.",
    },
    {
      lead: "Governance and controls",
      text: "We set up business and technical design authorities, with the policies and procedures that keep spend in check.",
    },
    {
      lead: "An EA function",
      text: "We help you establish an Enterprise Architecture (EA) department with its foundations and tooling, then develop detailed capability architectures.",
    },
  ],
  // The proof section is left out because the copy file has no proof item yet (review note 2).
  closing: {
    line: "Tell us how your IT and business teams work together today, and we will advise where to start.",
    button: "Talk to us",
  },
};

export default function EnterpriseArchitecturePage() {
  return <ShortServicePage copy={copy} />;
}
