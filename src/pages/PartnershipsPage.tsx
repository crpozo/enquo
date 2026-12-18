import { Link } from "react-router-dom";

import { CASES } from "../data/cases";
import { PARTNERS } from "../data/partners";
import { PageHeroArt } from "../components/sections/PageHeroArt";
import { PlatformsStrip } from "../components/sections/PlatformsStrip";
import { useReveal } from "../hooks/useReveal";
import { useLang } from "../i18n/lang";

function PartnerMark({ name, logo }: { name: string; logo?: string }) {
  if (logo) return <img className="partner-card__logo" src={import.meta.env.BASE_URL + `img/partners/${logo}.png`} alt={name} />;
  return <span className="partner-card__word">{name}</span>;
}

/**
 * Partnerships — the alliance partner with the case studies beside it, the
 * band of tools Enquo works with, and the two doors in: businesses looking
 * for a partner, partners looking to join.
 */
export function PartnershipsPage() {
  const heroRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();
  const ctaRef = useReveal<HTMLDivElement>();
  const { t, tr } = useLang();
  // Only the signed alliance is featured; the other platforms sit in the tools band.
  const pega = tr(PARTNERS.find((p) => p.status === "partner")!);
  const cases = tr(CASES);

  return (
    <div className="partners-page">
      <section className="page-hero section" id="top">
        <PageHeroArt src="img/heroes/partnerships.webp" position="78% 45%" />
        <div className="wrap-lg">
          <div className="page-hero__inner reveal" ref={heroRef}>
            <h1 className="page-hero__title">
              {t("Better work happens when the right teams")}
              <br />
              <em>{t("work together.")}</em>
            </h1>
            <p className="page-hero__lead">
              {t("Enquo partners with the platforms and companies that help businesses move with confidence — bringing the right capabilities together to design, build, and run what matters most.")}
            </p>
          </div>
        </div>
      </section>

      <section className="section partners-list" id="partners">
        <div className="wrap-lg">
          <div className="sec-label">
            <span className="num">{t("§02 · Our partners")}</span>
            <span>{t("Alliances, one per platform")}</span>
            <span className="dash" />
          </div>
          {/* The alliance partner, featured, with the work beside it. */}
          <div className="pfeat reveal" ref={gridRef}>
            <Link to={`/partnerships/${pega.slug}`} className="pfeat__card" data-brand={pega.slug}>
              <span className="partner-card__status">{t("Alliance partner")}</span>
              <PartnerMark name={pega.name} logo={pega.logo} />
              <p className="pfeat__tagline">{pega.tagline}</p>
              <ul className="pfeat__caps">
                {pega.capabilities.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <span className="partner-card__cta">
                {t("About the alliance")}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </span>
            </Link>
            <div className="pfeat__work">
              <span className="ind2__proof-label">{t("See the results in our case studies")}</span>
              <ul className="ind2__proof-list">
                {cases.map((c) => (
                  <li key={c.slug}>
                    <Link to={`/case-studies/${c.slug}`} className="ind2__proof-item">
                      <span className="ind2__proof-metric">{c.metricShort}</span>
                      <span className="ind2__proof-title">{c.cardHeadline}</span>
                      <span className="ind2__proof-arrow" aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/case-studies" className="ind2__proof-item ind2__proof-item--more">
                    <span className="ind2__proof-title">{t("Explore our case studies")}</span>
                    <span className="ind2__proof-arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="page-tech section pfeat-tools" id="tools">
        <PlatformsStrip label={<>{t("Tools")} <em>{t("we work with.")}</em></>} />
      </section>

      <section className="section page-partners__cta" id="contact">
        <div className="wrap-lg">
          <div className="page-partners__cta-grid reveal" ref={ctaRef}>
            <div>
              <p className="page-partners__lede">
                {t("Whether you’re starting from the ground up or optimizing what’s already running, we help turn technology into lasting operational value.")}
              </p>
              <h2 className="page-partners__title">
                {t("Let’s build")} <em>{t("what’s next.")}</em>
              </h2>
              <p className="page-partners__copy">
                {t("Whether you’re looking for the right technology partner or exploring what we could build together, we’d like to talk.")}
              </p>
            </div>
            <div className="page-partners__doors">
              <a className="page-partners__door" href="mailto:contact@enquo.com?subject=Let%27s%20talk">
                <span className="page-partners__door-label">{t("For businesses")}</span>
                <span className="page-partners__door-cta">
                  {t("Let’s talk")}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </span>
              </a>
              <a className="page-partners__door" href="mailto:contact@enquo.com?subject=Partner%20with%20Enquo">
                <span className="page-partners__door-label">{t("For potential partners")}</span>
                <span className="page-partners__door-cta">
                  {t("Partner with Enquo")}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
