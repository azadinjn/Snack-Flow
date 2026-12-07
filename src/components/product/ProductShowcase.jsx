import { Link } from "react-router-dom";
import { useLanguage } from "../../localization/LanguageContext";

function ProductShowcase({ products }) {
  const { t, direction } = useLanguage();

  if (!products?.length) return null;

  const featuredProduct = products[0];
  const otherProducts = products.slice(1);

  return (
    <div dir={direction} className="space-y-7">
      {/* Main Featured Product */}
      <article className="product-card group grid overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] md:grid-cols-2">
        {/* Featured Image */}
        <div className="relative h-56 overflow-hidden sm:h-72 md:h-full md:min-h-[320px]">
          <Link to={`/menu/${featuredProduct.id}`}>
            <img
              src={featuredProduct.image}
              alt={featuredProduct.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          
          <div className="absolute inset-0 bg-gradient-to-t from-[#291A12]/30 to-transparent" />
          </Link>
        </div>

        {/* Featured Information */}
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <span className="font-[var(--font-accent)] text-base text-[var(--color-primary)]">
            {t("home.featuredProductLabel")}
          </span>
          <Link to={`/menu/${featuredProduct.id}`}>
            <h3 className="mt-3 font-[var(--font-heading)] text-2xl font-bold leading-tight text-[var(--color-text)] sm:text-3xl">
              {featuredProduct.name}
            </h3>
          </Link>
          <p className="mt-3 line-clamp-3 max-w-lg text-sm leading-7 text-[var(--color-muted)]">
            {featuredProduct.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xl font-bold text-[var(--color-primary)]">
              {featuredProduct.price} {t("common.currency")}
            </p>

            <button
              type="button"
              className="rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[var(--color-secondary)]"
            >
              <Link to={`/menu/${featuredProduct.id}`}>
                {t("common.viewDetails")}
              </Link>
            </button>
          </div>
        </div>
      </article>

      {/* Other Products */}
      {otherProducts.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {otherProducts.map((product) => (
            <article
              key={product.id}
              className="product-card group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <Link to={`/menu/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-44"
                  />
                </Link>
              </div>

              <div className="p-4">
                <Link to={`/menu/${product.id}`}>
                  <h3 className="line-clamp-1 font-[var(--font-heading)] text-lg font-bold text-[var(--color-text)]">
                    {product.name}
                  </h3>
                </Link>

                <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-5 text-[var(--color-muted)]">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <p className="text-base font-bold text-[var(--color-primary)]">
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
      )}
    </div>
  );
}

export default ProductShowcase;
