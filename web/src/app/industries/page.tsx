import type { Metadata } from "next";
import Link from "next/link";
import { HubPage, type HubCopy } from "@/components/hub-page";

/*
  Industries hub, issue #82, tracker task T112.
  Copy is loaded as written from Web Pages / ATH_PageText_Industries_T112_v0_1.md (v0.1, 1 December 2026, for review by Francois).
  The page has no child cards and no filter, as the copy says. The review notes in that file are not built.
  Page fields that do not display: slug industries, page owner Jamin, approval status Ready for review, last reviewed 1 December 2026,
  industry tags Oil and Gas, Mining and FMCG, share image to be set by design.
  Permission status: page names no client. Experience is described by type of work only.
  Release is gated on the team's approval of the copy.
*/

export const metadata: Metadata = {
  title: "SAP Expertise for Oil and Gas, Mining and FMCG",
  description:
    "Athenium brings SAP expertise to oil and gas, mining and FMCG. See the kind of work we do in each industry, then talk to us about your estate.",
};

// The copy is long for a card. The first sentence shows, and the rest sits behind a Read more toggle.
// Both parts are cut from the same string, so the wording is exactly as written in the copy file.
const lead = (text: string) => text.slice(0, text.indexOf(". ") + 1);
const rest = (text: string) => text.slice(text.indexOf(". ") + 2);

const copy: HubCopy = {
  crumbs: [{ label: "Home", href: "/" }],
  current: "Industries",
  eyebrow: "Industries",
  headline: "SAP expertise for oil and gas, mining and FMCG",
  introduction:
    "Athenium works in three industries, and we know their operations as well as their SAP systems. Each section below shows the kind of work we have done, with no client named. Choose your industry, or talk to us about your own estate.",
  bandTone: "off",
  heroLottie: "industries-hero",
  // The alt text uses only phrases from the copy below. The shared panel stands for SAP, which the copy says each industry depends on.
  heroAlt:
    "The fuel chain from tank to bank, mining assets, fuel and spares, and FMCG delivery to the shelf, each running into SAP.",
  groups: [
    {
      cards: [
        {
          title: "Oil and Gas",
          plain: true,
          description: lead(
            "Our oil and gas work runs across the downstream fuel chain. We have supported and upgraded SAP IS-Oil, and delivered transport and distribution, excise duty and regulatory reporting, and terminal automation. We have built new SAP systems for bulk liquids storage and downstream hydrocarbon management, and advised CIO teams. Our products follow the fuel from tank to bank, including wet stock reconciliation and electronic proof of delivery.",
          ),
          more: rest(
            "Our oil and gas work runs across the downstream fuel chain. We have supported and upgraded SAP IS-Oil, and delivered transport and distribution, excise duty and regulatory reporting, and terminal automation. We have built new SAP systems for bulk liquids storage and downstream hydrocarbon management, and advised CIO teams. Our products follow the fuel from tank to bank, including wet stock reconciliation and electronic proof of delivery.",
          ),
          note: (
            <>
              Related products: <Link href="/products/wsraas">WSRaaS</Link>, <Link href="/products/epod">ePOD</Link>.
            </>
          ),
        },
        {
          title: "Mining",
          plain: true,
          description: lead(
            "Mining operations depend on assets, fuel and spares, and on SAP to account for them. We bring the same SAP and SAP BTP skills to the industry. Our Field Asset Management product tracks assets with location, QR codes and signatures, under role-based access, with a connector to SAP Plant Maintenance. Its first release is live.",
          ),
          more: rest(
            "Mining operations depend on assets, fuel and spares, and on SAP to account for them. We bring the same SAP and SAP BTP skills to the industry. Our Field Asset Management product tracks assets with location, QR codes and signatures, under role-based access, with a connector to SAP Plant Maintenance. Its first release is live.",
          ),
          note: "Related products: none with a page yet.",
        },
        {
          title: "FMCG",
          plain: true,
          description: lead(
            "Our team has worked in FMCG supply chain since 2006, where delivery to the shelf depends on SAP and the systems around it. Our Consumer and Retailer Survey platform is live, with offline mobile capture. For packed goods delivery, we have built an electronic proof of delivery variant that is ready to demonstrate.",
          ),
          more: rest(
            "Our team has worked in FMCG supply chain since 2006, where delivery to the shelf depends on SAP and the systems around it. Our Consumer and Retailer Survey platform is live, with offline mobile capture. For packed goods delivery, we have built an electronic proof of delivery variant that is ready to demonstrate.",
          ),
          note: (
            <>
              Related products: <Link href="/products/epod">ePOD</Link>.
            </>
          ),
        },
      ],
    },
  ],
  cta: {
    line: "Tell us about your industry and your SAP estate, and we will point you to the right person.",
    button: "Talk to us",
    href: "#contact",
  },
};

export default function IndustriesPage() {
  return <HubPage copy={copy} />;
}
