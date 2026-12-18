import { Link, Navigate, useParams } from "react-router-dom";

import { LazyVideo } from "../components/LazyVideo";
import { InsightCard } from "../components/sections/InsightCard";
import { INSIGHTS, getInsight, insightArt, type Insight } from "../data/insights";
import { useReveal } from "../hooks/useReveal";
import { useLang } from "../i18n/lang";

/**
 * Article template (/insights/:slug), added in client revision 1: cover,
 * title and dek, then the text in a reading column with an optional video,
 * and three more insights to keep reading. An entry without a `body` shows
 * the same layout with a notice that its text is pending.
 */
export function InsightArticlePage() {
  const { slug } = useParams();
  const raw = getInsight(slug);
  if (!raw) return <Navigate to=".." relative="path" replace />;
  // Keyed so opening another article from "Keep reading" remounts the page.
  return <Article raw={raw} key={raw.slug} />;
}

function Article({ raw }: { raw: Insight }) {
  const heroRef = useReveal<HTMLDivElement>();
  const { t, tr } = useLang();
  const ins = tr(raw);
  const more = tr(INSIGHTS.filter((i) => i.slug !== raw.slug).slice(0, 3));
  const cover = insightArt(ins);

  return (
    <article className="art">
      <section className="page-hero art-hero section" id="top">
        <div className="page-hero__art" aria-hidden="true">
          <img src={cover} alt="" data-parallax-img />
          <div className="page-hero__art-tint" />
        </div>
        <div className="wrap-lg">
          <div className="page-hero__inner reveal" ref={heroRef}>
            <Link className="sd-hero__back" to="/insights">
              <span aria-hidden="true">←</span> {t("All insights")}
            </Link>
            <span className="art-hero__meta">
              {t(ins.category)} &middot; {t(ins.date)} &middot; {ins.readTime} {t("read")}
            </span>
            <h1 className="page-hero__title art-hero__title">{ins.title}</h1>
            <p className="page-hero__lead">{ins.dek}</p>
          </div>
        </div>
      </section>

      <section className="section art-body" id="article">
        <div className="art-body__col">
          {ins.video && (
            <figure className="art-body__video">
              <LazyVideo src={import.meta.env.BASE_URL + ins.video} poster={cover} />
            </figure>
          )}
          {ins.body ? (
            ins.body.map((b, i) =>
              b.type === "ul" ? (
                <ul key={i}>
                  {b.items.map((item) => {
                    const cut = item.indexOf(": ");
                    return cut < 0 ? <li key={item}>{item}</li> : (
                      <li key={item}><strong>{item.slice(0, cut + 1)}</strong>{item.slice(cut + 1)}</li>
                    );
                  })}
                </ul>
              )
              : b.type === "h2" ? <h2 key={i}>{b.text}</h2>
              : b.type === "quote" ? <blockquote key={i}>{b.text}</blockquote>
              : b.type === "source" ? <p key={i} className="art-body__source">{b.text}</p>
              : <p key={i}>{b.text}</p>,
            )
          ) : (
            <p className="art-body__pending">{t("The full text of this article is on its way.")}</p>
          )}
        </div>
      </section>

      <section className="section art-more" id="more">
        <div className="wrap-lg">
          <div className="sec-label">
            <span className="num">{t("Keep reading")}</span>
            <span className="dash" />
          </div>
          <div className="insight-grid">
            {more.map((m) => <InsightCard key={m.slug} ins={m} />)}
          </div>
        </div>
      </section>
    </article>
  );
}
