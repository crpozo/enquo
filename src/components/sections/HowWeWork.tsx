import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { DISCOVER, STAGES } from "../../data/services";
import { useReveal } from "../../hooks/useReveal";
import { useLang } from "../../i18n/lang";

/** Per-stage photography (Build keeps the deck art until its photo lands). */
const STAGE_ART: Record<string, string> = {
  Discover: "img/how/discover.jpg",
  Design: "img/how/design.jpg",
  Build: "img/how/build.webp",
  Run: "img/how/run.jpg",
};

/* Design · teal — Build · rose — Run · orange — Discover · lilac (as on /services) */
const TONE: Record<string, string> = { Discover: "lilac", Design: "teal", Build: "rose", Run: "orange" };

/**
 * Stage icons — Enquo's own line marks (client revision 1; the earlier pixel
 * motifs were too close to another firm's). Discover: a compass finding the
 * bearing. Design: a blueprint of connected nodes. Build: blocks stacking
 * up. Run: a pulse kept alive inside a loop.
 */
function StageIcon({ tag }: { tag: string }) {
  const common = {
    viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 2,
    strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true,
  };
  if (tag === "Discover")
    return (
      <svg {...common} className="stg-icon stg-icon--discover">
        <circle cx="24" cy="24" r="18" />
        <path className="stg-icon__move" d="M31.5 16.5 27 27l-10.5 4.5L21 21z" />
        <path d="M24 3v4M24 41v4M3 24h4M41 24h4" opacity="0.55" />
      </svg>
    );
  if (tag === "Design")
    return (
      <svg {...common} className="stg-icon stg-icon--design">
        <rect x="5" y="5" width="38" height="38" rx="5" opacity="0.55" />
        <path d="M14 34V22a8 8 0 0 1 8-8h12" />
        <circle className="stg-icon__move" cx="14" cy="34" r="3.2" />
        <circle className="stg-icon__move" cx="34" cy="14" r="3.2" />
        <path d="M24 34h10V24" opacity="0.55" />
      </svg>
    );
  if (tag === "Build")
    return (
      <svg {...common} className="stg-icon stg-icon--build">
        <rect x="5" y="29" width="16" height="14" rx="2.5" />
        <rect x="27" y="29" width="16" height="14" rx="2.5" />
        <rect className="stg-icon__move" x="16" y="9" width="16" height="14" rx="2.5" />
      </svg>
    );
  return (
    <svg {...common} className="stg-icon stg-icon--run">
      <path className="stg-icon__move" d="M41 20A18 18 0 0 0 9.5 13.5M7 28a18 18 0 0 0 31.500 6.500" />
      <path d="M9 6v8h8M39 42v-8h-8" />
      <path d="M13 24h6l3-6 4 12 3-6h6" opacity="0.8" />
    </svg>
  );
}

const AUTO_MS = 4200;

type JourneyStep = {
  tag: string;
  /** Where "Explore …" leads. */
  to: string;
  statement: string;
  promise: string;
  description: string;
  outcome: string;
  metric: string;
  cards: { title: string; outcome: string }[];
};

/**
 * Stage explorer — four boxed stages on one row; pointing at one (hover,
 * keyboard focus or tap) opens what it offers right below, so the whole
 * section fits in about one screen instead of four scrolled blocks. Until
 * the visitor touches it, it steps through the stages by itself with a
 * progress line on the open one: that motion is the cue that it responds.
 */
