import { Link } from "react-router-dom";

import { useReveal } from "../../hooks/useReveal";
import { useLang } from "../../i18n/lang";

/**
 * The Problem — execution depends on connected systems. The three failure
 * modes and their cost figures were dropped in the client's revision 1; the
 * section now leads straight to the case studies.
 */
export function WhatWeFix() {
  const ledeRef = useReveal<HTMLDivElement>();
  const { t } = useLang();

  return (
    <section className="fix section" id="fix">
      <div className="px-glow px-glow--fix" data-parallax="0.08" aria-hidden="true" />
      <div className="wrap-lg">
        <div className="sec-label">
          <span className="num">{t("01 / The problem")}</span>
          <span>{t("Stated plainly")}</span>
          <span className="dash" />
        </div>

        <div className="fix__lede fix__lede--media reveal" ref={ledeRef}>
          <div>
            <h2 className="fix__title">
              {t("Execution depends on")} <em>{t("connected systems.")}</em>
            </h2>
            <p className="fix__sub">
              {t("When systems operate in isolation, decisions slow down and manual work fills the gaps.")}
            </p>
          </div>
          <figure className="fix__media" aria-hidden="true">
            <img
              data-parallax-img
              src={import.meta.env.BASE_URL + "img/problem.webp"}
              alt=""
              loading="lazy"
            />
          </figure>
        </div>

        <p className="fix__close">
          {t("We connect the systems behind the work, so data and context can move across the enterprise.")}{" "}
          <Link className="fix__link" to="/case-studies">
            {t("See how we work")}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </p>
      </div>
    </section>
  );
}
