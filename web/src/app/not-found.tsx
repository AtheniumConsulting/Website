import type { Metadata } from "next";
import Link from "next/link";
import { PageEffects } from "@/components/page-effects";
import "./state-pages.css";

export const metadata: Metadata = {
  title: "Page not found | Athenium",
};

// The copy is a proposal for the team to approve. The approval sits with Brodie and Francois.
// The Contact link points at the footer anchor until the Contact page exists.
export default function NotFound() {
  return (
    <main id="main">
      <section className="sp-hero">
        <canvas className="net" aria-hidden="true"></canvas>
        <div className="sp-inner">
          <p className="sp-eyebrow">Error 404</p>
          <h1 className="sp-title">This page could not be found.</h1>
          <p className="sp-lede">
            The address may have changed or contain a typing error. Return to the Home page or contact the team.
          </p>
          <div className="sp-actions">
            <Link className="sp-button" href="/">Back to home</Link>
            <Link className="sp-link" href="/contact-us">Contact the team</Link>
          </div>
        </div>
      </section>
      <PageEffects />
    </main>
  );
}
