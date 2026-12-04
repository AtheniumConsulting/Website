import Image from "next/image";
import Link from "next/link";
import "./article-cards.css";

/*
  Article cards, in the order the Insights page preview uses: image area, meta line, title, excerpt, read link.
  Built under issue #83 for the Insights hub. Written so the Home page (issue #67) can import the same component
  in place of its own copy, which keeps the two sets of cards identical.
  The article image shows when the article has one in Sanity. A neutral block stands in when it does not.
  The image is decorative beside the title, so it carries an empty alt. The article page carries the real alt text.
*/

export type ArticleCardProps = {
  title: string;
  href: string;
  meta?: string;
  excerpt?: string;
  readLabel: string;
  image?: { url: string; width: number; height: number };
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
            {card.image ? (
              <div className="ac-image ac-image--filled">
                <Image src={card.image.url} width={card.image.width} height={card.image.height} alt="" sizes="(max-width: 1023px) 100vw, 380px" />
              </div>
            ) : (
              <div className="ac-image" aria-hidden="true" />
            )}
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
