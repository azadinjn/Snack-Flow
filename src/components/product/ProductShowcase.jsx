
import { useLanguage } from "../../localization/LanguageContext";

function ProductShowcase({ products }) {
  const { t, direction } = useLanguage();

  if (products.length === 0) {
    return null;
  }

  const featuredProduct = products[0];

  return (
    <div dir={direction} className="space-y-8">
      <article className="grid overflow-hidden rounded-3xl bg-[var(--color-surface)] shadow-[var(--shadow-card)] md:grid-cols-2">
        <img
          src={featuredProduct.image}
          alt={featuredProduct.name}
          className="h-72 w-full object-cover md:h-full"
        />

        <div className="flex flex-col justify-center p-8 md:p-12">
          <span className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Featured Product
          </span>

          <h3 className="text-3xl font-bold">
            {featuredProduct.name}
          </h3>

          <p className="mt-4 leading-7 text-[var(--color-muted)]">
            {featuredProduct.description}
          </p>

          <p className="mt-6 text-2xl font-bold text-[var(--color-primary)]">
            {featuredProduct.price} {t("common.currency")}
          </p>
        </div>
      </article>

      {products.length > 1 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(1).map((product) => (
            <article
              key={product.id}
              className="overflow-hidden rounded-2xl bg-[var(--color-surface)] shadow-[var(--shadow-card)]"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-5">
                <h3 className="text-lg font-bold">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  {product.description}
                </p>

                <p className="mt-4 font-bold text-[var(--color-primary)]">
                  {product.price} {t("common.currency")}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductShowcase;
