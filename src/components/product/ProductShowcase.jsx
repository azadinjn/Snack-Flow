
import { useLanguage } from "../../localization/LanguageContext";

function ProductShowcase({ products }) {
  const { t, direction } = useLanguage();

  if (products.length === 0) {
    return null;
  }

  const featuredProduct = products[0];

  return (
    <div dir={direction} className="space-y-10">

      {/* Main Featured Product */}
      <article className="group grid overflow-hidden rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] md:min-h-[430px] md:grid-cols-2">

        {/* Featured Image */}
        <div className="relative min-h-[280px] overflow-hidden md:min-h-full">
          <img
            src={featuredProduct.image}
            alt={featuredProduct.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#291A12]/30 to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#291A12]/10" />
        </div>

        {/* Featured Information */}
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">

          <span className="font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
            {t("home.featuredProductLabel")}
          </span>

          <h3 className="mt-4 font-[var(--font-heading)] text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
            {featuredProduct.name}
          </h3>

          <p className="mt-5 max-w-lg text-sm leading-8 text-[var(--color-muted)] sm:text-base">
            {featuredProduct.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
            <p className="text-2xl font-bold text-[var(--color-primary)]">
              {featuredProduct.price} {t("common.currency")}
            </p>

            <button
              type="button"
              className="rounded-full bg-[var(--color-primary)] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-secondary)]"
            >
              {t("common.addToCart")}
            </button>
          </div>
        </div>
      </article>

      {/* Other Products */}
      {products.length > 1 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(1).map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h3 className="font-[var(--font-family)] text-lg font-bold text-[var(--color-text)]">
                  {product.name}
                </h3>

                <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-[var(--color-muted)]">
                  {product.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <p className="font-bold text-[var(--color-primary)]">
                    {product.price} {t("common.currency")}
                  </p>

                  <button
                    type="button"
                    className="rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-secondary)]"
                  >
                    {t("common.addToCart")}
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
