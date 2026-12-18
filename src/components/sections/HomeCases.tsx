import { Link } from "react-router-dom";

import { CASES } from "../../data/cases";
import { useReveal } from "../../hooks/useReveal";
import { useLang } from "../../i18n/lang";

/**
 * Case studies (home) — the preview the client asked for in revision 1, in
 * the card format the home industries used (image, name, short list): each
 * card is one case, led by its headline metric. It replaces both the company
 * numbers ("The numbers behind the work", now on /case-studies) and the home
 * industries deck.
 */
export function HomeCases() {
  const headRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();
  const { t, tr } = useLang();
  const cases = tr(CASES);

  return (
    <section className="inds inds--panels home-cases section" id="cases">
      <div className="px-glow px-glow--inds" data-parallax="0.06" aria-hidden="true" />
      <div className="wrap-lg">
        <div className="inds-panels__head reveal" ref={headRef}>
          <div>
            <span className="inds__eyebrow">{t("Case Studies")}</span>
            <h2 className="inds__title">
              {t("Results you can")} <em>{t("put a number on.")}</em>
            </h2>
          </div>
          <p className="inds-panels__sub">
            {t("Explore the work behind the results and see how Enquo solves complex enterprise challenges in practice.")}
          </p>
        </div>

        <div className="home-cases__grid reveal" ref={gridRef}>
          {cases.map((c, i) => (
            <Link
              to={`/case-studies/${c.slug}`}
              className="ind-panel home-case hover-line"
              key={c.slug}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <figure className="ind-panel__media">
                <img src={import.meta.env.BASE_URL + c.image} alt="" loading="lazy" data-parallax-img />
              </figure>
              <div className="ind-panel__body">
                <span className="home-case__industry">{c.industry}</span>
                <h3 className="ind-panel__name">{c.metricShort}</h3>
                <p className="home-case__headline">{c.cardHeadline}</p>
                <ul className="ind-panel__list">
                  {c.tags.map((tag) => (
                    <li key={tag}>
                      <span>{tag}</span>
                      <span className="ind-panel__arrow" aria-hidden="true">→</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>

        <div className="home-cases__more">
          <Link className="btn" to="/case-studies">
            {t("Explore our case studies")}
            <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
