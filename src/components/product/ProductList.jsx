
import { useLanguage } from "../../localization/LanguageContext";

function ProductList({ products }) {
  const { t, direction } = useLanguage();

  return (
    <div
      dir={direction}
      className="flex flex-col gap-5"
    >
      {products.map((product) => (
        <article
          key={product.id}
          className="group flex flex-col overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 sm:flex-row"
        >
          {/* Product Image */}
          <div className="shrink-0 overflow-hidden sm:w-56">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full sm:min-h-44"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-7">

            <div className="min-w-0">
              <h3 className="font-[var(--font-family)] text-xl font-bold text-[var(--color-text)]">
                {product.name}
              </h3>

              <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
                {product.description}
              </p>
            </div>

            {/* Price and Action */}
            <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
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

export default ProductList;
