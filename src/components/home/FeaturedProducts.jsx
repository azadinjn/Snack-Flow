import snackConfig from "../../config/snack.config";

import frenchProducts from "../../data/products/fr";
import arabicProducts from "../../data/products/ar";

import { getProductVariant } from "../../utils/layout";
import { useLanguage } from "../../localization/LanguageContext";

import ProductGrid from "../product/ProductGrid";
import ProductList from "../product/ProductList";
import ProductShowcase from "../product/ProductShowcase";

function FeaturedProducts() {
  const variant = getProductVariant(snackConfig.layout);
  const { t, direction, language } = useLanguage();

  const products = language === "ar" ? arabicProducts : frenchProducts;

  return (
    <section
      id="featured-products"
      dir={direction}
      className="bg-[#FAF8F4] px-8 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold">
          {t("common.featuredProductsTitle")}
        </h2>

        {variant === "grid" && <ProductGrid products={products} />}

        {variant === "list" && <ProductList products={products} />}

        {variant === "showcase" && <ProductShowcase products={products} />}
      </div>
    </section>
  );
}

export default FeaturedProducts;
