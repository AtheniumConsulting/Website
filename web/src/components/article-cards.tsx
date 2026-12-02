import Link from "next/link";
import "./article-cards.css";

/*
  Article cards, in the order the Insights page preview uses: image area, meta line, title, excerpt, read link.
  Built under issue #83 for the Insights hub. Written so the Home page (issue #67) can import the same component
  in place of its own copy, which keeps the two sets of cards identical.
  A neutral block stands in for the article image until the Insights blog feeds real images.
*/

export type ArticleCardProps = {
  title: string;
  href: string;
  meta?: string;
  excerpt?: string;
  readLabel: string;
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function ArticleCards({ cards }: { cards: ArticleCardProps[] }) {
  return (
    <ul className="ac-grid">
      {cards.map((card) => (
        <li key={card.title}>
          <Link href={card.href} className="ac-card">
            <div className="ac-image" aria-hidden="true" />
            {card.meta ? <div className="ac-meta">{card.meta}</div> : null}
            <h3 className="ac-title">{card.title}</h3>
            {card.excerpt ? <p>{card.excerpt}</p> : null}
            <span className="ac-link">
              {card.readLabel}
              <ArrowIcon />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
