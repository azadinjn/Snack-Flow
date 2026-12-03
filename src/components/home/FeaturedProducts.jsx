
import snackConfig from "../../config/snack.config";
import products from "../../data/products";

import { getProductVariant } from "../../utils/layout";
import { useLanguage } from "../../localization/LanguageContext";

import ProductGrid from "../product/ProductGrid";
import ProductList from "../product/ProductList";

function FeaturedProducts() {
  const variant = getProductVariant(snackConfig.layout);
  const { t, direction } = useLanguage();

  return (
    <section
      dir={direction}
      className="bg-[#FAF8F4] px-8 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold">
          {t("common.featuredProductsTitle")}
        </h2>

        {variant === "grid" ? (
          <ProductGrid products={products} />
        ) : (
          <ProductList products={products} />
        )}
      </div>
    </section>
  );
}

export default FeaturedProducts;
