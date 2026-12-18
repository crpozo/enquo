import { Link, Navigate, useParams } from "react-router-dom";

import { LazyVideo } from "../components/LazyVideo";
import { PlatformsStrip } from "../components/sections/PlatformsStrip";
import { STAGES, type Stage } from "../data/services";
import { useParallax } from "../hooks/useParallax";
import { useReveal } from "../hooks/useReveal";
import { useLang } from "../i18n/lang";

/* Design · teal — Build · rose — Run · orange (same tones as /services) */
const TONE: Record<string, string> = { Design: "teal", Build: "rose", Run: "orange" };

const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

/**
 * One page per service stage (/services/design, /build, /run), added in
 * client revision 1: hero (video once the client's file is in, the stage
 * image until then), what the stage is for, how it helps, its five
 * capabilities, the platforms band and the hand-off to the next stage.
 */
export function ServiceDetailPage() {
  const { slug } = useParams();
  const raw = STAGES.find((s) => s.slug === slug);
  if (!raw) return <Navigate to=".." relative="path" replace />;
  // Keyed so going from one stage to the next remounts the page and its
  // reveal hooks run again for the new content.
  return <StagePage raw={raw} key={raw.slug} />;
}

function StagePage({ raw }: { raw: Stage }) {
  const parallaxRef = useParallax<HTMLDivElement>();
  const heroRef = useReveal<HTMLDivElement>();
  const aboutRef = useReveal<HTMLDivElement>();
  const capsRef = useReveal<HTMLOListElement>();
  const nextRef = useReveal<HTMLDivElement>();
  const { t, tr } = useLang();

  const stage = tr(raw);
  const d = stage.detail;
  const next = STAGES.find((s) => s.slug === d.next.slug)!;
  const image = stage.media ? import.meta.env.BASE_URL + stage.media.src : undefined;

  return (
    <div className="svc-detail" data-tone={TONE[stage.tag]} ref={parallaxRef}>
      <section className="page-hero sd-hero section" id="top">
        <div className="page-hero__art" aria-hidden="true">
          {d.video ? (
            <LazyVideo src={import.meta.env.BASE_URL + d.video} poster={import.meta.env.BASE_URL + d.video.replace(/\.mp4$/, ".webp")} />
          ) : (
            image && <img src={image} alt="" data-parallax-img />
          )}
          <div className="page-hero__art-tint" />
        </div>
        <div className="wrap-lg">
          <div className="page-hero__inner reveal" ref={heroRef}>
            <Link className="sd-hero__back" to="/services">
              <span aria-hidden="true">←</span> {t("All services")}
            </Link>
            <span className="sd-hero__tag">{t(stage.tag)}</span>
            <h1 className="page-hero__title sd-hero__title">{stage.statement}</h1>
            <p className="page-hero__lead">{d.lead}</p>
          </div>
        </div>
      </section>

      <section className="section sd-block" id="about">
        <div className="wrap-lg">
          <div className="sd-about reveal" ref={aboutRef}>
            <div className="sd-about__text">
              <h2 className="sd-title">{d.aboutTitle}</h2>
              {d.about.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="sd-about__benefits">
              <span className="sd-label">{t("How this helps your business")}</span>
              <ul>
                {d.benefits.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section sd-block sd-block--shade" id="capabilities">
        <div className="wrap-lg">
          <div className="sd-caps__head">
            <h2 className="sd-title">{t("Our capabilities")}</h2>
            <p>{d.capabilitiesIntro}</p>
          </div>
          <ol className="sd-caps reveal" ref={capsRef}>
            {stage.cards.map((c, i) => (
              <li className="sd-cap" key={c.title} style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="sd-cap__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="sd-cap__title">{c.title}</h3>
                <p className="sd-cap__outcome">{c.outcome}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-tech section sd-platforms" id="technology">
        <PlatformsStrip />
        <div className="wrap-lg">
          <p className="sd-platforms__copy">{d.platformsCopy}</p>
        </div>
      </section>

      <section className="section sd-next" id="next" data-tone={TONE[next.tag]}>
        <div className="wrap-lg">
          <div className="sd-next__inner reveal" ref={nextRef}>
            <div>
              <span className="sd-label">{d.next.question}</span>
              <h2 className="sd-next__title">
                {t("Explore")} <em>{t(next.tag)}</em>
              </h2>
              <p className="sd-next__copy">{d.next.copy}</p>
            </div>
            <Link className="btn btn--primary" to={`/services/${next.slug}`}>
              {d.next.cta}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
