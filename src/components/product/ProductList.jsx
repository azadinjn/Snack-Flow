import { Link } from "react-router-dom";
import { useLanguage } from "../../localization/LanguageContext";

function ProductList({ products }) {
  const { t, direction } = useLanguage();

  if (!products?.length) return null;

  return (
    <div dir={direction} className="flex flex-col gap-4">
      {products.map((product) => (
        <article
          key={product.id}
          className="product-card group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-lg sm:flex-row"
        >
          {/* Product Image */}
          <div className="shrink-0 overflow-hidden sm:w-44">
            <Link to={`/menu/${product.id}`}>
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full sm:min-h-40"
            />
            </Link>
          </div>

          {/* Product Information */}
          <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="min-w-0">
              <Link to={`/menu/${product.id}`}>
              <h3 className="font-[var(--font-heading)] text-lg font-bold text-[var(--color-text)]">
                {product.name}
              </h3>
              </Link>

              <p className="mt-1.5 line-clamp-2 max-w-2xl text-sm leading-6 text-[var(--color-muted)]">
                {product.description}
              </p>
            </div>

            {/* Price and Action */}
            <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
              <p className="font-bold text-[var(--color-primary)]">
                {product.price} {t("common.currency")}
              </p>

              <button
                type="button"
                className="rounded-full bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[var(--color-secondary)] sm:text-sm"
              >
                <Link to={`/menu/${product.id}`}>
                  {t("common.viewDetails")}
                </Link>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ProductList;
