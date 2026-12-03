
import { useLanguage } from "../../localization/LanguageContext";

function ProductGrid({ products }) {
  const { t, direction } = useLanguage();

  return (
    <div
      dir={direction}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {products.map((product) => (
        <article
          key={product.id}
          className="overflow-hidden rounded-2xl border bg-white"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-52 w-full object-cover"
          />

          <div className="p-5">
            <h3 className="text-xl font-bold">
              {product.name}
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              {product.description}
            </p>

            <p className="mt-4 font-bold text-amber-600">
              {product.price} {t("common.currency")}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ProductGrid;
