
import { useLanguage } from "../../localization/LanguageContext";

function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  const languages = [
    { code: "fr", label: "FR" },
    { code: "ar", label: "AR" },
  ];

  return (
    <div
      className="flex items-center gap-1 rounded-full border border-[#E9E7E2] bg-white p-1"
      aria-label="Language selection"
    >
      {languages.map((item) => {
        const isActive = language === item.code;

        return (
          <button
            key={item.code}
            type="button"
            onClick={() => changeLanguage(item.code)}
            aria-pressed={isActive}
            className={`rounded-full px-3 py-2 text-xs font-semibold transition-all duration-200 ${
              isActive
                ? "bg-[var(--color-primary)] text-white shadow-sm"
                : "text-[#746B58] hover:bg-[#F4F3F0] hover:text-[#291A12]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export default LanguageSwitcher;
