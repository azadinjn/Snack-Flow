import { useLanguage } from "./localization/LanguageContext";

function App() {
  const {
    language,
    direction,
    changeLanguage,
    t,
  } = useLanguage();

  return (
    <main className="min-h-screen p-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          SnackFlow
        </h1>

        <div className="flex gap-2">
          <button
            onClick={() => changeLanguage("fr")}
            className="rounded-lg border px-4 py-2"
          >
            FR
          </button>

          <button
            onClick={() => changeLanguage("ar")}
            className="rounded-lg border px-4 py-2"
          >
            AR
          </button>
        </div>
      </header>

      <section className="mt-16">
        <h2 className="text-3xl font-bold">
          {t("home.title")}
        </h2>

        <p className="mt-4">
          {t("home.subtitle")}
        </p>

        <div className="mt-8 flex gap-4">
          <button className="rounded-lg bg-amber-500 px-5 py-3">
            {t("common.viewMenu")}
          </button>

          <button className="rounded-lg border px-5 py-3">
            {t("common.contact")}
          </button>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          Language: {language}
          {" | "}
          Direction: {direction}
        </p>
      </section>
    </main>
  );
}

export default App;