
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
  const isHorizontal = variant === "horizontal";

  return (
    <section
      id="categories"
      dir={direction}
      className="bg-[var(--color-background)] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-10 flex items-center justify-center gap-6">
          <div className="text-center">
            <span className="font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
              {t("common.categoriesTitle")}
            </span>

            <h2 className="mt-2 font-[var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
              {t("home.categoriesHeading")}
            </h2>
          </div>
        </div>

        {/* Categories Track */}
        <div
          className={
            isHorizontal
              ? "flex gap-5 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              : "grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4"
          }
        >
          {categories.map((category) => (
            <article
              key={category.id}
              className={
                isHorizontal
                  ? "group relative h-[250px] min-w-[210px] flex-1 overflow-hidden rounded-[24px] sm:h-[290px] sm:min-w-[240px]"
                  : "group relative h-[220px] overflow-hidden rounded-[24px] sm:h-[270px]"
              }
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#291A12]/80 via-[#291A12]/10 to-transparent" />

              <h3 className="absolute inset-x-0 bottom-0 p-5 font-[var(--font-heading)] text-xl font-bold text-white sm:text-2xl">
                {category.name}
              </h3>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;
