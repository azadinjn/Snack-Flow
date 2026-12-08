import { Link } from "react-router-dom";
import { useLanguage } from "../../localization/LanguageContext";

function ProductGrid({ products, variant = "default" }) {
  const { t, direction } = useLanguage();

  const isCompact = variant === "compact";

  if (!products?.length) return null;

  return (
    <div
  className={`grid ${
    isCompact
      ? "grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
  } gap-4`}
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
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  isCompact ? "h-32 sm:h-60" : "h-40 sm:h-44"
                }`}
              />
            </div>

            {/* Product Information */}
            <div className={isCompact ? "px-3 py-3" : "p-4"}>
              <h3
                className={`line-clamp-1 font-[var(--font-heading)] font-bold text-[var(--color-text)] ${
                  isCompact ? "text-base" : "text-lg"
                }`}
              >
                {product.name}
              </h3>

              <p
                className={`mt-1.5 line-clamp-2 text-[var(--color-muted)] ${
                  isCompact
                    ? "min-h-9 text-xs leading-4"
                    : "min-h-10 text-sm leading-5"
                }`}
              >
                {product.description}
              </p>
            </div>
          </Link>

          {/* Product Price and Details */}
          <div
            className={`flex items-center justify-between gap-1 ${
              isCompact
                ? "px-2 pb-3 min-[450px]:gap-2 min-[450px]:px-3"
                : "px-3 pb-3 min-[450px]:gap-2 min-[450px]:px-4 min-[450px]:pb-4"
            }`}
          >
            <p
              className={`min-w-0 font-bold text-[var(--color-primary)] ${
                isCompact
                  ? "text-xs min-[450px]:text-sm"
                  : "text-xs min-[450px]:text-base"
              }`}
            >
              {product.price} {t("common.currency")}
            </p>

            <Link
              to={`/menu/${product.id}`}
              className={`shrink-0 rounded-full bg-[var(--color-primary)] text-center font-semibold text-white transition-colors duration-300 hover:bg-[var(--color-secondary)] ${
                isCompact
                  ? "px-2 py-1.5 text-[10px] min-[450px]:px-3 min-[450px]:py-2 min-[450px]:text-xs"
                  : "px-2 py-1.5 text-[10px] min-[450px]:px-4 min-[450px]:py-2 min-[450px]:text-xs sm:text-sm"
              }`}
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
