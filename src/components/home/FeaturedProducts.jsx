import { useRef } from "react";
import { Link } from "react-router-dom";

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

  // Display products on the homepage
  const featuredProducts = products.filter((product) => product.featured);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".products-heading", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: productsRef.current,
          start: "top 50%",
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
    },
    {
      scope: productsRef,
      dependencies: [language, variant],
      revertOnUpdate: true,
    },
  );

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

        {/* Featured Products */}
        {variant === "grid" && <ProductGrid products={featuredProducts.slice(0, 8)} />}

        {variant === "list" && <ProductList products={featuredProducts.slice(0, 4)} />}

        {variant === "showcase" && (
          <ProductShowcase products={featuredProducts.slice(0, 5)} />
        )}

        {/* View All Products Button */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/menu"
            className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] px-8 py-4 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {t("home.viewAllProducts")}

            <span className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
              {direction === "rtl" ? "←" : "→"}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;
