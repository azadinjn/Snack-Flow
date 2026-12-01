import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import translations from "./index";
import snackConfig from "../config/snack.config";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const availableLanguages =
    snackConfig.localization.availableLanguages;

  const defaultLanguage =
    snackConfig.localization.defaultLanguage;

  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem("snack-language");

    if (availableLanguages.includes(savedLanguage)) {
      return savedLanguage;
    }

    return defaultLanguage;
  });

  useEffect(() => {
    const direction = language === "ar" ? "rtl" : "ltr";

    document.documentElement.lang = language;
    document.documentElement.dir = direction;

    localStorage.setItem("snack-language", language);
  }, [language]);

  const changeLanguage = (newLanguage) => {
    if (!availableLanguages.includes(newLanguage)) {
      return;
    }

    setLanguage(newLanguage);
  };

  const t = (key) => {
    return key.split(".").reduce(
      (value, part) => value?.[part],
      translations[language]
    ) ?? key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        direction: language === "ar" ? "rtl" : "ltr",
        changeLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}