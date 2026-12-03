
import { useLanguage } from "../../localization/LanguageContext";

function ProductList({ products }) {
  const { t, direction } = useLanguage();

  return (
    <div
      dir={direction}
      className="flex flex-col gap-4"
    >
      {products.map((product) => (
        <article
          key={product.id}
          className="flex flex-col overflow-hidden rounded-2xl border bg-white sm:flex-row"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-48 w-full object-cover sm:h-36 sm:w-40"
          />

          <div className="flex flex-1 items-center justify-between gap-4 p-5">
            <div>
              <h3 className="text-lg font-bold">
                {product.name}
              </h3>

              <p className="mt-2 text-sm text-zinc-500">
                {product.description}
              </p>
            </div>

            <p className="shrink-0 font-bold text-amber-600">
              {product.price} {t("common.currency")}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ProductList;
