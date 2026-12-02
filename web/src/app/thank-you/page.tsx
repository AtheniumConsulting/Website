import type { Metadata } from "next";
import Link from "next/link";
import { FocusOnArrival } from "@/components/focus-on-arrival";
import { PageEffects } from "@/components/page-effects";
import "../state-pages.css";

export const metadata: Metadata = {
  title: "Thank you | Athenium",
  robots: { index: false, follow: false },
};

// The copy is a proposal for the team to approve. The approval sits with Brodie and Francois.
export default function ThankYou() {
  return (
    <main id="main">
      <section className="sp-hero">
        <canvas className="net" aria-hidden="true"></canvas>
        <div className="sp-inner">
          <span className="lot sp-seal" data-lot="seal" data-lot-loop="false" aria-hidden="true"></span>
          <p className="sp-eyebrow">Message received</p>
          <h1 className="sp-title" id="thanks-title" tabIndex={-1}>Thank you. We have your message.</h1>
          <p className="sp-lede">
            A member of the Athenium team will read it and reply to you by email.
          </p>
          <div className="sp-actions">
            <Link className="sp-button" href="/">Back to home</Link>
          </div>
        </div>
      </section>
      <FocusOnArrival targetId="thanks-title" />
      <PageEffects />
    </main>
  );
}
