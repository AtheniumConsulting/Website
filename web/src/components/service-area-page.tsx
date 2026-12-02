import Link from "next/link";
import { stagger } from "@/lib/reveal";
import { PageEffects, RevealEffects } from "./page-effects";
import "./hub-page.css";
import "./service-area-page.css";

// The service area page (page type 2). A service area supplies only its copy.
// It is built from the hub page styles (hub-page.css), so it carries the same hero, bands, headings,
// gold-topped cards, arrow links and closing band as the Products overview.
// Sections follow the service area wireframe, in this order: hero, the challenge and our approach side by side (approach optional),
// services, proof (optional), related products, related insights, closing call to action.
// Related products and related insights use the same label, card and link, so they match. They share one label and one grid for now.

export type EvidenceTag = "Delivered" | "Projected" | "Roadmap";

export type ServiceAreaCopy = {
  // Page title, shown last in the breadcrumb
  title: string;
  // Hero
  headline: string;
  supportingLine: string;
  button: string;
  // The hero diagram, a Lottie file in public/lottie. Without it the hero shows text only.
  // heroAlt describes the diagram for a screen reader and comes from the page copy.
  heroLottie?: string;
  heroAlt?: string;
  // The challenge, and our approach when the owner decides to show it
  challenge: { heading: string; paragraphs: string[] };
  approach?: { heading: string; paragraphs: string[] };
  // Services in this area. The link label is the copy file's own label. A service with no page at launch has no href and
  // shows as a normal card that is not a link (Slade's suggestion, 2 December 2026), after the services that have a page.
  services: { title: string; description: string; linkLabel?: string; href?: string }[];
  // Proof, optional. Pass a tag only where the copy file says the tag shows on the page.
  proof?: { text: string; tag?: EvidenceTag }[];
  // Related products, chosen from the product list, and related insights, pulled in automatically
  relatedProducts: { name: string; href: string }[];
  relatedInsights: { title: string; href: string }[];
  // Closing call to action
  closing: { line: string; button: string };
};

