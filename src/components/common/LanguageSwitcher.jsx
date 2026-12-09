import { useLanguage } from "../../localization/LanguageContext";

function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  const languages = [
    { code: "fr", label: "FR" },
    { code: "ar", label: "AR" },
  ];

  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-full border border-[#E9E7E2] bg-white p-0.5"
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
            className={`min-w-9 rounded-full px-2 py-1.5 text-[11px] font-bold transition-all duration-200 ${
              isActive
                ? "bg-[var(--color-primary)] text-white"
                : "text-[#746B58] hover:bg-[#F4F3F0] hover:text-[#291A12]"
            }`}
          >
            {item.code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

export default LanguageSwitcher;
