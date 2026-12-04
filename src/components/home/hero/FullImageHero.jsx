
import { useLanguage } from "../../../localization/LanguageContext";

function FullImageHero() {
  const { t, direction } = useLanguage();

  return (
    <section
      id="home"
      dir={direction}
      className="relative flex min-h-[550px] items-center justify-center bg-cover bg-center px-8 text-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1400)",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-3xl text-white">
        <h1 className="text-4xl font-bold md:text-6xl">
          {t("home.heroTitle")}
        </h1>

        <p className="mt-6 text-white/80">
          {t("home.heroDescription")}
        </p>

        <button className="mt-8 rounded-xl bg-amber-500 px-6 py-3 font-semibold">
          {t("home.heroButton")}
        </button>
      </div>
    </section>
  );
}

export default FullImageHero;
