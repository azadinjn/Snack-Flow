
import { useLanguage } from "../../localization/LanguageContext";

function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => changeLanguage("fr")}
        className={`rounded-lg px-3 py-2 text-sm font-semibold ${
          language === "fr"
            ? "bg-amber-500 text-white"
            : "bg-zinc-100 text-zinc-700"
        }`}
      >
        FR
      </button>

      <button
        onClick={() => changeLanguage("ar")}
        className={`rounded-lg px-3 py-2 text-sm font-semibold ${
          language === "ar"
            ? "bg-amber-500 text-white"
            : "bg-zinc-100 text-zinc-700"
        }`}
      >
        AR
      </button>
    </div>
  );
}

export default LanguageSwitcher;
