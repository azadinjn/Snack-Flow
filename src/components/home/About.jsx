
import { useLanguage } from "../../localization/LanguageContext";

function About() {
  const { t, direction } = useLanguage();

  return (
    <section
      id="about"
      dir={direction}
      className="bg-white px-8 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold">
          {t("common.aboutTitle")}
        </h2>

        <p className="mt-4 max-w-2xl text-zinc-600">
          {t("common.aboutDescription")}
        </p>
      </div>
    </section>
  );
}

export default About;