function TextSection({
  eyebrow,
  heading,
  paragraphs,
  off,
}: {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  off?: boolean;
}) {
  return (
    <section className={off ? "hub-band hub-band--off" : "hub-band"}>
      <div className="hub-wrap sa-narrow">
        <div className="hub-group">
          <p className="hub-eyebrow hub-eyebrow--light">{eyebrow}</p>
          <h2>{heading}</h2>
          <div className="sa-text">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TextColumn({ eyebrow, heading, paragraphs }: { eyebrow: string; heading: string; paragraphs: string[] }) {
  return (
    <div className="hub-group">
      <p className="hub-eyebrow hub-eyebrow--light">{eyebrow}</p>
      <h2>{heading}</h2>
      <div className="sa-text">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}

function LinkCard({ title, description, label, href, index }: { title: string; description?: string; label: string; href: string; index: number }) {
  return (
    <li data-reveal style={stagger(index)}>
      <Link className="hub-card" href={href}>
        <h3>{title}</h3>
        {description ? <p className="hub-desc">{description}</p> : null}
        <span className="hub-link">
          {label} <span aria-hidden="true">&rarr;</span>
        </span>
      </Link>
    </li>
  );
}

export function ServiceAreaPage({ copy }: { copy: ServiceAreaCopy }) {
  // Bands alternate white and off white from the top, whichever optional sections are present.
  // Services with a page come first. Those without one follow, as cards that are not links, in the order the copy gives them.
  const available = copy.services.filter((s) => s.href && s.linkLabel);
  const comingSoon = copy.services.filter((s) => !(s.href && s.linkLabel));
  let band = 0;
  const off = () => band++ % 2 === 1;

  return (
    <main id="main" className="hub-page sa-page">
      <section className="hub-dark hub-hero">
        <div className={copy.heroLottie ? "hub-wrap sa-herosplit" : "hub-wrap"}>
          <div>
            <nav className="hub-crumb" aria-label="Breadcrumb">
              <span>
                <Link href="/">Home</Link>
                <span aria-hidden="true"> / </span>
              </span>
              <span>
                <Link href="/solutions">Solutions</Link>
                <span aria-hidden="true"> / </span>
              </span>
              <span aria-current="page">{copy.title}</span>
            </nav>
            <p className="hub-eyebrow hub-eyebrow--dark">Solutions</p>
            <h1>{copy.headline}</h1>
            <p className="hub-lede">{copy.supportingLine}</p>
            <p className="sa-heroaction">
              <a className="hub-btn" href="#contact">
                {copy.button}
              </a>
            </p>
          </div>
          {copy.heroLottie ? (
            <div className="sa-heroart" role="img" aria-label={copy.heroAlt}>
              <span className="lot sa-herolot" data-lot={copy.heroLottie} aria-hidden="true"></span>
            </div>
          ) : null}
        </div>
      </section>

      {copy.approach ? (
        <section className={off() ? "hub-band hub-band--off" : "hub-band"}>
          <div className="hub-wrap sa-split">
            <TextColumn eyebrow="The challenge" heading={copy.challenge.heading} paragraphs={copy.challenge.paragraphs} />
            <TextColumn eyebrow="Our approach" heading={copy.approach.heading} paragraphs={copy.approach.paragraphs} />
          </div>
        </section>
      ) : (
        <TextSection eyebrow="The challenge" heading={copy.challenge.heading} paragraphs={copy.challenge.paragraphs} off={off()} />
      )}

      <section className={off() ? "hub-band hub-band--off" : "hub-band"}>
        <div className="hub-wrap">
          <div className="hub-group">
            <p className="hub-eyebrow hub-eyebrow--light">Services</p>
            <ul className="hub-grid sa-first">
              {available.map((s, n) => (
                <LinkCard title={s.title} description={s.description} label={s.linkLabel ?? ""} href={s.href ?? ""} index={n} key={s.title} />
              ))}
              {comingSoon.map((s, n) => (
                <li key={s.title} data-reveal style={stagger(available.length + n)}>
                  <div className="hub-card">
                    <h3>{s.title}</h3>
                    <p className="hub-desc">{s.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {copy.proof && copy.proof.length > 0 ? (
        <section className={off() ? "hub-band hub-band--off" : "hub-band"}>
          <div className="hub-wrap">
            <div className="hub-group">
              <p className="hub-eyebrow hub-eyebrow--light">Proof</p>
              <ul className="hub-grid sa-first">
                {copy.proof.map((item, n) => (
                  <li key={item.text} data-reveal style={stagger(n)}>
                    <div className="hub-card">
                      <p className="hub-desc">{item.text}</p>
                      {item.tag ? <span className={`sa-tag sa-tag-${item.tag.toLowerCase()}`}>{item.tag}</span> : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {/* Related products and related insights share one label and one grid for now, because each has only one or two cards.
          Split them back into two separate sections, as the wireframe has them, once there is enough to show. */}
      <section className={off() ? "hub-band hub-band--off" : "hub-band"}>
        <div className="hub-wrap">
          <div className="hub-group">
            <p className="hub-eyebrow hub-eyebrow--light">Related products and insights</p>
            <ul className="hub-grid sa-first">
              {copy.relatedProducts.map((p, n) => (
                <LinkCard title={p.name} label="View product" href={p.href} index={n} key={p.name} />
              ))}
              {copy.relatedInsights.map((a, n) => (
                <LinkCard title={a.title} label="Read article" href={a.href} index={copy.relatedProducts.length + n} key={a.title} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="hub-dark hub-cta">
        <div className="hub-wrap">
          <h2>{copy.closing.line}</h2>
          <p>
            <a className="hub-btn" href="#contact">
              {copy.closing.button}
            </a>
          </p>
        </div>
      </section>
      {copy.heroLottie ? <PageEffects /> : <RevealEffects />}
    </main>
  );
}
