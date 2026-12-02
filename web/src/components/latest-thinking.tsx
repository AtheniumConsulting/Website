import Link from "next/link";
import { cacheLife } from "next/cache";
import { getArticles } from "@/lib/sanity";
import { cv } from "@/lib/css-vars";

// The Latest thinking band on the Home page. Pulled in automatically, newest first, as the Home copy says.
// With no approved article the band is left out, so nothing is invented. Articles load under T113.
export async function LatestThinking() {
  "use cache";
  cacheLife("minutes");
  const articles = await getArticles(3);
  if (articles.length === 0) return null;
  return (
    <section className="band bg-off" id="insights">
      <div className="wrap">
        <div className="sechead" data-reveal>
          <h2>Latest thinking</h2>
        </div>
        <div className="ins">
          {articles.map((a, i) => (
            <article key={a.slug} data-reveal style={cv({ "--i": i })}>
              <p className="meta">Insights</p>
              <h3>{a.title}</h3>
              <Link className="tlink" href={`/insights/${a.slug}`}><span className="u">Read article</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
