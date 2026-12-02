import type { ReactNode } from "react";
import Link from "next/link";
import { stagger } from "@/lib/reveal";
import { ArticleCards, type ArticleCardProps } from "./article-cards";
import { PageEffects, RevealEffects } from "./page-effects";
import "./hub-page.css";

/*
  Shared hub page layout (page structure type 5).
  Built under issue #78 for the Products overview. The Insights hub (#83) reuses it by passing its own HubCopy.
  A card with an href is a link. A card without one renders greyed out, with its status pill.
  A group can carry articles instead of cards. Articles render with the shared ArticleCards component.
  A page with no groups renders no card band, so the hero runs straight into the closing call to action.
  The hero can carry one link, used by the Insights hub for its LinkedIn link.
*/

export type HubCard = {
  title: string;
  subtitle?: string;
  description: string;
  href?: string;
  linkLabel?: string;
  status?: string;
  // Industries variant (issue #82). A plain card is not a link and is not greyed out. The note sits under the description.
  plain?: boolean;
  note?: ReactNode;
  // Industries variant (issue #82). The rest of a long description, behind a Read more toggle.
  more?: string;
};

export type HubCardGroup = {
  eyebrow?: string;
  heading?: string;
  cards?: HubCard[];
  articles?: ArticleCardProps[];
  // A heading that is read aloud and not shown, for a group with no visible heading.
  hiddenHeading?: string;
};

export type HubHeroLink = {
  label: string;
  href: string;
  // Opens in a new tab. The note is read aloud to screen reader users and is not shown.
  newTabNote?: string;
};

export type HubCopy = {
  crumbs: { label: string; href: string }[];
  current: string;
  eyebrow: string;
  headline: string;
  introduction: string;
  heroLink?: HubHeroLink;
  groups: HubCardGroup[];
  cta: { line: string; button: string; href: string };
  // Industries variant (issue #82). "off" gives the card band the off white background.
  bandTone?: "off";
  // A quiet network canvas behind the hero, as on Home. Used by the Solutions overview.
  heroNetwork?: boolean;
  // A flat Lottie illustration beside the hero text (Industries, issue #82). The name is the file in web/public/lottie.
  // The alt text is read aloud, and the illustration is hidden from screen readers.
  heroLottie?: string;
  heroAlt?: string;
};

function Card({ card, index }: { card: HubCard; index: number }) {
  const body = (
    <>
      <h3>{card.title}</h3>
      {card.subtitle ? <p className="hub-sub">{card.subtitle}</p> : null}
      <p className="hub-desc">{card.description}</p>
      {card.more ? (
        <details className="hub-more">
          <summary>Read more</summary>
          <p className="hub-desc">{card.more}</p>
        </details>
      ) : null}
      {card.note ? <p className="hub-note">{card.note}</p> : null}
      {card.href && card.linkLabel ? (
        <span className="hub-link">
          {card.linkLabel} <span aria-hidden="true">&rarr;</span>
        </span>
      ) : null}
      {card.status ? <span className="hub-pill">{card.status}</span> : null}
    </>
  );

  return (
    <li data-reveal style={stagger(index)}>
      {card.href ? (
        <Link className="hub-card" href={card.href}>
          {body}
        </Link>
      ) : (
        <div className={card.plain ? "hub-card" : "hub-card hub-card--later"}>{body}</div>
      )}
    </li>
  );
}

export function HubPage({ copy }: { copy: HubCopy }) {
  const heroText = (
    <>
      <nav className="hub-crumb" aria-label="Breadcrumb">
        {copy.crumbs.map((c) => (
          <span key={c.href}>
            <Link href={c.href}>{c.label}</Link>
            <span aria-hidden="true"> / </span>
          </span>
        ))}
        <span aria-current="page">{copy.current}</span>
      </nav>
      <p className="hub-eyebrow hub-eyebrow--dark">{copy.eyebrow}</p>
      <h1>{copy.headline}</h1>
      <p className="hub-lede">{copy.introduction}</p>
      {copy.heroLink ? (
        <p className="hub-herolink">
          <a href={copy.heroLink.href} target="_blank" rel="noopener noreferrer">
            {copy.heroLink.label}
            <span aria-hidden="true"> &rarr;</span>
            {copy.heroLink.newTabNote ? <span className="hub-sr"> {copy.heroLink.newTabNote}</span> : null}
          </a>
        </p>
      ) : null}
    </>
  );

  return (
    <main id="main" className="hub-page">
      <section className={copy.heroNetwork ? "hub-dark hub-hero hub-hero--net" : "hub-dark hub-hero"}>
        {copy.heroNetwork ? <canvas className="net" aria-hidden="true"></canvas> : null}
        {copy.heroLottie ? (
          <div className="hub-wrap hub-split">
            <div>{heroText}</div>
            <div className="hub-heroart" role="img" aria-label={copy.heroAlt}>
              <span className="lot hub-herolot" data-lot={copy.heroLottie} aria-hidden="true"></span>
            </div>
          </div>
        ) : (
          <div className="hub-wrap">{heroText}</div>
        )}
      </section>

      {copy.groups.length > 0 ? (
      <section className={copy.bandTone === "off" ? "hub-band hub-band--off" : "hub-band"}>
        <div className="hub-wrap">
          {copy.groups.map((group, i) => (
            <div className="hub-group" key={group.heading ?? i}>
              {group.eyebrow ? <p className="hub-eyebrow hub-eyebrow--light">{group.eyebrow}</p> : null}
              {group.heading ? <h2>{group.heading}</h2> : null}
              {group.hiddenHeading ? <h2 className="hub-sr">{group.hiddenHeading}</h2> : null}
              {group.articles ? (
                <ArticleCards cards={group.articles} />
              ) : (
                <ul className="hub-grid">
                  {(group.cards ?? []).map((card, n) => (
                    <Card card={card} index={n} key={card.title} />
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
      ) : null}

      <section className="hub-dark hub-cta">
        <div className="hub-wrap">
          <h2>{copy.cta.line}</h2>
          <p>
            <a className="hub-btn" href={copy.cta.href}>
              {copy.cta.button}
            </a>
          </p>
        </div>
      </section>
      {copy.heroNetwork || copy.heroLottie ? <PageEffects /> : <RevealEffects />}
    </main>
  );
}
