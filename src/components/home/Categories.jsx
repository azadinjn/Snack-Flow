
import { useLanguage } from "../../localization/LanguageContext";

function Categories() {
  const { t, direction } = useLanguage();

  return (
    <section
      dir={direction}
      className="px-8 py-16"
    >
      <h2 className="text-3xl font-bold">
        {t("common.categoriesTitle")}
      </h2>
    </section>
  );
}

export default Categories;
