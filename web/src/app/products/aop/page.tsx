import type { Metadata } from "next";
import { ProductPage, type ProductCopy } from "@/components/product-page";

// Issue 100. Copy from Web Pages / Products / ATH_WebPage_AOP_v0_1.md (T070), as written.
export const metadata: Metadata = {
  title: "AOP: governed AI for SAP Clean Core, from Athenium",
  description: "A governed AI platform that assesses your SAP core and shows you what to fix.",
};

const copy: ProductCopy = {
  title: "AOP",
  productName: "Athenium Orchestration Platform (AOP)",
  headline: "Senior SAP judgement, built into every answer.",
  pitch:
    "AOP is a governed AI platform for SAP teams. It applies Athenium's own SAP methodology to assess your core and show you what to fix.",
  button: "Request an AOP briefing",
  heroAlt: "Illustration of AOP assessing an SAP system and showing what to fix",
  problem: {
    heading: "A clean core is now a prerequisite, and expert time is scarce",
    paragraphs: [
      "Clean Core has moved from best practice to prerequisite. SAP now classifies every custom extension on an A to D scale, and a clean core is the condition for the move to SAP S/4HANA and Business AI.",
      "Generic AI tools give plausible answers with no audit trail and no accountable expert behind them. Meanwhile, the expert work of reviewing code and planning remediation is slow, scarce and hard to keep consistent.",
    ],
  },
  features: {
    heading: "An expert adviser, with governance built in",
    items: [
      {
        title: "Clean Core assessment",
        description:
          "Assesses your custom SAP code with a documented 19-step method, 11 steps of which are SAP's own standard checks.",
        icon: "scansearch",
      },
      {
        title: "Clear remediation guidance",
        description:
          "Classifies every extension on SAP's A to D scale and shows what to fix, and in what order.",
        icon: "wrench",
      },
      {
        title: "Functional and industry advice",
        description:
          "Business process guidance and industry reference data from Athenium's own domain knowledge, where your project needs it.",
        icon: "lightbulb",
      },
      {
        title: "A person signs off",
        description: "Every output passes a human review and sign-off before anyone uses it.",
        icon: "usercheck",
        seal: true,
      },
      {
        title: "Full audit trail",
        description:
          "Every question and answer is logged before the answer returns, so every decision can be traced.",
        icon: "scroll",
      },
      {
        title: "Separate, secure workspaces",
        description:
          "Each client works in its own isolated workspace, with single sign-on and role-based access.",
        icon: "lock",
      },
    ],
  },
  cleanCore: {
    heading: "Advises on your core, never touches it",
    paragraphs: [
      "AOP runs side by side with SAP and never modifies the SAP core. It assesses your core and advises on it.",
      "For SAP ECC and SAP S/4HANA releases before 2023, where SAP's automated clean core checks are not built in, AOP follows SAP's recommended method of running them remotely through SAP Business Technology Platform (SAP BTP).",
    ],
  },
  readers: [
    {
      reader: "CIO and Head of Digital",
      benefit:
        "A governed, defensible route to a clean core, SAP S/4HANA and Business AI, with lower delivery risk.",
    },
    {
      reader: "Procurement and Finance",
      benefit: "A defined assessment as the first step, rather than open-ended consulting spend.",
    },
    {
      reader: "SAP architects and security",
      benefit:
        "Single sign-on, role-based access, isolated workspaces, encryption and a full audit trail.",
    },
    {
      reader: "Consultants and developers",
      benefit: "Fast expert answers, with the Clean Core level shown on every code response.",
    },
  ],
  // The copy file marks the evidence tag (Delivered) as editor only, so none shows on the page.
  proof: {
    heading: "Live in production, governed from day one",
    items: [
      {
        text: "Live in production at a client, where it passed a rigorous enterprise AI governance assessment.",
      },
    ],
  },
  closing: {
    line: "See how AOP would assess your SAP core.",
    button: "Request an AOP briefing",
  },
  heroLottie: "aop-hero",
  motion: { cleanCoreScan: true },
};

export default function AopPage() {
  return <ProductPage copy={copy} />;
}
