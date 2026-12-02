import Link from "next/link";
import type { ReactNode } from "react";
import "./home-page.css";

// Sections for the Home page, built from the Home wireframe and the Web Pages preview.
// Every class carries the home- prefix, so none can clash with site.css.
// Other pages reuse the bands, cards, buttons and the proof strip by passing their own copy.

export type Tone = "light" | "off" | "dark";

export function Band({
  tone,
  id,
  labelledBy,
  className = "",
  children,
}: {
  tone: Tone;
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`home-band home-${tone} ${className}`.trim()}>
      <div className="home-wrap">{children}</div>
    </section>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

// A button. The primary button is gold. The secondary button is dark, for light bands.
export function HomeButton({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "secondary";
  children: ReactNode;
}) {
  const className = `home-btn home-btn-${variant}`;
  if (href.startsWith("#")) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="home-eyebrow">{children}</p>;
}

export function Hero({
  eyebrow,
  headline,
  supportingLine,
  button,
  buttonHref,
}: {
  eyebrow: string;
  headline: string;
  supportingLine: string;
  button: string;
  buttonHref: string;
}) {
  return (
    <Band tone="dark" className="home-hero" labelledBy="home-hero-title">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 id="home-hero-title" className="home-h1">
        {headline}
      </h1>
      <p className="home-lede">{supportingLine}</p>
      <HomeButton href={buttonHref} variant="primary">
        {button}
      </HomeButton>
    </Band>
  );
}

// Proof strip. The evidence tag is editor only, so it is not part of the props or the page.
export function ProofStrip({ items }: { items: string[] }) {
  return (
    <Band tone="off" className="home-proofband">
      <ul className="home-grid home-proof">
        {items.map((text) => (
          <li key={text} className="home-item">
            {text}
          </li>
        ))}
      </ul>
    </Band>
  );
}

export function SectionHead({
  id,
  eyebrow,
  heading,
}: {
  id: string;
  eyebrow?: string;
  heading: string;
}) {
  return (
    <>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="home-h2">
        {heading}
      </h2>
    </>
  );
}

const icons = {
  swap: (
    <>
      <path d="m16 3 4 4-4 4" />
      <path d="M20 7H4" />
      <path d="m8 21-4-4 4-4" />
      <path d="M4 17h16" />
    </>
  ),
  extend: (
    <path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />
  ),
  run: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m4.93 4.93 4.24 4.24" />
      <path d="m14.83 9.17 4.24-4.24" />
      <path d="m14.83 14.83 4.24 4.24" />
      <path d="m9.17 14.83-4.24 4.24" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
};

export type CardIcon = keyof typeof icons;

export type LinkCard = {
  title: string;
  description: string;
  href: string;
  icon?: CardIcon;
  linkLabel: string;
};

export function LinkCards({ cards }: { cards: LinkCard[] }) {
  return (
    <div className="home-grid">
      {cards.map((card) => (
        <Link key={card.href} href={card.href} className="home-card home-card-link">
          {card.icon ? (
            <span className="home-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                {icons[card.icon]}
              </svg>
            </span>
          ) : null}
          <h3 className="home-h3">{card.title}</h3>
          <p>{card.description}</p>
          <span className="home-link">
            {card.linkLabel}
            <ArrowIcon />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function WhyBlock({
  id,
  eyebrow,
  heading,
  paragraphs,
}: {
  id: string;
  eyebrow?: string;
  heading: string;
  paragraphs: string[];
}) {
  return (
    <div className="home-narrow">
      <SectionHead id={id} eyebrow={eyebrow} heading={heading} />
      {paragraphs.map((text) => (
        <p key={text} className="home-body">
          {text}
        </p>
      ))}
    </div>
  );
}

export type ArticleCard = {
  title: string;
  meta: string;
  excerpt: string;
  href: string;
  readLabel: string;
};

// Article cards, in the order the Insights page preview uses: image area, meta line, title, excerpt, read link.
// The grid has two columns, because there are two articles at launch.
export function ArticleCards({ cards }: { cards: ArticleCard[] }) {
  return (
    <div className="home-grid home-grid-2">
      {cards.map((card) => (
        <Link key={card.title} href={card.href} className="home-card home-card-link">
          <div className="home-image" aria-hidden="true" />
          <div className="home-meta">{card.meta}</div>
          <h3 className="home-h3">{card.title}</h3>
          <p>{card.excerpt}</p>
          <span className="home-link">
            {card.readLabel}
            <ArrowIcon />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="home-textlink" href={href}>
      {children}
      <ArrowIcon />
    </Link>
  );
}

export function ClosingBand({
  id,
  line,
  button,
  buttonHref,
}: {
  id: string;
  line: string;
  button: string;
  buttonHref: string;
}) {
  return (
    <Band tone="dark" className="home-closing" labelledBy={id}>
      <h2 id={id} className="home-h2">
        {line}
      </h2>
      <HomeButton href={buttonHref} variant="primary">
        {button}
      </HomeButton>
    </Band>
  );
}
