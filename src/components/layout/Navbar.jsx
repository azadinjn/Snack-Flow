
import { useState } from "react";
import { useLanguage } from "../../localization/LanguageContext";
import LanguageSwitcher from "../common/LanguageSwitcher";

function Navbar() {
  const { t, direction } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { label: t("common.home"), href: "/" },
    { label: t("common.menu"), href: "#menu" },
    { label: t("common.about"), href: "#about" },
    { label: t("common.contact"), href: "#contact" },
  ];

  return (
    <header dir={direction} className="sticky top-0 z-50 border-b border-zinc-200 bg-white">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-8 py-5">
        <a href="/" className="text-2xl font-bold text-amber-600">
          SnackFlow
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-zinc-700 transition hover:text-amber-600"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? t("common.close") : t("common.menu")}
          </button>
        </div>

        {isMenuOpen && (
          <div className="absolute left-0 right-0 top-full z-20 flex flex-col gap-4 border-t border-zinc-200 bg-white px-8 py-5 shadow-lg md:hidden">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-zinc-700 hover:text-amber-600"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
