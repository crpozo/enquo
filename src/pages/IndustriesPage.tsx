import { useState } from "react";
import { Link } from "react-router-dom";

import { CASES } from "../data/cases";
import { ENQUO_INDUSTRIES } from "../data/enquo";
import { useReveal } from "../hooks/useReveal";
import { useLang } from "../i18n/lang";
import { LazyVideo } from "../components/LazyVideo";
import { PageHeroArt } from "../components/sections/PageHeroArt";

/* ============================================================
   Data — the six verticals, per the 10/09 board: name, one line of
   supporting copy and three "where we can help" areas. No pains.
   ============================================================ */

type Help = { title: string; text: string };
type Industry = { key: string; tag: string; sub: string; help: Help[]; image: string; video: string };

const img = (name: string) => ENQUO_INDUSTRIES.find((i) => i.name === name)?.image ?? "";
const vid = (name: string) => ENQUO_INDUSTRIES.find((i) => i.name === name)?.video ?? "";

const INDUSTRIES: Industry[] = [
  {
    key: "healthcare",
    tag: "Healthcare & Pharma",
    sub: "Connect critical healthcare data and turn it into information teams can trust and use.",
    help: [
      { title: "Patient Data Platforms", text: "Bring patient data together across systems." },
      { title: "Real-World Analytics", text: "Turn connected data into useful insights." },
      { title: "Regulatory Reporting", text: "Build trusted reporting around regulatory requirements." },
    ],
    image: img("Healthcare & Pharma"),
    video: vid("Healthcare & Pharma"),
  },
  {
    key: "financial-services",
    tag: "Financial Services",
    sub: "Connect data and technology while supporting the controls financial institutions depend on.",
    help: [
      { title: "Data Modernization", text: "Modernize how data moves, connects, and is used across the organization." },
      { title: "Risk & Compliance Platforms", text: "Build trusted systems around risk, compliance, and reporting needs." },
      { title: "Customer 360 Platforms", text: "Connect customer data across systems to create a more complete view." },
    ],
    image: img("Financial Services"),
    video: vid("Financial Services"),
  },
  {
    key: "sports-media",
    tag: "Sports & Media",
    sub: "Connect the platforms, content, and data behind fan experiences and media operations.",
    help: [
      { title: "Fan Engagement Platforms", text: "Build connected experiences around fans and audiences." },
      { title: "Content & Rights Management", text: "Bring content, rights, and operational information together." },
      { title: "Data & Analytics Solutions", text: "Turn audience and operational data into information teams can use." },
    ],
    image: img("Sports & Media"),
    video: vid("Sports & Media"),
  },
  {
    key: "manufacturing",
    tag: "Manufacturing & Industrial",
    sub: "Bring systems, equipment data, and operational information together to improve how work gets done.",
    help: [
      { title: "Smart Manufacturing", text: "Connect production systems and data across operations." },
      { title: "IoT & Predictive Maintenance", text: "Use connected equipment data to better understand performance and maintenance needs." },
      { title: "Quality & Operations Analytics", text: "Give teams better visibility into quality and operational performance." },
    ],
    image: img("Manufacturing & Industrial"),
    video: vid("Manufacturing & Industrial"),
  },
  {
    key: "energy",
    tag: "Energy & Oil & Gas",
    sub: "Turn complex operational data into better visibility and decisions. Connect the systems and information behind assets, trading, and sustainability initiatives.",
    help: [
      { title: "Asset Performance", text: "Bring asset and operational data together to improve visibility into performance." },
      { title: "Energy Trading", text: "Connect the data and systems that support trading operations and decisions." },
      { title: "Sustainability & ESG", text: "Organize and connect the information needed for sustainability and ESG reporting." },
    ],
    image: img("Energy, Oil & Gas"),
    video: vid("Energy, Oil & Gas"),
  },
  {
    key: "retail",
    tag: "Retail & Consumer",
    sub: "Bring customer, channel, and operational data together across the business.",
    help: [
      { title: "Omnichannel Platforms", text: "Connect customer experiences across channels and systems." },
      { title: "Customer Analytics", text: "Turn customer data into information teams can use." },
      { title: "Supply Chain Insights", text: "Bring supply chain data together for better operational visibility." },
    ],
    image: img("Retail & Consumer"),
    video: vid("Retail & Consumer"),
  },
];

/* ============================================================ */

function Hero() {
  const ref = useReveal<HTMLDivElement>();
  const { t } = useLang();
  return (
    <section className="page-hero section" id="top">
      <PageHeroArt src="img/heroes/industries.webp" />
      <div className="wrap-lg">
        <div className="sec-label">
          <span className="num">{t("§01 · Industries")}</span>
          <span>{t("Six verticals")}</span>
          <span className="dash" />
        </div>
        <div className="page-hero__inner reveal" ref={ref}>
          <h1 className="page-hero__title">
            {t("Technology shaped around")} <em>{t("your industry.")}</em>
          </h1>
          <p className="page-hero__lead">
            {t("We combine industry knowledge with the technology expertise needed to solve complex business problems.")}
          </p>
        </div>
      </div>
    </section>
  );
}

