
import { useLanguage } from "../../localization/LanguageContext";

function ProductGrid({ products }) {
  const { t, direction } = useLanguage();

  return (
    <div
      dir={direction}
      className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
    >
      {products.map((product) => (
        <article
          key={product.id}
          className="group overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1"
        >
          {/* Product Image */}
          <div className="relative overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[260px]"
            />
          </div>

          {/* Product Information */}
          <div className="p-5 sm:p-6">
            <h3 className="font-[var(--font-family)] text-xl font-bold text-[var(--color-text)]">
              {product.name}
            </h3>

            <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-[var(--color-muted)]">
              {product.description}
            </p>

            {/* Price */}
            <div className="mt-5 flex items-center justify-between gap-3">
              <p className="text-lg font-bold text-[var(--color-primary)]">
                {product.price} {t("common.currency")}
              </p>

              <button
                type="button"
                className="rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[var(--color-secondary)]"
              >
                {t("common.addToCart")}
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ProductGrid;
