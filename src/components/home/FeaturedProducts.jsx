
import { useRef } from "react";

import snackConfig from "../../config/snack.config";

import frenchProducts from "../../data/products/fr";
import arabicProducts from "../../data/products/ar";

import { getProductVariant } from "../../utils/layout";
import { useLanguage } from "../../localization/LanguageContext";

import { gsap, useGSAP } from "../../animations/gsap";

import ProductGrid from "../product/ProductGrid";
import ProductList from "../product/ProductList";
import ProductShowcase from "../product/ProductShowcase";

function FeaturedProducts() {
  const productsRef = useRef(null);

  const variant = getProductVariant(snackConfig.layout);
  const { t, direction, language } = useLanguage();

  const products = language === "ar" ? arabicProducts : frenchProducts;

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.from(".products-heading", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: productsRef.current,
        start: "top 80%",
        once: true,
      },
    });

    gsap.from(".product-card", {
      y: 50,
      opacity: 0,
      scale: 0.96,
      duration: 0.7,
      stagger: 0.12,
      ease: "back.out",
      scrollTrigger: {
        trigger: productsRef.current,
        start: "top 50%",
        once: true,
      },
    });
  }, { scope: productsRef, dependencies: [language, variant], revertOnUpdate: true });

  return (
    <section
      ref={productsRef}
      id="menu"
      dir={direction}
      className="bg-[var(--color-background)] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="products-heading mb-12 text-center">
          <span className="font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
            {t("common.featuredProductsTitle")}
          </span>

          <h2 className="mt-2 font-[var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            {t("home.featuredHeading")}
          </h2>
        </div>

        {/* Products Layout */}
        {variant === "grid" && <ProductGrid products={products} />}

        {variant === "list" && <ProductList products={products} />}

        {variant === "showcase" && <ProductShowcase products={products} />}

      </div>
    </section>
  );
}

export default FeaturedProducts;
