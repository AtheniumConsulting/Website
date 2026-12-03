import type { Metadata } from "next";
import { ShortServicePage, type ShortServiceCopy } from "@/components/short-service-page";

// Issue 73. Copy from Web Pages / ATH_PageText_CleanCoreAdvisory_T085_v0_1.md (T085), as written.
export const metadata: Metadata = {
  title: "Clean Core Advisory for SAP ECC and S/4HANA",
  description:
    "Get your SAP core clean and keep it clean. Athenium assesses your landscape against SAP's six-part Clean Core model and advises what to do next.",
};

const copy: ShortServiceCopy = {
  serviceName: "Clean Core Advisory",
  headline: "Get your SAP core clean, and keep it clean",
  button: "Talk to us",
  text: [
    {
      label: "What it is",
      paragraphs: [
        "Clean Core Advisory helps organisations on SAP ERP Central Component (SAP ECC) and SAP S/4HANA apply SAP's clean core principle. SAP defines the six-part Clean Core model. Our part is the assessment and the advice that turns it into action.",
      ],
    },
    {
      label: "The problem it solves",
      paragraphs: [
        "Custom code and modifications in the core make every upgrade slower, costlier and riskier. Many organisations cannot see how far their core has drifted from standard, so they cannot decide what to keep, what to retire and what to move onto SAP Business Technology Platform (SAP BTP).",
      ],
    },
  ],
  // What we do shows as three plain cards, with the bold lead-in as the card title and the sentence as its text.
  // The copy file introduces them with the line "We advise on three things:". The owner left that line out because it looked odd
  // above the cards (3 December 2026). The three cards carry the content.
  // The card titles are reworded to start with an action, as the Application Development page does (owner decision, 3 December 2026).
  // The copy file has "Where you stand", "What to do about it" and "Your route". The new titles are new wording and need approval.
  doLabel: "What we do",
  points: [
    {
      lead: "Assess where you stand",
      text: "We assess your core against each of SAP's six parts: software stack, extensibility, integrations, data, processes and operations.",
    },
    {
      lead: "Decide what to do about it",
      text: "We advise what to keep, what to return to standard, what to re-platform and what to retire, with the governance that keeps the core clean.",
    },
    {
      lead: "Plan your route",
      text: "We fit the plan to your journey: migration, new implementation, new capability or optimisation of what you run today.",
    },
  ],
  // The proof section is left out, as the owner decided for Extend and Innovate on 2 December 2026. The proof line stays in the copy file.
  closing: {
    line: "Tell us where your core stands today, and we will advise on the next step.",
    button: "Talk to us",
  },
};

export default function CleanCoreAdvisoryPage() {
  return <ShortServicePage copy={copy} />;
}
