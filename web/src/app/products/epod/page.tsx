import type { Metadata } from "next";
import { ProductPage, type ProductCopy } from "@/components/product-page";

// Issue 80. Copy from Web Pages / Products / ATH_WebPage_ePOD_v0_1.md (T072), as written.
export const metadata: Metadata = {
  title: "ePOD: electronic proof of delivery for SAP from Athenium",
  description:
    "ePOD takes your drivers from dispatch to signed proof of delivery in one app, and sends that proof straight into SAP.",
};

const copy: ProductCopy = {
  title: "ePOD",
  productName: "Electronic Proof of Delivery (ePOD)",
  headline: "Every delivery, from dispatch to signature, connected to SAP.",
  pitch:
    "ePOD takes your drivers from dispatch to signed proof of delivery in one app, and sends that proof straight into SAP.",
  button: "Request a demo",
  heroAlt: "The ePOD dispatcher dashboard on a laptop beside the driver app on a phone",
  problem: {
    heading: "Deliveries end on paper, and invoices wait",
    paragraphs: [
      "When proof of delivery lives on paper, dispatchers lose sight of a load once the truck leaves. Signed delivery notes travel back slowly, and each one must be captured in SAP by hand.",
      "That delay holds up invoicing and opens the door to disputes over what was delivered, when and in what quantity.",
    ],
  },
  features: {
    heading: "One app, from the depot to the customer's signature",
    items: [
      {
        title: "Dispatch to sign-off in one app",
        description:
          "Takes the driver from dispatch to signed proof of delivery, and shows the right screens for each type of delivery.",
        icon: "clipboard",
      },
      {
        title: "Three views of every delivery",
        description:
          "A dispatcher dashboard, a driver app and a customer portal, so everyone involved can follow the delivery.",
        icon: "devices",
      },
      {
        title: "Live tracking",
        description:
          "GPS tracking with geofenced arrival and departure events, so dispatchers know where every load is.",
        icon: "pin",
      },
      {
        title: "Meter readings by photo",
        description:
          "Drivers photograph the truck meter before and after offloading. Where the truck has a totaliser, the app reads the figure from the photo automatically.",
        icon: "camera",
      },
      {
        title: "Sign-on-glass proof",
        description:
          "The receiver signs on the driver's device, and the proof of delivery is captured digitally.",
        icon: "pen",
      },
      {
        title: "Connected to your systems",
        description:
          "Integrates tightly with SAP S/4HANA and SAP ECC, and connects to other ERPs and logistics providers through custom connectors.",
        icon: "plug",
      },
    ],
    // The copy file gives each feature in development a short label in place of a Roadmap pill.
    // The evidence tag (Roadmap) is editor only, so it does not show on the page.
    inDevelopment: {
      heading: "In development",
      items: [
        {
          title: "Palletised and general freight",
          description: "Screens for palletised and general freight deliveries, in the same app.",
          label: "Multi-load support",
          icon: "package",
        },
        {
          title: "Tank tag matching",
          description:
            "Matches each delivery to the right underground tank by its tag, to prevent cross-product contamination.",
          label: "Forecourt integration",
          icon: "scan",
        },
        {
          title: "AI trip sequencing",
          description: "Uses AI to plan the order of drops on each trip.",
          label: "AI routing",
          icon: "sparkles",
        },
      ],
    },
  },
  cleanCore: {
    heading: "Your SAP core stays clean",
    paragraphs: [
      "ePOD runs side by side with SAP on SAP Business Technology Platform (SAP BTP) and never modifies the SAP core.",
      "You get a digital delivery process without adding custom code to your ERP, so your upgrades stay simple.",
    ],
  },
  readers: [
    {
      reader: "Operations Director",
      benefit: "Live control of every delivery, from dispatch to signature.",
    },
    {
      reader: "Finance",
      benefit: "Proof of delivery that can trigger invoicing automatically, so cash can move faster.",
    },
    {
      reader: "IT and SAP architects",
      benefit:
        "Event-driven integration with SAP S/4HANA and SAP ECC, and nothing added to the core.",
    },
    {
      reader: "Drivers and receivers",
      benefit: "One simple app to check, deliver and sign.",
    },
  ],
  // The copy file leaves the Proof section out, because ePOD has no client deployment yet. It renders no band.
  closing: {
    line: "See ePOD run a fuel delivery from dispatch to signature.",
    button: "Request a demo",
  },
  heroLottie: "epod-hero",
  motion: { statusTrack: true },
};

export default function EpodPage() {
  return <ProductPage copy={copy} />;
}
