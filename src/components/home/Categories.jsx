
import { useLanguage } from "../../localization/LanguageContext";

import frenchCategories from "../../data/categories/fr";
import arabicCategories from "../../data/categories/ar";

function Categories() {
  const { t, direction, language } = useLanguage();

  const categories =
    language === "ar" ? arabicCategories : frenchCategories;

  return (
    <section
      id="menu"
      dir={direction}
      className="px-8 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold">
          {t("common.categoriesTitle")}
        </h2>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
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
