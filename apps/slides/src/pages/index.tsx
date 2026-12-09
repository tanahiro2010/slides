import slidesData from "../data/slides.json";

type Slide = {
  name: string;
  slug: string;
  /** 一覧と OGP に出す見出し。build.js が summary と title から決める。 */
  heading: string;
  date: string;
  /** 開発時のみ出る非公開エントリ。 */
  private?: boolean;
  updated: string;
  path: string;
};

/** slides.json のグループ。キーは build.js が決めている。 */
const groups = slidesData as unknown as Record<string, { slides: Slide[] }>;

/** 見出しと注釈。レンダラが違うと操作感も違うので、そこを先に断っておく。 */
const SECTIONS = [
  {
    key: "slides",
    heading: "Slides",
    note: "Built with a custom framework",
  },
  {
    key: "speakerdecks",
    heading: "SpeakerDeck",
    note: "Built with a marp and custom theme",
  },
] as const;

/**
 * 発表日が新しい順。並びと表示する日付は同じものにする。
 * updated で並べると、誤字を直しただけの資料が先頭に来て、
 * 表示されている日付と順番が食い違って見える。
 */
const byDate = (a: Slide, b: Slide) =>
  b.date.localeCompare(a.date) || b.updated.localeCompare(a.updated);

const sections = SECTIONS.map(({ key, heading, note }) => ({
  heading,
  note,
  slides: [...(groups[key]?.slides ?? [])].sort(byDate),
})).filter((section) => section.slides.length > 0);

const Index = () => (
  <main>
    <h1>Slides</h1>
    <p>tanahiro2010 の登壇・発表資料</p>
    <ul>
      <li>
        <a href="https://tanahiro2010.com">Website</a>
      </li>
      <li>
        <a href="https://blog.tanahiro2010.com">Blog</a>
      </li>
      <li>
        <a href="https://x.com/tanahiro2010">X</a>
      </li>
      <li>
        <a href="https://github.com/tanahiro2010/slides">GitHub</a>
      </li>
      <li>
        <a href="/feed.xml">RSS</a>
      </li>
    </ul>

    {sections.map((section) => (
      <section key={section.heading}>
        <h2>{section.heading}</h2>
        <p className="section-note">{section.note}</p>
        <ul className="slide-list">
          {section.slides.map((slide) => (
            <li key={slide.slug}>
              <a href={slide.path}>{slide.heading}</a>
              {slide.private && <span className="tag-private">private</span>}{" "}
              <span className="meta">{slide.date}</span>
            </li>
          ))}
        </ul>
      </section>
    ))}

    <footer>© tanahiro2010</footer>
  </main>
);

export { Index };
