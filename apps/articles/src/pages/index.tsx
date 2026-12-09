import articlesData from "../data/articles.json";

type Article = {
  slug: string;
  title: string;
  /** 一覧と OGP に出す見出し。build.js が summary と title から決める。 */
  heading: string;
  date: string;
  /** 開発時のみ出る非公開エントリ。 */
  private?: boolean;
  description: string;
  path: string;
};

const articles: Article[] = articlesData.articles;

/** 年ごとに切る。記事が増えても見出しが自然に増えていく。 */
const byYear = articles.reduce<Record<string, Article[]>>((acc, article) => {
  const year = article.date.slice(0, 4) || "Undated";
  (acc[year] ??= []).push(article);
  return acc;
}, {});

const years = Object.keys(byYear).sort((a, b) => b.localeCompare(a));

const Index = () => (
  <main>
    <h1>Blog</h1>
    <p>tanahiro2010 が書いたもの</p>
    <ul>
      <li>
        <a href="https://tanahiro2010.com">Website</a>
      </li>
      <li>
        <a href="https://slides.tanahiro2010.com">Slides</a>
      </li>
      <li>
        <a href="https://github.com/tanahiro2010">GitHub</a>
      </li>
      <li>
        <a href="/feed.xml">RSS</a>
      </li>
    </ul>

    {articles.length === 0 ? (
      <p className="empty">まだ公開記事がありません。</p>
    ) : (
      years.map((year) => (
        <section key={year}>
          <h2>{year}</h2>
          <ul className="slide-list">
            {byYear[year].map((article) => (
              <li key={article.slug}>
                <a href={article.path}>{article.heading}</a>
                {article.private && <span className="tag-private">private</span>}{" "}
                <span className="meta">{article.date}</span>
              </li>
            ))}
          </ul>
        </section>
      ))
    )}

    <footer>© tanahiro2010</footer>
  </main>
);

export { Index };
