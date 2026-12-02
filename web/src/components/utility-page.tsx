import Link from "next/link";
import { stagger } from "@/lib/reveal";
import { PageEffects, RevealEffects } from "./page-effects";
import "./hub-page.css";
import "./utility-page.css";

// The utility page layout. About, Credentials, Careers and the legal pages supply only their copy.
// It is built from the hub page styles (hub-page.css), so it carries the same hero, bands, headings,
// gold-topped cards, arrow links and closing band as the Products overview. A section of text only sits in
// a narrow centred column with the paragraphs stacked, as the Home preview sets its Why Athenium section.
// Only the narrow column, the tag and the link tap target live in utility-page.css.
// A body section is a heading followed by blocks. A block is a paragraph, a list, proof items or a link,
// so a longer page (such as a legal page) uses the same layout with more sections and blocks.

export type EvidenceTag = "Delivered" | "Projected" | "Roadmap";

export type UtilityBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: { lead?: string; text: string }[] }
  // A tag shows only when the copy asks for it. Leave it out where the tag is editor only.
  | { type: "proof"; items: { text: string; tag?: EvidenceTag }[] }
  | { type: "link"; label: string; href: string };

export type UtilitySection = {
  // Optional small label above the heading, as the Home preview sets its section labels.
  eyebrow?: string;
  heading: string;
  blocks: UtilityBlock[];
};

export type UtilityCopy = {
  // The page name appears in the breadcrumb and as the hero eyebrow.
  pageName: string;
  headline: string;
  introduction?: string;
  sections: UtilitySection[];
  closing: { line: string; button: string };
  // The ripple behind the closing button, as on Home. About uses it. The legal pages do not.
  closingRipple?: boolean;
};

// Runs of paragraphs sit together, stacked one below the other.
type Group = { kind: "paragraphs"; texts: string[] } | { kind: "block"; block: Exclude<UtilityBlock, { type: "paragraph" }> };

function group(blocks: UtilityBlock[]): Group[] {
  const out: Group[] = [];
  for (const block of blocks) {
    if (block.type === "paragraph") {
      const last = out[out.length - 1];
      if (last && last.kind === "paragraphs") last.texts.push(block.text);
      else out.push({ kind: "paragraphs", texts: [block.text] });
    } else {
      out.push({ kind: "block", block });
    }
  }
  return out;
}

function Tag({ tag }: { tag?: EvidenceTag }) {
  return tag ? <span className={`ut-tag ut-tag-${tag.toLowerCase()}`}>{tag}</span> : null;
}

function Content({ item }: { item: Group }) {
  if (item.kind === "paragraphs") {
    return (
      <div className="ut-text">
        {item.texts.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    );
  }
  const block = item.block;
  switch (block.type) {
    case "list":
      return (
        <ul className="hub-grid">
          {block.items.map((entry, n) => (
            <li key={entry.text} data-reveal style={stagger(n)}>
              <div className="hub-card">
                {entry.lead ? <h3>{entry.lead}</h3> : null}
                <p className="hub-desc">{entry.text}</p>
              </div>
            </li>
          ))}
        </ul>
      );
    case "proof":
      return (
        <ul className="hub-grid">
          {block.items.map((entry, n) => (
            <li key={entry.text} data-reveal style={stagger(n)}>
              <div className="hub-card">
                <p className="hub-desc">{entry.text}</p>
                <Tag tag={entry.tag} />
              </div>
            </li>
          ))}
        </ul>
      );
    case "link":
      return (
        <p className="ut-linkrow">
          <Link className="ut-link hub-link" href={block.href}>
            {block.label} <span aria-hidden="true">&rarr;</span>
          </Link>
        </p>
      );
  }
}

export function UtilityPage({ copy }: { copy: UtilityCopy }) {
  return (
    <main id="main" className="hub-page ut-page">
      <section className="hub-dark hub-hero">
        <div className="hub-wrap">
          <nav className="hub-crumb" aria-label="Breadcrumb">
            <span>
              <Link href="/">Home</Link>
              <span aria-hidden="true"> / </span>
            </span>
            <span aria-current="page">{copy.pageName}</span>
          </nav>
          <p className="hub-eyebrow hub-eyebrow--dark">{copy.pageName}</p>
          <h1>{copy.headline}</h1>
          {copy.introduction ? <p className="hub-lede">{copy.introduction}</p> : null}
        </div>
      </section>

      {copy.sections.map((section, i) => (
        <section className={i % 2 === 0 ? "hub-band" : "hub-band hub-band--off"} key={section.heading}>
          <div className={section.blocks.every((b) => b.type === "paragraph") ? "hub-wrap ut-narrow" : "hub-wrap"}>
            <div className="hub-group">
              {section.eyebrow ? <p className="hub-eyebrow hub-eyebrow--light">{section.eyebrow}</p> : null}
              <h2>{section.heading}</h2>
              {group(section.blocks).map((item, j) => (
                <Content item={item} key={j} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="hub-dark hub-cta">
        <div className="hub-wrap">
          <h2>{copy.closing.line}</h2>
          <p>
            {copy.closingRipple ? (
              <span className="hub-ctawrap">
                <span className="lot lot-ripple" data-lot="ripple" aria-hidden="true"></span>
                <a className="hub-btn" href="#contact">
                  {copy.closing.button}
                </a>
              </span>
            ) : (
              <a className="hub-btn" href="#contact">
                {copy.closing.button}
              </a>
            )}
          </p>
        </div>
      </section>
      {copy.closingRipple ? <PageEffects /> : <RevealEffects />}
    </main>
  );
}
