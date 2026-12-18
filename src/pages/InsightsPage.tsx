import { Link } from "react-router-dom";

import { FinalCTA } from "../components/sections/FinalCTA";
import { InsightCard } from "../components/sections/InsightCard";
import { INSIGHTS, insightArt, type Insight } from "../data/insights";
import { useReveal } from "../hooks/useReveal";
import { PageHeroArt } from "../components/sections/PageHeroArt";
import { useLang } from "../i18n/lang";

/* ============================================================ */

function FeaturedInsight({ ins }: { ins: Insight }) {
  const ref = useReveal<HTMLAnchorElement>();
  const { t } = useLang();
  return (
    <Link className="insight-feat reveal" to={`/insights/${ins.slug}`} data-cat={ins.category} ref={ref}>
      <div className="insight-feat__cover" aria-hidden="true">
        <img className="insight-card__img" src={insightArt(ins)} alt="" loading="lazy" />
        <svg className="insight-card__motif insight-feat__motif" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet">
          <g fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1">
            <circle cx="100" cy="100" r="30" />
            <circle cx="100" cy="100" r="58" strokeOpacity="0.3" />
            <circle cx="100" cy="100" r="86" strokeOpacity="0.16" />
            <circle cx="100" cy="42" r="4" fill="#fff" stroke="none" />
            <circle cx="158" cy="118" r="4" fill="#fff" stroke="none" />
            <circle cx="48" cy="140" r="4" fill="#fff" stroke="none" />
            <path d="M100 42 L100 100 L158 118 M100 100 L48 140" strokeOpacity="0.3" />
          </g>
        </svg>
        <span className="insight-feat__num">{ins.num}</span>
        <span className="insight-card__badge">{t(ins.category)}</span>
      </div>

      <div className="insight-feat__body">
        <div className="insight-feat__top">
          <span className="insight-feat__pill">{t("Featured")}</span>
          <span className="insight-feat__meta">
            {t(ins.date)} &middot; {ins.readTime} {t("read")}
          </span>
        </div>

        <h2 className="insight-feat__title">{ins.title}</h2>
        <p className="insight-feat__dek">{ins.dek}</p>

        <span className="insight-feat__cta">
          {t("Read full essay")}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

/* ============================================================ */

/* ============================================================ */

export function InsightsPage() {
  const heroRef = useReveal<HTMLDivElement>();
  const { t, tr } = useLang();

  const [featured, ...rest] = tr(INSIGHTS);

  return (
    <>
      <section className="page-hero section" id="top">
        <PageHeroArt src="img/heroes/insights.webp" />
        <div className="wrap-lg">
          <div className="sec-label">
            <span className="num">{t("§01 · Insights")}</span>
            <span>{t("Field notes, essays, briefs")}</span>
            <span className="dash" />
          </div>

          <div className="page-hero__inner reveal" ref={heroRef}>
            <h1 className="page-hero__title">
              {t("Lessons")} <em>{t("from the field")}</em>.
            </h1>
            <p className="page-hero__lead">
              {t("Short essays and field notes from the engagements we run. These are the value-generating insights we apply to every project and share with all our clients.")}
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="featured">
        <div className="wrap-lg">
          <div className="sec-label">
            <span className="num">{t("§02 · Featured")}</span>
            <span>{t("Most recent essay")}</span>
            <span className="dash" />
          </div>
          <FeaturedInsight ins={featured} />
        </div>
      </section>

      <section className="section" id="archive">
        <div className="wrap-lg">
          <div className="sec-label">
            <span className="num">{t("§03 · Archive")}</span>
            <span>{INSIGHTS.length} {t("entries")}</span>
            <span className="dash" />
          </div>

          <div className="insight-grid" data-count={rest.length}>
            {rest.map((ins) => (
              <InsightCard key={ins.num} ins={ins} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
