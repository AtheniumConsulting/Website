import type { Metadata } from "next";
import { ContactPage, type ContactCopy } from "@/components/contact-page";

// Issue 87. Copy from Web Pages / ATH_PageText_Contact_T107_v0_1.md (T107), as written.
// The page fields, the consent wording, the field error messages and the review notes are not shown on the page.
// The route is /contact-us, not the /contact in the copy file's Page fields table. The old site serves its contact page at
// /contact-us and the Redirect Map has no row for it, so the address is kept (issue 87: "Same address kept").
// The enquiry form (section 2) is not built yet. Until it is, the page shows the hero, what happens next and the office details.
// The map loads only when the visitor presses Show map (contact-map.tsx), because the cookie banner does not exist yet.
// The office details are the ones on the old site's contact page. The copy file's note 5 says to confirm the address,
// telephone number and email with Francois before launch, and they stay unconfirmed until he does.
export const metadata: Metadata = {
  title: "Contact Athenium: Talk to Us About Your SAP Estate",
  description:
    "Tell Athenium what you are working on. We will point you to the right person to move, extend or run your SAP estate.",
};

const copy: ContactCopy = {
  pageName: "Contact",
  headline: "Talk to us about your SAP estate",
  introduction:
    "Tell us what you are working on and which area is closest. We will point you to the right person, whether you are planning a move, extending SAP or running it today.",
  next: {
    heading: "What happens next",
    body: "We read every message. A member of the Athenium team will reply to you by email.",
  },
  details: {
    heading: "Office details",
    items: [
      { label: "Address", text: "3 Blueberry Road, Honeydew" },
      { label: "Phone", text: "087 283 5996", href: "tel:+27872835996" },
      { label: "Email", text: "info@athenium.co.za", href: "mailto:info@athenium.co.za" },
    ],
  },
  // The map and its two labels are not in the copy file, so the wording is a proposal for the team to approve.
  // The query adds the office park name, which is in the team's email signatures, so Google finds the right building.
  map: {
    query: "Eagle Canyon Office Park, 3 Blueberry Road, Honeydew, Johannesburg",
    title: "Map showing the Athenium office at 3 Blueberry Road, Honeydew",
    showLabel: "Show map",
    linkLabel: "Open in Google Maps",
  },
};

export default function ContactUsPage() {
  return <ContactPage copy={copy} />;
}
