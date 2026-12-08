
import { useRef } from "react";
import { useLanguage } from "../../../localization/LanguageContext";
import { gsap, useGSAP } from "../../../animations/gsap";

function CenteredHero() {
  const { t, direction } = useLanguage();

  const heroRef = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      // Text entrance animation
      gsap.from(".hero-animate", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "bounce.out",
      });

      // Hero image reveal
      gsap.from(".hero-image", {
        y: 50,
        opacity: 0,
        scale: 0.96,
        duration: 1.2,
        delay: 0.6,
        ease: "power3.out",
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      id="home"
      dir={direction}
      className="overflow-hidden bg-[var(--color-background)] px-5 pb-16 pt-20 sm:pb-10 sm:pt-15"
    >
      <div className="mx-auto max-w-[1100px] text-center">

        {/* Eyebrow */}
        <div className="hero-animate flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[var(--color-primary)]" />

          <span className="font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
            {t("home.heroBadge")}
          </span>

          <span className="h-px w-8 bg-[var(--color-primary)]" />
        </div>

        {/* Heading */}
        <h1 className="hero-animate mx-auto mt-7 max-w-4xl font-[var(--font-heading)] text-5xl font-bold leading-[1.15] tracking-tight text-[var(--color-text)] sm:text-6xl lg:text-7xl xl:text-[84px]">
          {t("home.heroTitleStart")}{" "}
          <span className="font-semibold italic text-[var(--color-primary)]">
            {t("home.heroTitleHighlight")}
          </span>
          {t("home.heroTitleEnd")}
        </h1>

        {/* Description */}
        <p className="hero-animate mx-auto mt-7 max-w-xl text-base leading-8 text-[var(--color-muted)] sm:text-lg sm:leading-9">
          {t("home.heroDescription")}
        </p>

        {/* Actions */}
        <div className="hero-animate mt-9 flex flex-wrap items-center justify-center gap-4">

           <Link
              to="/menu"
            className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] px-8 py-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(210,86,45,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-secondary)]"
          >
            {t("home.heroPrimaryButton")}

            <span className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
              →
            </span>
          </Link>

          <a
            href="#categories"
            className="group inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[var(--color-text)] transition-colors duration-300 hover:text-[var(--color-primary)]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E7E2] bg-white transition-all duration-300 group-hover:border-[var(--color-primary)]">
              ↗
            </span>

            {t("home.heroSecondaryButton")}
          </a>
        </div>

      </div>

      {/* Wide Hero Image */}
      <div className="relative mx-auto mt-16 max-w-[1200px] sm:mt-20">

        <div className="hero-image relative overflow-hidden rounded-[28px] sm:rounded-[40px]">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&auto=format&fit=crop&q=85"
            alt={t("home.heroDescription")}
            className="h-[280px] w-full object-cover sm:h-[420px] lg:h-[540px]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        {/* Decorative Shape */}
        <div className="absolute -bottom-6 -end-5 -z-10 h-32 w-32 rounded-full bg-[var(--color-primary)]/10 blur-2xl sm:h-48 sm:w-48" />

      </div>
    </section>
  );
}

export default CenteredHero;
