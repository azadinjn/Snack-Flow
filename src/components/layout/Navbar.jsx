import { useState, useRef } from "react";

import { useLanguage } from "../../localization/LanguageContext";
import LanguageSwitcher from "../common/LanguageSwitcher";
import snackConfig from "../../config/snack.config";

import { gsap, useGSAP } from "../../animations/gsap";

function Navbar() {
  const { t, direction } = useLanguage();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navbarRef = useRef(null);

  const links = [
    { label: t("common.home"), href: "/" },
    { label: t("common.menu"), href: "#menu" },
    { label: t("common.categories"), href: "#categories" },
    { label: t("common.about"), href: "#about" },
    { label: t("common.contact"), href: "#contact" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from("[data-navbar-logo]", {
          y: -15,
          opacity: 0,
          duration: 0.6,
        })
        .from(
          "[data-navbar-link]",
          {
            y: -12,
            opacity: 0,
            duration: 0.45,
            stagger: 0.1,
          },
          "-=0.3",
        );
    },
    {
      scope: navbarRef,
      dependencies: [],
      revertOnUpdate: false,
    },
  );

  return (
    <header
      ref={navbarRef}
      dir={direction}
      className="sticky top-0 z-50 border-b border-[#E9E7E2] bg-[#F4F3F0]/95 backdrop-blur-md"
    >
      <nav className="relative mx-auto flex max-w-[1440px] items-center justify-between px-5 py-2 md:px-10 lg:px-14">
        {/* Logo */}
        <a href="/" onClick={closeMenu} data-navbar-logo className="shrink-0">
          {snackConfig.branding.logo ? (
            <img
              src={snackConfig.branding.logo}
              alt={snackConfig.identity.name}
              className="h-12 w-auto object-contain"
            />
          ) : (
            <span className="font-[var(--font-logo)] text-3xl font-bold tracking-tight text-[var(--color-primary)]">
              {snackConfig.identity.name}
            </span>
          )}
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-navbar-link
              className="text-sm font-medium text-[#746B58] transition-colors duration-200 hover:text-[var(--color-primary)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Language Switcher - No GSAP animation */}
          <LanguageSwitcher />

          {/* Order Button */}
          <a
            href="#menu"
            className="hidden rounded-full bg-[var(--color-primary)] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-secondary)] hover:shadow-md sm:inline-flex"
          >
            {t("common.orderNow")}
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E7E2] bg-white text-[#291A12] transition-colors hover:bg-[#F4F3F0] lg:hidden"
            aria-label={isMenuOpen ? t("common.close") : t("common.menu")}
            aria-expanded={isMenuOpen}
          >
            <span className="text-xl leading-none">
              {isMenuOpen ? "III" : "☰"}
            </span>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute inset-x-0 top-full flex flex-col gap-1 border-t border-[#E9E7E2] bg-[#F4F3F0] px-5 py-5 shadow-lg lg:hidden">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-sm font-medium text-[#746B58] transition-colors hover:bg-white hover:text-[var(--color-primary)]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#menu"
              onClick={closeMenu}
              className="mt-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[var(--color-secondary)]"
            >
              {t("common.orderNow")}
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
