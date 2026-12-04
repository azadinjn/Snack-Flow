
import { useLanguage } from "../../../localization/LanguageContext";

function CenteredHero() {
  const { t, direction } = useLanguage();

  return (
    <section
      id="home"
      dir={direction}
      className="flex min-h-[500px] flex-col items-center justify-center bg-[#FAF8F4] px-8 py-16 text-center"
    >
      <span className="font-semibold text-amber-600">
        {t("home.heroBadge")}
      </span>

      <h1 className="mt-4 max-w-3xl text-4xl font-bold text-zinc-900 md:text-6xl">
        {t("home.heroTitle")}
      </h1>

      <p className="mt-6 max-w-xl text-zinc-600">
        {t("home.heroDescription")}
      </p>

      <button className="mt-8 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white">
        {t("home.heroButton")}
      </button>
    </section>
  );
}

export default CenteredHero;
