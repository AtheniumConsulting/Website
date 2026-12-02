import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { ArticleView } from "@/components/article-page";
import { getArticle, getArticles } from "@/lib/sanity";

/*
  Article page, issue #84, tracker task T113. One route and one template for every Insights article.
  The article is read from the Insights blog in Sanity. Only an Approved article whose permission status is not
  "Not cleared" is returned, so anything else answers with the not found page.

  Cache Components needs at least one static param to build the route. With no approved article in Sanity yet,
  a placeholder is returned and the page answers not found for it.
*/

const PLACEHOLDER = "__none__";

export async function generateStaticParams() {
  try {
    const articles = await getArticles();
    if (articles.length > 0) return articles.map((a) => ({ slug: a.slug }));
  } catch {
    // Sanity could not be reached at build time. The route still builds and renders on request.
  }
  return [{ slug: PLACEHOLDER }];
}

async function loadArticle(slug: string) {
  "use cache";
  cacheLife("minutes");
  if (slug === PLACEHOLDER) return null;
  return getArticle(slug);
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await loadArticle(slug);
  if (!article) return {};
  return { title: article.searchTitle, description: article.searchDescription };
}

async function Article({ params }: Pick<PageProps<"/insights/[slug]">, "params">) {
  const { slug } = await params;
  const article = await loadArticle(slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}

export default function ArticlePage(props: PageProps<"/insights/[slug]">) {
  return (
    <Suspense fallback={null}>
      <Article params={props.params} />
    </Suspense>
  );
}
