import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { Article } from "@/lib/sanity";
import "./article-page.css";

/*
  Article page (page structure type 6), issue #84, tracker task T113.
  One template for every Insights article. The content comes from the Insights blog in Sanity, and the layout lives here.
  Sections follow section 6 of ATH_WebsiteContent_PageStructure_v0_1.md and the wireframe article.html:
  header, body, key point, related, closing call to action.
  Every class carries the ar- prefix so nothing clashes with site.css. CSS modules do not work in this project.
*/

// The related list in Sanity holds the names below. Each name goes to its page.
const RELATED: Record<string, { href: string; kind: string }> = {
  "Move to S/4HANA": { href: "/move-to-s4hana", kind: "Service area" },
  "Extend and Innovate": { href: "/extend-and-innovate", kind: "Service area" },
  "Run and Support": { href: "/run-and-support", kind: "Service area" },
  AOP: { href: "/products/aop", kind: "Product" },
  WSRaaS: { href: "/products/wsraas", kind: "Product" },
  ePOD: { href: "/products/epod", kind: "Product" },
};

// Body text from the editor. The subheading of each section is the h2, so any heading inside the text sits one level lower.
const body: PortableTextComponents = {
  block: {
    h1: ({ children }) => <h3>{children}</h3>,
    h2: ({ children }) => <h3>{children}</h3>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h4>{children}</h4>,
  },
};

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

// One shared, decorative network motif for every article header. Flat, no text, no per-article art.
function HeaderMotif() {
  const nodes: [number, number][] = [[40, 60], [150, 130], [270, 50], [330, 190], [450, 110], [560, 220], [620, 70], [740, 150], [830, 40]];
  const links: [number, number][] = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5], [4, 6], [6, 7], [5, 7], [7, 8]];
  return (
    <svg className="ar-motif" viewBox="0 0 880 260" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
      {links.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 5 : 3} />
      ))}
    </svg>
  );
}

export function ArticleView({ article }: { article: Article }) {
  const { headerImage, sections, keyPoint } = article;
  // The key point sits after the second section, as the wireframe shows, or at the end of a shorter article.
  const quoteAfter = Math.min(2, sections.length) - 1;
  const related = (article.related ?? []).filter((name) => RELATED[name]);
  const eyebrow = article.servicePillar && article.servicePillar !== "None" ? article.servicePillar : "Insights";

  return (
    <main id="main" className="ar-page">
      <section className="ar-hero">
        <HeaderMotif />
        <div className="ar-wrap ar-narrow">
          <nav className="ar-crumb" aria-label="Breadcrumb">
            <span>
              <Link href="/">Home</Link>
              <span aria-hidden="true"> / </span>
            </span>
            <span>
              <Link href="/insights">Insights</Link>
              <span aria-hidden="true"> / </span>
            </span>
            <span aria-current="page">{article.title}</span>
          </nav>
          <p className="ar-eyebrow">{eyebrow}</p>
          <h1>{article.title}</h1>
          <p className="ar-lede">{article.standfirst}</p>
          <p className="ar-meta">
            {article.author} <span aria-hidden="true">&middot;</span> {formatDate(article.publishDate)}{" "}
            <span aria-hidden="true">&middot;</span> {article.readingTime} min read
          </p>
        </div>
        {headerImage ? (
          <div className="ar-wrap">
            <Image
              className="ar-image"
              src={headerImage.url}
              width={headerImage.width}
              height={headerImage.height}
              alt={headerImage.alt ?? ""}
              sizes="(min-width: 1248px) 1200px, 100vw"
              priority
            />
          </div>
        ) : null}
      </section>

      <section className="ar-body">
        <div className="ar-wrap ar-narrow">
          {sections.map((section, i) => (
            <div key={section.subheading}>
              <h2>{section.subheading}</h2>
              <PortableText value={section.body as never} components={body} />
              {keyPoint && i === quoteAfter ? (
                <blockquote className="ar-quote">
                  <p>{keyPoint}</p>
                </blockquote>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 ? (
        <section className="ar-related">
          <div className="ar-wrap">
            <h2 className="ar-sr">Related</h2>
            <ul className="ar-grid">
              {related.map((name) => (
                <li key={name}>
                  <Link className="ar-card" href={RELATED[name].href}>
                    <span className="ar-kind">{RELATED[name].kind}</span>
                    <h3>{name}</h3>
                    <span className="ar-link">
                      Explore {name} <span aria-hidden="true">&rarr;</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="ar-cta">
        <div className="ar-wrap">
          {article.ctaLine ? <h2>{article.ctaLine}</h2> : null}
          {/* The Contact page does not exist yet (issue #87), so the button goes to the footer anchor. */}
          <Link className="ar-btn" href="#contact">
            {article.ctaButton || "Talk to us"}
          </Link>
        </div>
      </section>
    </main>
  );
}
