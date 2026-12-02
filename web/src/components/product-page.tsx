import Link from "next/link";
import type { ReactNode } from "react";
import { stagger } from "@/lib/reveal";
import { PageEffects } from "./page-effects";
import "./product-page.css";

// The full product page (page type 3). A product page supplies only its copy.
// Sections follow the product wireframe and the Web Pages preview, in this order:
// hero, problem, features, clean core, readers, proof, closing call to action.

export type IconKey =
  | "pulse"
  | "route"
  | "modules"
  | "servers"
  | "plug"
  | "shield"
  | "clipboard"
  | "devices"
  | "pin"
  | "camera"
  | "pen"
  | "package"
  | "scan"
  | "sparkles"
  | "scansearch"
  | "wrench"
  | "lightbulb"
  | "usercheck"
  | "scroll"
  | "lock";

export type EvidenceTag = "Delivered" | "Projected" | "Roadmap";

export type ProductCopy = {
  // Page fields
  title: string;
  // Hero
  productName: string;
  headline: string;
  pitch: string;
  button: string;
  heroAlt: string;
  // The problem
  problem: { heading: string; paragraphs: string[] };
  // What it does. A product may add features in development, shown under a divider in the same band,
  // each with the short label the copy file gives it in place of an evidence tag.
  features: {
    heading: string;
    items: { title: string; description: string; icon: IconKey; seal?: boolean }[];
    inDevelopment?: {
      heading: string;
      items: { title: string; description: string; label: string; icon: IconKey }[];
    };
  };
  // Clean core
  cleanCore: { heading: string; paragraphs: string[] };
  // What each reader cares about
  readers: { reader: string; benefit: string }[];
  // Proof. Leave it out where the copy file leaves the section out, and the band does not render.
  // Pass a tag only where the copy file says the tag shows on the page.
  proof?: { heading: string; items: { text: string; tag?: EvidenceTag }[] };
  // Closing call to action
  closing: { line: string; button: string };
  // Optional motion from design Option 9. Each part reuses a layer that Home already uses.
  // hero: what moves inside the dashed box. cleanCoreScan: the scan line behind the clean core band.
  // statusTrack: the progress track above the features. proofUnderline: a gold line that draws under each proof item.
  // A feature with seal set draws the seal once in place of its icon.
  motion?: {
    hero?: "beam" | "signature" | "flow";
    cleanCoreScan?: boolean;
    statusTrack?: boolean;
    proofUnderline?: boolean;
  };
};

