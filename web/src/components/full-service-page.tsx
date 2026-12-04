import Link from "next/link";
import { stagger } from "@/lib/reveal";
import { PageEffects } from "./page-effects";
import "./hub-page.css";
import "./service-area-page.css";

// The full service page (page type 4, full). A full service page supplies only its copy.
// It is built from the hub page styles (hub-page.css) and the extras in service-area-page.css, so it matches the service area pages.
// Sections follow the full service wireframe, in this order: hero, the challenge, how we do it, what you get,
// proof when the owner shows it, related products, closing call to action. Bands alternate white and off white from the top.

export type FullServiceCopy = {
  // The service name, shown above the headline.
  serviceName: string;
  headline: string;
  pitch: string;
  button: string;
  challenge: { heading: string; paragraphs: string[] };
  // How we do it: a heading, text before the numbered steps and text after them.
  how: { heading: string; intro: string[]; steps: { lead: string; text: string }[]; after: string[] };
  // What you get. The copy heading is read aloud and the list is shown under a small label.
  get: { heading: string; items: string[] };
  relatedProducts: { name: string; href: string }[];
  closing: { line: string; button: string };
};

export function FullServicePage({ copy }: { copy: FullServiceCopy }) {
  let band = 0;
  const off = () => (band++ % 2 === 1 ? "hub-band hub-band--off" : "hub-band");

  return (
    <main id="main" className="hub-page sa-page">
      <section className="hub-dark hub-hero hub-hero--net">
        <canvas className="net" aria-hidden="true"></canvas>
        <div className="hub-wrap">
          <p className="hub-eyebrow hub-eyebrow--dark">{copy.serviceName}</p>
          <h1>{copy.headline}</h1>
          <p className="hub-lede">{copy.pitch}</p>
          <p className="sa-heroaction">
            <Link className="hub-btn" href="/contact-us">
              {copy.button}
            </Link>
          </p>
        </div>
      </section>

      <section className={off()}>
        <div className="hub-wrap sa-narrow">
          <div className="hub-group">
            <p className="hub-eyebrow hub-eyebrow--light">The challenge</p>
            <h2>{copy.challenge.heading}</h2>
            <div className="sa-text">
              {copy.challenge.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={off()}>
        <div className="hub-wrap">
          <div className="hub-group">
            <p className="hub-eyebrow hub-eyebrow--light">How we do it</p>
            <h2>{copy.how.heading}</h2>
            <div className="sa-text sa-measure">
              {copy.how.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ol className="sa-steps">
              {copy.how.steps.map((step, n) => (
                <li key={step.lead} data-reveal style={stagger(n)}>
                  <div className="hub-card">
                    <h3>{step.lead}</h3>
                    <p className="hub-desc">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="sa-text sa-measure sa-after">
              {copy.how.after.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={off()}>
        <div className="hub-wrap sa-narrow">
          <div className="hub-group">
            <h2 className="hub-sr">{copy.get.heading}</h2>
            <p className="hub-eyebrow hub-eyebrow--light">{copy.get.heading}</p>
            <ul className="sa-list">
              {copy.get.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={off()}>
        <div className="hub-wrap">
          <div className="hub-group">
            <h2 className="hub-sr">Related products</h2>
            <p className="hub-eyebrow hub-eyebrow--light">Related products</p>
            <ul className="hub-grid sa-first">
              {copy.relatedProducts.map((p, n) => (
                <li key={p.name} data-reveal style={stagger(n)}>
                  <Link className="hub-card" href={p.href}>
                    <h3>{p.name}</h3>
                    <span className="hub-link">
                      View product <span aria-hidden="true">&rarr;</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="hub-dark hub-cta">
        <div className="hub-wrap">
          <h2>{copy.closing.line}</h2>
          <p>
            <Link className="hub-btn" href="/contact-us">
              {copy.closing.button}
            </Link>
          </p>
        </div>
      </section>
      <PageEffects />
    </main>
  );
}
