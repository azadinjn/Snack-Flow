import { useRef } from "react";
import { useLanguage } from "../../localization/LanguageContext";

import frenchCategories from "../../data/categories/fr";
import arabicCategories from "../../data/categories/ar";

import snackConfig from "../../config/snack.config";
import { getCategoriesVariant } from "../../utils/layout";

import { gsap, useGSAP } from "../../animations/gsap";

function Categories() {
  const { t, direction, language } = useLanguage();

  const categoriesRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const horizontalTweenRef = useRef(null);

  const categories = language === "ar" ? arabicCategories : frenchCategories;

  const variant = getCategoriesVariant(snackConfig.layout);
  const isHorizontal = variant === "horizontal";

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      // Heading animation
      gsap.from(".categories-heading", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: categoriesRef.current,
          start: "top 80%",
          once: true,
        },
      });

      // Category cards entrance animation
      gsap.from(".category-card", {
        y: 50,
        opacity: 0,
        scale: 0.96,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: categoriesRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // Horizontal movement - Desktop and Mobile
      if (isHorizontal) {
        const viewport = viewportRef.current;
        const track = trackRef.current;

        if (!viewport || !track) return;

        const travelDistance = track.scrollWidth - viewport.clientWidth;

        if (travelDistance <= 0) return;

        const movementX =
          direction === "rtl" ? travelDistance : -travelDistance;

        horizontalTweenRef.current = gsap.to(track, {
          x: movementX,
          duration: 10,
          ease: "none",
          repeat: -1,
          yoyo: true,
          scrollTrigger: {
            trigger: viewport,
            start: "top 80%",
            end: "bottom top",
            toggleActions: "play pause resume pause",
          },
        });

        // Pause animation on hover
        const pauseAnimation = () => horizontalTween.pause();
        const resumeAnimation = () => horizontalTween.resume();

        viewport.addEventListener("mouseenter", pauseAnimation);
        viewport.addEventListener("mouseleave", resumeAnimation);

        // Clean up event listeners
        return () => {
          viewport.removeEventListener("mouseenter", pauseAnimation);
          viewport.removeEventListener("mouseleave", resumeAnimation);
        };
      }
    },
    {
      scope: categoriesRef,
      dependencies: [language, variant, direction],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={categoriesRef}
      id="categories"
      dir={direction}
      className="bg-[var(--color-background)] px-5 py-20 sm:px-8 lg:py-15"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <div className="categories-heading mb-10 flex items-center justify-center gap-6">
          <div className="text-center">
            <span className="font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
              {t("common.categoriesTitle")}
            </span>

            <h2 className="mt-2 font-[var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
              {t("home.categoriesHeading")}
            </h2>
          </div>
        </div>

        {/* Horizontal Categories */}
        {isHorizontal ? (
          <div
            ref={viewportRef}
            onMouseEnter={() => horizontalTweenRef.current?.pause()}
            onMouseLeave={() => horizontalTweenRef.current?.resume()}
            onTouchStart={() => horizontalTweenRef.current?.pause()}
            onTouchEnd={() => horizontalTweenRef.current?.resume()}
            onTouchCancel={() => horizontalTweenRef.current?.resume()}
            className="overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:overflow-hidden"
          >
            <div ref={trackRef} className="flex w-max gap-5">
              {categories.map((category) => (
                <article
                  key={category.id}
                  className="category-card group relative h-[250px] w-[210px] shrink-0 overflow-hidden rounded-[24px] sm:h-[290px] sm:w-[240px]"
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#291A12]/80 via-[#291A12]/10 to-transparent" />

                  <h3 className="absolute inset-x-0 bottom-0 p-5 font-[var(--font-heading)] text-xl font-bold text-white sm:text-2xl">
                    {category.name}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        ) : (
          /* Grid Categories */
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((category) => (
              <article
                key={category.id}
                className="category-card group relative h-[220px] overflow-hidden rounded-[24px] sm:h-[270px]"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#291A12]/80 via-[#291A12]/10 to-transparent" />

                <h3 className="absolute inset-x-0 bottom-0 p-5 font-[var(--font-heading)] text-xl font-bold text-white sm:text-2xl">
                  {category.name}
                </h3>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Categories;
