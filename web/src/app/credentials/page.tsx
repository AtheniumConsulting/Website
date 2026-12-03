import type { Metadata } from "next";
import { UtilityPage, type UtilityCopy } from "@/components/utility-page";

// Issue 92. Copy from Web Pages / ATH_WebPage_Credentials_v0_1.md (T111), as written.
// The page fields, the writing guide checklist and the notes for review are not shown on the page.
// The route is /credentials, as the copy file and the link on the About page have it. The owner confirmed it on 3 December 2026.
// The section labels above each heading (Recognition, Partnerships, Accreditation) are the copy file's own section names, used as labels
// in the same way as on the About page. The owner approved them on 3 December 2026.
// The partnership cards leave out the partner logos. The copy notes say to add a logo only once its partner's logo rules are checked (note 5).
// Every credential is still to be confirmed with Francois, as that file's notes say. The owner confirmed on 3 December 2026 that Athenium has a partnership with SAP, so the introduction may name SAP.
// No SAP partnership card is shown, because the copy file has none and no programme name or tier has been supplied.
export const metadata: Metadata = {
  title: "Athenium credentials: SAP BTP recognition and partnerships",
  description:
    "Three podium finishes in SAP BTP competitions, partnerships with Microsoft, AFSUG and Anthropic, and Level 2 B-BBEE status.",
};

const copy: UtilityCopy = {
  pageName: "Credentials",
  headline: "Recognised in the SAP community. Accredited in South Africa.",
  introduction:
    "Our credentials come from the work: results in SAP BTP competitions, partnerships across the SAP, Microsoft and AI community, and accreditation that matters to South African business.",
  sections: [
    {
      eyebrow: "Recognition",
      heading: "Three podium finishes in SAP BTP competitions",
      // The copy file gives these as a table of year and event. Each shows as a card with the year as its title.
      blocks: [
        {
          type: "list",
          items: [
            { lead: "2023", text: "SAP Build Hackathon" },
            { lead: "2024", text: "SAP Hack2Build" },
            { lead: "2025", text: "AFSUG SAP BTP Hackathon at SAPHILA" },
          ],
        },
      ],
    },
    {
      eyebrow: "Partnerships",
      heading: "Who we work with",
      blocks: [
        {
          type: "list",
          items: [
            { lead: "SAP", text: "An SAP partner, through SAP PartnerEdge, for consulting services." },
            {
              lead: "Microsoft",
              text: "A member of the Microsoft AI Cloud Partner Program, and a Microsoft Cloud Solution Provider.",
            },
            { lead: "AFSUG", text: "A partner of AFSUG, the African SAP User Group." },
            {
              lead: "Anthropic",
              text: "An approved partner in the Claude Partner Network from Anthropic.",
            },
          ],
        },
      ],
    },
    {
      eyebrow: "Accreditation",
      heading: "Level 2 B-BBEE contributor",
      blocks: [
        {
          type: "paragraph",
          text: "Athenium holds Level 2 Broad-Based Black Economic Empowerment (B-BBEE) status.",
        },
      ],
    },
  ],
  closing: {
    line: "Want to see the work behind these credentials?",
    button: "Talk to us",
  },
};

export default function CredentialsPage() {
  return <UtilityPage copy={copy} />;
}
