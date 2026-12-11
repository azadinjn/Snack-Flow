import { useRef } from "react";
import { Link } from "react-router-dom";

import { useLanguage } from "../../localization/LanguageContext";
import snackConfig from "../../config/snack.config";

import { ArrowUp } from "lucide-react";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

import { gsap, useGSAP } from "../../animations/gsap";

function Footer() {
  const { t, direction, language } = useLanguage();
  const footerRef = useRef(null);

  const { identity, branding, contact } = snackConfig;

  const currentYear = new Date().getFullYear();

  const links = [
    { label: t("common.home"), href: "/", type: "page" },
    { label: t("common.menu"), href: "/menu", type: "page" },
    { label: t("common.categories"), href: "/#categories", type: "section" },
    { label: t("common.about"), href: "/#about", type: "section" },
    { label: t("common.contact"), href: "/#contact", type: "section" },
  ];

  const socialLinks = [
    { name: "Instagram", url: contact.instagram, icon: FaInstagram },
    { name: "Facebook", url: contact.facebook, icon: FaFacebookF },
    {
      name: "WhatsApp",
      url: contact.whatsapp
        ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`
        : null,
      icon: FaWhatsapp,
    },
  ].filter((item) => item.url);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".footer-column", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          once: true,
        },
      });

      gsap.from(".footer-bottom", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        delay: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          once: true,
        },
      });
    },
    {
      scope: footerRef,
      dependencies: [language, direction],
      revertOnUpdate: true,
    },
  );

  return (
    <footer
      ref={footerRef}
      dir={direction}
      className="bg-[#291A12] px-5 pt-16 text-white sm:px-8 lg:pt-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Main Footer */}
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div className="footer-column">
            <Link to="/" className="inline-flex items-center">
              {/* {branding.logo ? (
                <img
                  src={branding.logo}
                  alt={identity.name}
                  className="h-12 w-auto object-contain"
                />
              ) : ( */}
                <span className="font-[var(--font-logo)] text-3xl font-bold text-[#F2A184]">
                  {identity.name}
                </span>
             {/* )} */}
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              {identity.description}
            </p>

            {socialLinks.length > 0 && (
              <div className="mt-7 flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition-all duration-300 hover:border-[#D2562D] hover:bg-[#D2562D] hover:text-white"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="footer-column">
            <h3 className="font-[var(--font-heading)] text-xl font-bold">
              {t("footer.quickLinks")}
            </h3>

            <ul className="mt-6 flex flex-col gap-4">
              {links.map((link) =>
                link.type === "page" ? (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-white/65 transition-colors duration-200 hover:text-[#F2A184]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ) : (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-white/65 transition-colors duration-200 hover:text-[#F2A184]"
                    >
                      {link.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h3 className="font-[var(--font-heading)] text-xl font-bold">
              {t("common.contact")}
            </h3>

            <div className="mt-6 flex flex-col gap-4 text-sm text-white/65">
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="transition-colors hover:text-[#F2A184]"
                >
                  {contact.phone}
                </a>
              )}

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all transition-colors hover:text-[#F2A184]"
                >
                  {contact.email}
                </a>
              )}

              {contact.address && <p>{contact.address}</p>}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:text-start">
          <p className="text-xs text-white/50">
            © {currentYear} {identity.name}. {t("footer.rightsReserved")}
          </p>
        </div>
      </div>

      {/* Back To Top */}
      <a
        href="#site-title"
        aria-label={t("footer.backToTop")}
        className="fixed bottom-5 right-5 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-secondary)]"
      >
        <ArrowUp size={18} />
      </a>
    </footer>
  );
}

export default Footer;