const icons: Record<IconKey, ReactNode> = {
  pulse: <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />,
  route: (
    <>
      <circle cx="6" cy="19" r="3" />
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
      <circle cx="18" cy="5" r="3" />
    </>
  ),
  modules: (
    <>
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3" />
    </>
  ),
  servers: (
    <>
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </>
  ),
  plug: (
    <>
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
    </>
  ),
  shield: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  clipboard: (
    <>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </>
  ),
  devices: (
    <>
      <path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" />
      <path d="M10 19v-3.96 3.15" />
      <path d="M7 19h5" />
      <rect width="6" height="10" x="16" y="12" rx="2" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  camera: (
    <>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </>
  ),
  pen: (
    <>
      <path d="M12 20h9" />
      <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
    </>
  ),
  package: (
    <>
      <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
      <path d="M12 22V12" />
      <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" />
      <path d="m7.5 4.27 9 5.15" />
    </>
  ),
  scan: (
    <>
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path d="M7 12h10" />
    </>
  ),
  sparkles: (
    <>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
      <path d="M4 17v2" />
      <path d="M5 18H3" />
    </>
  ),
  scansearch: (
    <>
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <circle cx="12" cy="12" r="3" />
      <path d="m16 16-1.9-1.9" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  lightbulb: (
    <>
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </>
  ),
  usercheck: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <polyline points="16 11 18 13 22 9" />
    </>
  ),
  scroll: (
    <>
      <path d="M15 12h-5" />
      <path d="M15 8h-5" />
      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
      <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
    </>
  ),
  lock: (
    <>
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
};

function Icon({ name, seal }: { name: IconKey; seal?: boolean }) {
  if (seal) {
    return (
      <span className="pp-icon pp-icon--seal" aria-hidden="true">
        <span className="lot pp-seal" data-lot="seal" data-lot-loop="false"></span>
      </span>
    );
  }
  return (
    <span className="pp-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
      </svg>
    </span>
  );
}

export function ProductPage({ copy }: { copy: ProductCopy }) {
  return (
    <main id="main" className="pp-page">
      <section className="pp-band pp-hero pp-dark dk">
        <div className="pp-wrap pp-split">
          <div>
            <nav aria-label="Breadcrumb">
              <p className="pp-crumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/products">Products</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{copy.title}</span>
              </p>
            </nav>
            <p className="pp-eyebrow">{copy.productName}</p>
            <h1 className="pp-h1">{copy.headline}</h1>
            <p className="pp-lede">{copy.pitch}</p>
            <a className="pp-btn" href="#contact">{copy.button}</a>
          </div>
          {/* The dashed placeholder with visible alt text stays until the T047 illustration arrives. */}
          <div className="pp-placeholder" role="img" aria-label={copy.heroAlt}>
            {copy.motion?.hero === "beam" ? <span className="lot lot-beam" data-lot="beam" aria-hidden="true"></span> : null}
            {copy.motion?.hero === "signature" ? (
              <svg className="pp-sign" viewBox="0 0 200 60" aria-hidden="true">
                <path
                  pathLength={1}
                  d="M10 42 C 20 8, 32 8, 29 38 S 42 52, 54 28 C 60 12, 66 30, 64 40 S 80 48, 92 30 S 106 18, 110 38 C 114 54, 128 46, 134 30 S 152 18, 162 34 L 190 30"
                />
              </svg>
            ) : null}
            {copy.motion?.hero === "flow" ? (
              <svg className="pp-flow" viewBox="0 0 200 8" aria-hidden="true">
                <line x1="4" y1="4" x2="196" y2="4" />
              </svg>
            ) : null}
            <span aria-hidden="true">{copy.heroAlt}</span>
          </div>
        </div>
      </section>

      <section className="pp-band pp-light">
        <div className="pp-wrap pp-narrow">
          <p className="pp-eyebrow">The problem</p>
          <h2 className="pp-h2">{copy.problem.heading}</h2>
          {copy.problem.paragraphs.map((p) => (
            <p className="pp-body" key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="pp-band pp-off">
        <div className="pp-wrap">
          <p className="pp-eyebrow">What it does</p>
          <h2 className="pp-h2">{copy.features.heading}</h2>
          {copy.motion?.statusTrack ? <div className="lot lot-track" data-lot="track" aria-hidden="true"></div> : null}
          <div className="pp-grid pp-g3">
            {copy.features.items.map((f, i) => (
              <div className="pp-card" key={f.title} data-reveal style={stagger(i)}>
                <Icon name={f.icon} seal={f.seal} />
                <h3 className="pp-h3">{f.title}</h3>
                <p>{f.description}</p>
              </div>
            ))}
          </div>
          {copy.features.inDevelopment ? (
            <div className="pp-dev">
              <h3 className="pp-h3">{copy.features.inDevelopment.heading}</h3>
              <div className="pp-grid pp-g3">
                {copy.features.inDevelopment.items.map((f, i) => (
                  <div className="pp-card" key={f.title} data-reveal style={stagger(i)}>
                    <Icon name={f.icon} />
                    <h4 className="pp-h3">{f.title}</h4>
                    <p>{f.description}</p>
                    <span className="pp-tag pp-tag-roadmap">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className={copy.motion?.cleanCoreScan ? "pp-band pp-light pp-scanband" : "pp-band pp-light"}>
        {copy.motion?.cleanCoreScan ? <span className="lot lot-scan" data-lot="scan" aria-hidden="true"></span> : null}
        <div className="pp-wrap pp-narrow">
          <p className="pp-eyebrow">Clean core</p>
          <h2 className="pp-h2">{copy.cleanCore.heading}</h2>
          {copy.cleanCore.paragraphs.map((p) => (
            <p className="pp-body" key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="pp-band pp-off">
        <div className="pp-wrap">
          <h2 className="pp-eyebrow">Who it is for</h2>
          <div className="pp-grid pp-tight pp-g4">
            {copy.readers.map((r, i) => (
              <div className="pp-card" key={r.reader} data-reveal style={stagger(i)}>
                <h3 className="pp-h3">{r.reader}</h3>
                <p>{r.benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {copy.proof ? (
        <section className="pp-band pp-light">
          <div className="pp-wrap">
            <p className="pp-eyebrow">Proof</p>
            <h2 className="pp-h2">{copy.proof.heading}</h2>
            <div
              className={`${copy.proof.items.length === 1 ? "pp-grid pp-one" : "pp-grid pp-g2"}${copy.motion?.proofUnderline ? " pp-underline" : ""}`}
            >
              {copy.proof.items.map((item, i) => (
                <div className="pp-item" key={item.text} data-reveal style={stagger(i)}>
                  <p>{item.text}</p>
                  {item.tag ? <span className={`pp-tag pp-tag-${item.tag.toLowerCase()}`}>{item.tag}</span> : null}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="pp-band pp-cta pp-dark dk">
        <div className="pp-wrap">
          <h2 className="pp-h2">{copy.closing.line}</h2>
          <p className="pp-ctabtn">
            <span className="pp-ctawrap">
              <span className="lot lot-ripple" data-lot="ripple" aria-hidden="true"></span>
              <a className="pp-btn" href="#contact">{copy.closing.button}</a>
            </span>
          </p>
        </div>
      </section>
      <PageEffects />
    </main>
  );
}
