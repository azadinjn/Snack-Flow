
import { useRef } from "react";
import { useLanguage } from "../../../localization/LanguageContext";
import snackConfig from "../../../config/snack.config";
import { gsap, useGSAP } from "../../../animations/gsap";
import { Link } from "react-router-dom";


function SplitHero() {
  const { t, direction } = useLanguage();

  const heroRef = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      // Content entrance animation
      gsap.from(".hero-animate", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "bounce.out",
      });

      // Image entrance animation
      gsap.from(".hero-image", {
        x: direction === "rtl" ? -60 : 60,
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
        delay: 0.3,
        ease: "power3.out",
      });
    },
    { scope: heroRef, dependencies: [direction] }
  );

  return (
    <section
      ref={heroRef}
      id="home"
      dir={direction}
      className="overflow-hidden bg-[var(--color-background)]"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 md:px-10 md:py-20 lg:grid-cols-2 lg:gap-16 lg:px-14">

        {/* Hero Content */}
        <div className="relative z-10 max-w-2xl">

          {/* Hero Eyebrow */}
          <div className="hero-animate flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--color-primary)]" />

            <span className="font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
              {t("home.heroBadge")}
            </span>
          </div>

          {/* Hero Heading */}
          <h1 className="hero-animate mt-7 max-w-2xl font-[var(--font-heading)] text-5xl font-bold leading-[1.12] tracking-tight text-[var(--color-text)] sm:text-6xl lg:text-7xl xl:text-[82px]">
            <span className="block">{t("home.heroTitleStart")}</span>

            <span className="mt-1 block font-semibold italic text-[var(--color-primary)]">
              {t("home.heroTitleHighlight")}
              {t("home.heroTitleEnd")}
            </span>
          </h1>

          {/* Hero Description */}
          <p className="hero-animate mt-7 max-w-[460px] text-base leading-8 text-[var(--color-muted)] sm:text-lg sm:leading-9">
            {t("home.heroDescription")}
          </p>

          {/* Hero Actions */}
          <div className="hero-animate mt-9 flex flex-wrap items-center gap-4">

            {/* Primary Button */}
            <Link
              to="/menu"
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] px-8 py-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(210,86,45,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-secondary)]"
            >
              {t("home.heroPrimaryButton")}

              <span className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                →
              </span>
            </Link>

            {/* Secondary Button */}
            <a
              href="#categories"
              className="group inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[var(--color-text)] transition-colors duration-300 hover:text-[var(--color-primary)]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E7E2] bg-white transition-all duration-300 group-hover:border-[var(--color-primary)]">
                <span className="text-lg">↗</span>
              </span>

              {t("home.heroSecondaryButton")}
            </a> 
          </div>

          {/* Decorative detail */}
          <div className="hero-animate mt-12 hidden items-center gap-3 sm:flex">
            <div className="h-px w-12 bg-[var(--color-primary)]" />

            <span className="text-xs font-medium tracking-widest text-[var(--color-muted)]">
              {snackConfig.identity.slogan}
            </span>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-image relative mx-auto w-full max-w-[620px] lg:me-0">

          {/* Main Image */}
          <div className="relative overflow-hidden rounded-[48%_48%_28px_28px]">
            <img
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
              alt="Delicious freshly prepared burger"
              className="h-[380px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[480px] lg:h-[560px]"
            />
          </div>

          {/* Floating Decorative Shape */}
          <div className="absolute -end-5 top-10 -z-10 h-32 w-32 rounded-full bg-[#E9B89B]/40 blur-2xl sm:h-44 sm:w-44" />
        </div>

      </div>
    </section>
  );
}

export default SplitHero;