function StageExplorer({ steps }: { steps: JourneyStep[] }) {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  // Auto-advance only while in view and untouched; never with reduced motion.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setAuto((a) => (e.isIntersecting ? a || el.dataset.touched !== "1" : false)), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % steps.length), AUTO_MS);
    return () => window.clearTimeout(id);
  }, [auto, active, steps.length]);

  const pick = (i: number) => {
    if (rootRef.current) rootRef.current.dataset.touched = "1";
    setAuto(false);
    setActive(i);
  };

  return (
    <div className="stg" ref={rootRef} data-auto={auto} style={{ "--auto-ms": `${AUTO_MS}ms` } as React.CSSProperties}>
      <div className="stg__tabs" role="tablist" aria-label={t("Delivery stages")}>
        {steps.map((s, i) => (
          <button
            key={s.tag}
            type="button"
            role="tab"
            id={`stg-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`stg-panel-${i}`}
            className={"stg__tab" + (active === i ? " is-active" : "")}
            data-tone={TONE[s.tag]}
            onMouseEnter={() => pick(i)}
            onFocus={() => pick(i)}
            onClick={() => pick(i)}
          >
            <span className="stg__tab-icon"><StageIcon tag={s.tag} /></span>
            <span className="stg__tab-text">
              <span className="stg__tab-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="stg__tab-label">{t(s.tag)}</span>
            </span>
            <span className="stg__tab-toggle" aria-hidden="true" />
            <span className="stg__tab-progress" aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="stg__panels">
        {steps.map((s, i) => (
          <div
            key={s.tag}
            role="tabpanel"
            id={`stg-panel-${i}`}
            aria-labelledby={`stg-tab-${i}`}
            aria-hidden={active !== i}
            className={"stg__panel" + (active === i ? " is-active" : "")}
            data-tone={TONE[s.tag]}
          >
            <div className="stg__body">
              <span className="feat__eyebrow">{t(s.tag)}</span>
              <h3 className="stg__title">{s.promise}</h3>
              {s.cards.length ? (
                <>
                  <span className="how__list-label">{t("What we bring to the work:")}</span>
                  <ul className="stg__items">
                    {s.cards.map((c) => (
                      <li key={c.title}>
                        <span className="feat__item-title">{c.title}</span>
                        <span className="feat__item-outcome">{c.outcome}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <p className="feat__text">{s.description}</p>
                  <p className="how__discover-outcome">
                    <em>{t("Phase outcome")}</em> · {s.outcome}
                  </p>
                </>
              )}
              <Link className="svc-stage__more" to={s.to} tabIndex={active === i ? undefined : -1}>
                {t(`Explore ${s.tag}`)}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </Link>
            </div>
            <figure className="stg__art" aria-hidden="true">
              <img src={import.meta.env.BASE_URL + STAGE_ART[s.tag]} alt="" loading="lazy" />
            </figure>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Our Services — Discover → Design → Build → Run as one interactive
 * explorer (see StageExplorer).
 */
export function HowWeWork() {
  const headRef = useReveal<HTMLDivElement>();
  const closeRef = useReveal<HTMLDivElement>();
  const { t, tr } = useLang();
  const discover = tr(DISCOVER);
  const stages = tr(STAGES);
  const steps: JourneyStep[] = [
    {
      tag: discover.tag, to: "/services#discover", statement: discover.statement, promise: discover.promise,
      description: discover.description, outcome: discover.outcome, metric: "", cards: [],
    },
    ...stages.map((s) => ({
      tag: s.tag, to: `/services/${s.slug}`, statement: s.statement, promise: s.promise,
      description: "", outcome: s.phaseOutcome, metric: s.metric, cards: s.cards,
    })),
  ];

  return (
    <section className="how section" id="services">
      <div className="px-glow px-glow--how" data-parallax="0.1" aria-hidden="true" />
      <div className="wrap-lg">
        <div className="sec-label">
          <span className="num">{t("03 / Our services")}</span>
          <span>{t("Discover")} · {t("Design")} · {t("Build")} · {t("Run")}</span>
          <span className="dash" />
        </div>

        <div className="how__head reveal" ref={headRef}>
          <h2 className="how__title">
            {t("How")} <em>{t("we work")}</em>
          </h2>
          <p className="how__sub">
            {t("Start where you need us. We bring the right capabilities and stay accountable as the work evolves.")}
          </p>
        </div>

        <StageExplorer steps={steps} />

        {/* Demo band — full-bleed violet, edge to edge of the viewport. */}
        <div className="do__close do-band reveal" ref={closeRef}>
          <div className="do-band__text">
            <h3 className="do-band__title">{t("Want to see what Enquo could do for your business?")}</h3>
            <p className="do-band__copy">
              {t("Different challenges call for different capabilities. We bring the right expertise together based on your business priorities.")}
            </p>
          </div>
          <div className="do-band__cta">
            <Link className="btn btn--primary" to="/demo">
              {t("Try our demo")}
              <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