/** Industries with published case studies: the `industry` its cases carry
 *  in cases.ts and the label that introduces them. */
const PROOF: Record<string, { industry: string; label: string }> = {
  "sports-media": { industry: "Sports & Media", label: "Our Sports & Media use cases and insights" },
  energy: { industry: "Energy, Oil & Gas", label: "Our Energy, Oil & Gas use cases and insights" },
};

/** Use cases + insights linked from the sector. */
function SectorProof({ sector }: { sector: string }) {
  const { t, tr } = useLang();
  const cases = tr(CASES.filter((c) => c.industry === PROOF[sector].industry));
  return (
    <div className="ind2__proof">
      <span className="ind2__proof-label">{t(PROOF[sector].label)}</span>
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
          <Link to="/insights" className="ind2__proof-item ind2__proof-item--more">
            <span className="ind2__proof-title">{t("Read our latest insights")}</span>
            <span className="ind2__proof-arrow" aria-hidden="true">→</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}

/**
 * All six industries in one view (client revision 1: "too much scrolling"):
 * the names stay listed on the left and the one pointed at — hover, keyboard
 * focus or tap — opens on the right with its media, copy and focus areas.
 */
function IndustryExplorer({ industries }: { industries: Industry[] }) {
  const ref = useReveal<HTMLDivElement>();
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const ind = industries[active];
  const total = String(industries.length).padStart(2, "0");
  return (
    <div className="indx reveal" ref={ref}>
      <div className="indx__list" role="tablist" aria-label={t("Industries")} aria-orientation="vertical">
        {industries.map((i, idx) => (
          <button
            key={i.key}
            type="button"
            role="tab"
            id={"ind-tab-" + i.key}
            aria-selected={active === idx}
            aria-controls="ind-panel"
            className={"indx__tab" + (active === idx ? " is-active" : "")}
            onMouseEnter={() => setActive(idx)}
            onFocus={() => setActive(idx)}
            onClick={() => setActive(idx)}
          >
            <span className="indx__tab-num">{String(idx + 1).padStart(2, "0")}</span>
            <span className="indx__tab-name">{i.tag}</span>
            <span className="indx__tab-arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </div>

      <article className="indx__panel ind2-panel" id="ind-panel" role="tabpanel" aria-labelledby={"ind-tab-" + ind.key} key={ind.key}>
        <figure className="ind2__media" aria-hidden="true">
          {ind.video ? (
            <LazyVideo
              src={import.meta.env.BASE_URL + ind.video}
              poster={ind.image ? import.meta.env.BASE_URL + ind.image : undefined}
            />
          ) : (
            ind.image && <img src={import.meta.env.BASE_URL + ind.image} alt="" loading="lazy" />
          )}
        </figure>
        <span className="ind2__counter">{String(active + 1).padStart(2, "0")} / {total}</span>
        <h2 className="ind2__name">{ind.tag}</h2>
        <p className="ind2__sub">{ind.sub}</p>
        <span className="ind2__help-label">{t("Where we can help")}</span>
        <ul className="ind2__help">
          {ind.help.map((h) => (
            <li key={h.title}>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </li>
          ))}
        </ul>
        {PROOF[ind.key] && <SectorProof sector={ind.key} />}
      </article>
    </div>
  );
}

function Closing() {
  const ref = useReveal<HTMLDivElement>();
  const { t } = useLang();
  return (
    <section className="section ind2-close" id="your-business">
      <div className="ind2-close__art" aria-hidden="true">
        <img src={import.meta.env.BASE_URL + "img/heroes/industries.webp"} alt="" loading="lazy" data-parallax-img />
      </div>
      <div className="wrap-lg">
        <div className="ind2-close__inner reveal" ref={ref}>
          <span className="ind2-close__eyebrow">{t("Your business")}</span>
          <h2 className="ind2-close__title">
            {t("Your industry gives us context.")}
            <br />
            <em>{t("Your business defines the work.")}</em>
          </h2>
          <p className="ind2-close__copy">
            {t("Every organization has different systems, priorities, and challenges. See how Enquo could approach yours.")}
          </p>
          <div className="ind2-close__actions">
            <Link className="btn btn--primary" to="/demo">
              {t("Try our demo")}
              <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </Link>
            <Link className="btn" to="/services">
              {t("Explore our services")}
              <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Page
   ============================================================ */
export function IndustriesPage() {
  const { tr } = useLang();
  const industries = tr(INDUSTRIES);

  return (
    <>
      <Hero />

      <section className="section indx-section" id="industries-list">
        <div className="wrap-lg">
          <IndustryExplorer industries={industries} />
        </div>
      </section>

      <Closing />
    </>
  );
}
