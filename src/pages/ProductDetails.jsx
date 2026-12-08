
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { useLanguage } from "../localization/LanguageContext";
import frenchProducts from "../data/products/fr";
import arabicProducts from "../data/products/ar";
import frenchCategories from "../data/categories/fr";
import arabicCategories from "../data/categories/ar";

import ProductGrid from "../components/product/ProductGrid";

function ProductDetails() {
  const { id } = useParams();
  const { language, direction, t } = useLanguage();

  // Select data according to the current language
  const products = language === "ar" ? arabicProducts : frenchProducts;
  const categories = language === "ar" ? arabicCategories : frenchCategories;

  // Find the selected product
  const product = products.find((item) => item.id === Number(id));

  // Handle invalid product ID
  if (!product) {
    return (
      <section
        dir={direction}
        className="flex min-h-[70vh] items-center justify-center bg-[var(--color-background)] px-6 py-20"
      >
        <div className="max-w-lg text-center">
          <h1 className="font-[var(--font-heading)] text-3xl font-bold text-[var(--color-text)]">
            {t("productDetails.notFound")}
          </h1>

          <p className="mt-4 text-[var(--color-muted)]">
            {t("productDetails.notFoundDescription")}
          </p>

          <Link
            to="/menu"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-secondary)]"
          >
            {direction === "rtl" ? (
              <ArrowRight size={17} />
            ) : (
              <ArrowLeft size={17} />
            )}
            {t("productDetails.backToMenu")}
          </Link>
        </div>
      </section>
    );
  }

  // Find product category
  const category = categories.find(
    (item) => item.id === product.categoryId,
  );

  // Find other products from the same category
  const relatedProducts = products
    .filter(
      (item) =>
        item.categoryId === product.categoryId &&
        item.id !== product.id,
    )
    .slice(0, 4);

  return (
    <section
      dir={direction}
      className="min-h-screen bg-[var(--color-background)] px-6 py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Back to Menu */}
        <Link
          to="/menu"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-muted)] transition hover:text-[var(--color-primary)]"
        >
          {direction === "rtl" ? (
            <ArrowRight size={18} />
          ) : (
            <ArrowLeft size={18} />
          )}
          {t("productDetails.backToMenu")}
        </Link>

        {/* Product Information */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          {/* Product Image */}
          <div className="overflow-hidden rounded-3xl bg-[var(--color-surface)]">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square w-full  object-cover"
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col items-start">
            {category && (
              <span className="rounded-full bg-[var(--color-primary)]/10 px-4 py-2 text-xs font-bold text-[var(--color-primary)]">
                {category.name}
              </span>
            )}

            <h1 className="mt-5 font-[var(--font-heading)] text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <p className="mt-6 text-base leading-8 text-[var(--color-muted)]">
              {product.description}
            </p>

            <div className="mt-8 h-px w-full bg-[var(--color-border)]" />

            {/* Price */}
            <div className="mt-6 flex items-center gap-2">
              <span className="text-sm font-medium text-[var(--color-muted)]">
                {t("productDetails.price")}
              </span>

              <p className="text-2xl font-bold text-[var(--color-primary)]">
                {product.price} {t("common.currency")}
              </p>
            </div>

            {/* Back to Menu CTA */}
            <Link
              to="/menu"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-8 py-4 text-sm font-bold text-white transition duration-300 hover:bg-[var(--color-secondary)] sm:w-auto"
            >
              {t("productDetails.backToMenu")}
            </Link>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24">
            <div className="mb-8">
              <span className="text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)]">
                {t("productDetails.discoverMore")}
              </span>

              <h2 className="mt-2 font-[var(--font-heading)] text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
                {t("productDetails.relatedProducts")}
              </h2>
            </div>

            <ProductGrid
              products={relatedProducts}
              variant="default"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductDetails;
