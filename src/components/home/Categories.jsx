
import { useLanguage } from "../../localization/LanguageContext";

import frenchCategories from "../../data/categories/fr";
import arabicCategories from "../../data/categories/ar";

import snackConfig from "../../config/snack.config";
import { getCategoriesVariant } from "../../utils/layout";

function Categories() {
  const { t, direction, language } = useLanguage();

  const categories =
    language === "ar" ? arabicCategories : frenchCategories;

  const variant = getCategoriesVariant(snackConfig.layout);

  const containerClass =
    variant === "horizontal"
      ? "flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      : "grid grid-cols-2 gap-6 md:grid-cols-4";

  const cardClass =
    variant === "horizontal"
      ? "min-w-48 flex-1 overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition hover:-translate-y-1"
      : "overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition hover:-translate-y-1";

  return (
    <section
      id="categories"
      dir={direction}
      className="px-8 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold">
          {t("common.categoriesTitle")}
        </h2>

        <div className={containerClass}>
          {categories.map((category) => (
            <div
              key={category.id}
              className={cardClass}
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-40 w-full object-cover"
              />

              <h3 className="p-4 text-center font-semibold">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
