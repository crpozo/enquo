import { Link } from "react-router-dom";

import { insightArt, type Insight } from "../../data/insights";
import { useReveal } from "../../hooks/useReveal";
import { useLang } from "../../i18n/lang";

/** Insight card — cover, date, title, dek; opens the article. */
export function InsightCard({ ins }: { ins: Insight }) {
  const ref = useReveal<HTMLAnchorElement>();
  const { t } = useLang();
  return (
    <Link className="insight-card reveal" to={`/insights/${ins.slug}`} data-cat={ins.category} ref={ref}>
      <div className="insight-card__cover" aria-hidden="true">
        <img className="insight-card__img" src={insightArt(ins)} alt="" loading="lazy" />
        <svg className="insight-card__motif" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid meet">
          <g fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1">
            <circle cx="80" cy="60" r="22" />
            <circle cx="80" cy="60" r="40" strokeOpacity="0.28" />
            <circle cx="80" cy="22" r="3" fill="#fff" stroke="none" />
            <circle cx="124" cy="76" r="3" fill="#fff" stroke="none" />
            <circle cx="40" cy="84" r="3" fill="#fff" stroke="none" />
            <path d="M80 22 L80 60 L124 76 M80 60 L40 84" strokeOpacity="0.3" />
          </g>
        </svg>
        <span className="insight-card__num">{ins.num}</span>
        <span className="insight-card__badge">{t(ins.category)}</span>
      </div>
      <div className="insight-card__body">
        <div className="insight-card__top">
          <span className="insight-card__date">{t(ins.date)}</span>
          <span className="insight-card__read">{ins.readTime} {t("read")}</span>
        </div>
        <h3 className="insight-card__title">{ins.title}</h3>
        <p className="insight-card__dek">{ins.dek}</p>
        <span className="insight-card__cta">
          {t("Read")}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
