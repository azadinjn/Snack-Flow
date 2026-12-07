
import { Link } from "react-router-dom";
import { useLanguage } from "../../localization/LanguageContext";

function ProductGrid({ products }) {
  const { t, direction } = useLanguage();

  if (!products?.length) return null;

  return (
    <div
      dir={direction}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {products.map((product) => (
        <article
          key={product.id}
          className="product-card group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-lg"
        >
          <Link
            to={`/menu/${product.id}`}
            className="block"
            aria-label={`${t("common.viewDetails")}: ${product.name}`}
          >
            {/* Product Image */}
            <div className="overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-44"
              />
            </div>

            {/* Product Information */}
            <div className="p-4">
              <h3 className="line-clamp-1 font-[var(--font-heading)] text-lg font-bold text-[var(--color-text)]">
                {product.name}
              </h3>

              <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-5 text-[var(--color-muted)]">
                {product.description}
              </p>
            </div>
          </Link>

          {/* Product Price and Details */}
          <div className="flex items-center justify-between gap-2 px-4 pb-4">
            <p className="text-base font-bold text-[var(--color-primary)]">
              {product.price} {t("common.currency")}
            </p>

            <Link
              to={`/menu/${product.id}`}
              className="rounded-full bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[var(--color-secondary)] sm:text-sm"
            >
              {t("common.viewDetails")}
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ProductGrid;
