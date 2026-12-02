import type { Metadata } from "next";
import {
  ArticleCards,
  Band,
  ClosingBand,
  Hero,
  HomeButton,
  LinkCards,
  ProofStrip,
  SectionHead,
  TextLink,
  WhyBlock,
} from "@/components/home-sections";
import { homeCopy } from "./home-copy";

// Built from the Home wireframe and the Web Pages preview (issue 67). Copy is in home-copy.ts.
export const metadata: Metadata = homeCopy.metadata;

export default function Home() {
  const { hero, proof, solutions, products, why, insights, closing, previewOnly } = homeCopy;

  return (
    <main id="main" className="home-page">
      <Hero
        eyebrow={hero.eyebrow}
        headline={hero.headline}
        supportingLine={hero.supportingLine}
        button={hero.button}
        buttonHref={hero.buttonHref}
      />

      <ProofStrip items={proof} />

      <Band tone="light" id="solutions" labelledBy="home-solutions-title">
        <SectionHead id="home-solutions-title" eyebrow={solutions.eyebrow} heading={solutions.heading} />
        <LinkCards
          cards={solutions.cards.map((card, i) => ({
            ...card,
            linkLabel: previewOnly.solutionLinks[i],
          }))}
        />
      </Band>

      <Band tone="off" id="products" labelledBy="home-products-title">
        <SectionHead id="home-products-title" eyebrow={products.eyebrow} heading={products.heading} />
        <LinkCards cards={products.cards.map((card) => ({ ...card, linkLabel: previewOnly.productLink }))} />
        <div className="home-after">
          <HomeButton href={products.allLink.href} variant="secondary">
            {products.allLink.label}
          </HomeButton>
        </div>
      </Band>

      <Band tone="light" id="about" labelledBy="home-why-title">
        <WhyBlock
          id="home-why-title"
          eyebrow={previewOnly.whyEyebrow}
          heading={why.heading}
          paragraphs={why.paragraphs}
        />
      </Band>

      <Band tone="off" id="insights" labelledBy="home-insights-title">
        <SectionHead id="home-insights-title" eyebrow={previewOnly.insightsEyebrow} heading={insights.heading} />
        <ArticleCards
          cards={insights.cards.map((title, i) => ({
            title,
            meta: previewOnly.insightsCards[i].meta,
            excerpt: previewOnly.insightsCards[i].excerpt,
            href: insights.cardHref,
            readLabel: previewOnly.readLabel,
          }))}
        />
        <TextLink href={previewOnly.allInsights.href}>{previewOnly.allInsights.label}</TextLink>
      </Band>

      <ClosingBand id="home-closing-title" line={closing.line} button={closing.button} buttonHref={closing.buttonHref} />
    </main>
  );
}
