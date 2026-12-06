import { useLanguage } from "../../localization/LanguageContext";
import snackConfig from "../../config/snack.config";

import { Phone, ArrowUp } from "lucide-react";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

function Footer() {
  const { t, direction } = useLanguage();

  const { identity, branding, contact } = snackConfig;

  const currentYear = new Date().getFullYear();

  const links = [
    { label: t("common.home"), href: "#home" },
    { label: t("common.menu"), href: "#menu" },
    { label: t("common.categories"), href: "#categories" },
    { label: t("common.about"), href: "#about" },
    { label: t("common.contact"), href: "#contact" },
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

  return (
    <footer
      dir={direction}
      className="bg-[#291A12] px-5 pt-16 text-white sm:px-8 lg:pt-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Main Footer */}
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center">
              {branding.logo ? (
                <img
                  src={branding.logo}
                  alt={identity.name}
                  className="h-12 w-auto object-contain"
                />
              ) : (
                <span className="font-[var(--font-logo)] text-3xl font-bold text-[#F2A184]">
                  {identity.name}
                </span>
              )}
            </a>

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
                      <Icon size={18} strokeWidth={1.8} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-[var(--font-heading)] text-xl font-bold">
              {t("footer.quickLinks")}
            </h3>

            <ul className="mt-6 flex flex-col gap-4">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/65 transition-colors duration-200 hover:text-[#F2A184]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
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
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:text-start">
          <p className="text-xs text-white/50">
            © {currentYear} {identity.name}. {t("footer.rightsReserved")}
          </p>

          <a
            href="#home"
            aria-label={t("footer.backToTop")}
            className="fixed bottom-5 right-5 z-50 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-secondary)]"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
