
import { useLanguage } from "../../../localization/LanguageContext";

function SplitHero() {
  const { t, direction } = useLanguage();

  return (
    <section
      id="home"
      dir={direction}
      className="grid min-h-[500px] items-center gap-10 bg-[#FAF8F4] px-8 py-16 md:grid-cols-2"
    >
      <div>
        <span className="font-semibold text-amber-600">
          {t("home.heroBadge")} 
        </span>

        <h1 className="mt-4 text-4xl font-bold text-zinc-900 md:text-6xl">
          {t("home.heroTitle")}
        </h1>

        <p className="mt-6 max-w-lg text-zinc-600">
          {t("home.heroDescription")}
        </p>

        <button className="mt-8 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white">
          {t("home.heroButton")}
        </button>
      </div>

      <div>
        <img
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900"
          alt="Delicious burger"
          className="h-[350px] w-full rounded-3xl object-cover"
        />
      </div>
    </section>
  );
}

export default SplitHero;
