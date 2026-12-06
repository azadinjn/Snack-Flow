
import { useRef } from "react";

import { useLanguage } from "../../localization/LanguageContext";

import snackConfig from "../../config/snack.config";
import { getAboutVariant } from "../../utils/layout";

import { gsap, useGSAP } from "../../animations/gsap";

function About() {
  const { t, direction, language } = useLanguage();
  const aboutRef = useRef(null);

  const variant = getAboutVariant(snackConfig.layout);

  const image =
    "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80";

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.from(".about-content", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "bounce.out",
      scrollTrigger: {
        trigger: aboutRef.current,
        start: "top 50%",
        once: true,
      },
    });

    gsap.from(".about-image", {
      x: direction === "rtl" ? -60 : 60,
      opacity: 0,
      scale: 0.96,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: aboutRef.current,
        start: "top 50%",
        once: true,
      },
    });
  }, {
    scope: aboutRef,
    dependencies: [language, direction, variant],
    revertOnUpdate: true,
  });

  return (
    <section
      ref={aboutRef}
      id="about"
      dir={direction}
      className="bg-[var(--color-surface)] px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Split Variant */}
        {variant === "split" && (
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

            {/* Image */}
            <div className="about-image relative mx-auto w-full max-w-xl">
              <div className="overflow-hidden rounded-[32px]">
                <img
                  src={image}
                  alt={t("common.aboutTitle")}
                  loading="lazy"
                  className="h-[350px] w-full object-cover sm:h-[460px]"
                />
              </div>

              <div className="absolute -bottom-5 end-5 -z-10 h-full w-full rounded-[32px] bg-[var(--color-background)]" />
            </div>

            {/* Content */}
            <div className="pt-4 lg:py-8">
              <span className="about-content inline-block font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
                {t("common.aboutTitle")}
              </span>

              <h2 className="about-content mt-3 font-[var(--font-heading)] text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
                {t("home.aboutHeading")}
              </h2>

              <p className="about-content mt-6 max-w-xl text-base leading-8 text-[var(--color-muted)]">
                {t("common.aboutDescription")}
              </p>
            </div>
          </div>
        )}

        {/* Centered Variant */}
        {variant === "centered" && (
          <div className="mx-auto max-w-4xl text-center">

            <span className="about-content inline-block font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
              {t("common.aboutTitle")}
            </span>

            <h2 className="about-content mt-3 font-[var(--font-heading)] text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
              {t("home.aboutHeading")}
            </h2>

            <p className="about-content mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--color-muted)]">
              {t("common.aboutDescription")}
            </p>

            <div className="about-image mt-12 overflow-hidden rounded-[32px]">
              <img
                src={image}
                alt={t("common.aboutTitle")}
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[460px]"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default About;
