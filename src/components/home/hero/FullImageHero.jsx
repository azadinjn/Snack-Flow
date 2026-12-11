
import { useRef } from "react";
import { useLanguage } from "../../../localization/LanguageContext";
import { gsap, useGSAP } from "../../../animations/gsap";
import { Link } from "react-router-dom";

function FullImageHero() {
  const { t, direction } = useLanguage();

  const heroRef = useRef(null);

  useGSAP(
    () => {
      // Respect users who prefer reduced motion
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      // Background image animation
      gsap.from(".hero-image", {
        opacity: 0,
        scale: 1.08,
        duration: 1.5,
        ease: "power2.out",
      });

      // Content entrance animation
      gsap.from(".hero-animate", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "bounce.out",
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      id="home"
      dir={direction}
      className="bg-[var(--color-background)] px-4 py-6 sm:px-8 sm:py-8"
    >
      <div className="relative mx-auto flex min-h-[580px] max-w-[1440px] items-center justify-center overflow-hidden rounded-[32px] bg-[#291A12] px-6 py-20 sm:min-h-[680px] sm:rounded-[48px] sm:px-12">

        {/* Background Image */}
        <img
          src="https://www.nejlepsiveci.cz/fotky/nejlep-restaurace-v-praze-obrazek2.jpg"
          alt={t("home.heroDescription")}
          className="hero-image absolute inset-0 h-full w-full object-cover"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#291A12]/45 via-[#291A12]/40 to-[#291A12]/75" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-4xl text-center">

          {/* Eyebrow */}
          <div className="hero-animate flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#D2562D]" />

            <span className="font-[var(--font-accent)] text-lg text-white">
              {t("home.heroBadge")}
            </span>

            <span className="h-px w-8 bg-[#D2562D]" />
          </div>

          {/* Heading */}
          <h1 className="hero-animate mt-8 font-[var(--font-heading)] text-5xl font-bold leading-[1.15] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[88px]">
            {t("home.heroTitleStart")}{" "}
            <span className="font-semibold italic text-[#F2A184]">
              {t("home.heroTitleHighlight")}
            </span>
            {t("home.heroTitleEnd")}
          </h1>

          {/* Description */}
          <p className="hero-animate mx-auto mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
            {t("home.heroDescription")}
          </p>

          {/* Actions */}
          <div className="hero-animate mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-secondary)]"
            >
              {t("home.heroPrimaryButton")}

              <span className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                →
              </span>
            </Link>

            <a
              href="#categories"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#291A12]"
            >
              {t("home.heroSecondaryButton")}
            </a>
          </div>
        </div>

        {/* Bottom Decoration */}
        <div className="hero-animate absolute bottom-7 start-8 hidden items-center gap-3 text-xs font-medium tracking-widest text-white/70 sm:flex">
          <span className="h-px w-8 bg-[#F2A184]" />
          <span>FRESH FOOD · GOOD MOOD</span>
        </div>

      </div>
    </section>
  );
}

export default FullImageHero;
