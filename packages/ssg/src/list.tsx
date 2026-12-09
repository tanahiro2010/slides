import { itemListSchema, websiteSchema } from "./head.js";
import type { Route } from "./routes.ts";

export interface ListItem {
  slug: string;
  path: string;
  /** 一覧に出す短い見出し。 */
  heading: string;
  /** itemListSchema 用。 */
  title: string;
  date: string;
  /** 開発時のみ出る非公開エントリ。 */
  private?: boolean;
}

export interface ListLink {
  label: string;
  href: string;
}

export interface ListConfig {
  site: Parameters<typeof websiteSchema>[0] & { title: string; description: string };
  /** `<h1>` に出す名前。 */
  heading: string;
  tagline: string;
  links: ListLink[];
  items: ListItem[];
  /** 1 ページに載せる件数。 */
  pageSize?: number;
  emptyText: string;
}

const DEFAULT_PAGE_SIZE = 20;

const pagePath = (page: number) => (page === 1 ? "/" : `/page/${page}/`);

/** 並び順を保ったまま、年が変わるところで区切る。 */
const byYear = (items: ListItem[]) => {
  const groups: { year: string; items: ListItem[] }[] = [];
  for (const item of items) {
    const year = item.date.slice(0, 4) || "Undated";
    const last = groups.at(-1);
    if (last?.year === year) last.items.push(item);
    else groups.push({ year, items: [item] });
  }
  return groups;
};

const Pager = ({ page, totalPages }: { page: number; totalPages: number }) => {
  if (totalPages <= 1) return null;
  const numbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="pager" aria-label="ページ送り">
      {page > 1 && (
        <a href={pagePath(page - 1)} rel="prev">
          &larr; Prev
        </a>
      )}
      {numbers.map((n) =>
        n === page ? (
          <span key={n} aria-current="page">
            {n}
          </span>
        ) : (
          <a key={n} href={pagePath(n)}>
            {n}
          </a>
        ),
      )}
      {page < totalPages && (
        <a href={pagePath(page + 1)} rel="next">
          Next &rarr;
        </a>
      )}
    </nav>
  );
};

const ListPage = ({
  config,
  items,
  page,
  totalPages,
}: {
  config: ListConfig;
  items: ListItem[];
  page: number;
  totalPages: number;
}) => (
  <main>
    <h1>{config.heading}</h1>
    <p>{config.tagline}</p>
    <ul>
      {config.links.map((link) => (
        <li key={link.href}>
          <a href={link.href}>{link.label}</a>
        </li>
      ))}
    </ul>

    {items.length === 0 ? (
      <p className="empty">{config.emptyText}</p>
    ) : (
      <>
        {byYear(items).map(({ year, items: yearItems }) => (
          <section key={year}>
            <h2>{year}</h2>
            <ul className="slide-list">
              {yearItems.map((item) => (
                <li key={item.slug}>
                  <a href={item.path}>{item.heading}</a>
                  {item.private && <span className="tag tag-private">private</span>}
                  <span className="meta">{item.date}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <Pager page={page} totalPages={totalPages} />
      </>
    )}

    <footer>© tanahiro2010</footer>
  </main>
);

/**
 * 一覧のルートを作る。`/` と `/page/2/` 以降を静的ページとして出す。
 * 日付が新しい順に並べて 1 ページ pageSize 件ずつ切る。
 */
export function listRoutes(config: ListConfig): Route[] {
  const pageSize = config.pageSize ?? DEFAULT_PAGE_SIZE;
  const sorted = [...config.items].sort((a, b) => b.date.localeCompare(a.date));
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));

  return Array.from({ length: totalPages }, (_, i) => {
    const page = i + 1;
    const items = sorted.slice(i * pageSize, (i + 1) * pageSize);
    return {
      path: pagePath(page),
      title: page === 1 ? config.site.title : `${page} ページ目 | ${config.site.title}`,
      description: config.site.description,
      // サイト全体の構造化データは先頭ページだけ。2 ページ目以降は自分の一覧だけ持つ。
      jsonLd:
        page === 1
          ? [websiteSchema(config.site), itemListSchema(config.site, items)]
          : [itemListSchema(config.site, items)],
      Component: () => (
        <ListPage config={config} items={items} page={page} totalPages={totalPages} />
      ),
    };
  });
}
