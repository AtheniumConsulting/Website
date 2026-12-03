import type { Metadata } from "next";
import { FullServicePage, type FullServiceCopy } from "@/components/full-service-page";

// Issue 72. Copy from Web Pages / ATH_PageText_CleanCoreAssessment_T084_v0_1.md (T084), as written.
export const metadata: Metadata = {
  title: "Clean Core Assessment for SAP Custom Code",
  description:
    "A 19-step assessment of your custom SAP code. Get a compliance verdict, a migration risk rating and a sequenced plan for what to fix first.",
};

const copy: FullServiceCopy = {
  serviceName: "Clean Core Assessment",
  headline: "Know exactly how clean your SAP core is",
  pitch:
    "A 19-step assessment of your custom SAP code that ends in a clear verdict and a sequenced plan for what to fix first.",
  button: "Book a Clean Core Assessment",
  challenge: {
    heading: "Custom code is the hidden cost of every SAP upgrade",
    paragraphs: [
      "Years of custom ABAP (Advanced Business Application Programming) code in SAP ERP Central Component (SAP ECC) and SAP S/4HANA build up technical debt. That debt makes upgrades slow, costly and risky, and it blocks the move to SAP Business AI.",
      "Most organisations have no independent, evidence-based view of how clean their core is. They cannot tell a real blocker from housekeeping, or know what to fix first.",
    ],
  },
  // The four numbered steps show as numbered cards, with the bold lead-in as the card title. The numbering is the copy file's own.
  how: {
    heading: "Eleven SAP checks, eight Athenium steps, one verdict",
    intro: [
      "SAP's tool produces findings. Our consultants turn them into conclusions. The A to D clean core model is SAP's. The assessment, the judgement and the advice are ours.",
    ],
    steps: [
      {
        lead: "Run 11 SAP standard checks",
        text: "SAP's ABAP Test Cockpit checks code quality, performance, released API use, enhancement technology, security and S/4HANA readiness.",
      },
      {
        lead: "Apply two configured checks",
        text: "We set the naming standard and a repeatable check variant, so every review is measured the same way.",
      },
      {
        lead: "Apply six proprietary steps",
        text: "Our consultants score compliance, review flagged code, analyse Core Data Services (CDS) view adoption, rate migration risk and classify each extension A to D.",
      },
      {
        lead: "Turn findings into a roadmap",
        text: "Each item is sorted into immediate, next cycle or S/4HANA prerequisite, with priority, effort and responsible role.",
      },
    ],
    after: [
      "For SAP ECC and for SAP S/4HANA below the 2023 release, we run SAP's clean core checks remotely through a central ATC instance on SAP Business Technology Platform (SAP BTP). This is the method SAP recommends.",
    ],
  },
  get: {
    heading: "What you get",
    items: [
      "A compliance verdict, with a rating for each program.",
      "A migration risk rating that separates current defects from SAP HANA only items.",
      "Every finding classified by severity, by platform and against SAP's A to D model.",
      "A sequenced roadmap with priority, effort and responsible role.",
      "Independent SAP findings, interpreted by our consultants.",
    ],
  },
  // The proof section is left out, as the owner decided for Extend and Innovate on 2 December 2026. The two proof lines stay in the copy file.
  relatedProducts: [{ name: "AOP", href: "/products/aop" }],
  closing: {
    line: "Find out how clean your core is, and what to fix first.",
    button: "Book a Clean Core Assessment",
  },
};

export default function CleanCoreAssessmentPage() {
  return <FullServicePage copy={copy} />;
}
