import { stagger } from "@/lib/reveal";
import { PageEffects } from "./page-effects";
import "./hub-page.css";
import "./service-area-page.css";
import Link from "next/link";

// The short service page (page type 4, short). A short service page supplies only its copy.
// It is built from the hub page styles (hub-page.css) and the narrow text column from service-area-page.css, so it matches
// the service area pages. Sections follow the short page wireframe, in this order: hero, what it is, the problem it solves,
// what we do, proof when there is any, closing call to action. Bands alternate white and off white from the top.
// A section label from the copy file shows as the small eyebrow, and is also read aloud as the section heading.

export type ShortServiceCopy = {
  // The service name, shown above the headline.
  serviceName: string;
  headline: string;
  button: string;
  // What it is and the problem it solves, each as a label and its paragraphs.
  text: { label: string; paragraphs: string[] }[];
  // What we do. Each point has a bold lead-in and a sentence, shown as a plain card that is not a link.
  doLabel: string;
  points: { lead: string; text: string }[];
  closing: { line: string; button: string };
};

export function ShortServicePage({ copy }: { copy: ShortServiceCopy }) {
  let band = 0;
  const off = () => band++ % 2 === 1;

  return (
    <main id="main" className="hub-page sa-page">
      <section className="hub-dark hub-hero hub-hero--net">
        <canvas className="net" aria-hidden="true"></canvas>
        <div className="hub-wrap">
          <p className="hub-eyebrow hub-eyebrow--dark">{copy.serviceName}</p>
          <h1>{copy.headline}</h1>
          <p className="sa-heroaction">
            <Link className="hub-btn" href="/contact-us">
              {copy.button}
            </Link>
          </p>
        </div>
      </section>

      {copy.text.map((section) => (
        <section className={off() ? "hub-band hub-band--off" : "hub-band"} key={section.label}>
          <div className="hub-wrap sa-narrow">
            <div className="hub-group">
              <h2 className="hub-sr">{section.label}</h2>
              <p className="hub-eyebrow hub-eyebrow--light">{section.label}</p>
              <div className="sa-text">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className={off() ? "hub-band hub-band--off" : "hub-band"}>
        <div className="hub-wrap">
          <div className="hub-group">
            <h2 className="hub-sr">{copy.doLabel}</h2>
            <p className="hub-eyebrow hub-eyebrow--light">{copy.doLabel}</p>
            <ul className="hub-grid sa-first">
              {copy.points.map((point, n) => (
                <li key={point.lead} data-reveal style={stagger(n)}>
                  <div className="hub-card">
                    <h3>{point.lead}</h3>
                    <p className="hub-desc">{point.text}</p>
                  </div>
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
