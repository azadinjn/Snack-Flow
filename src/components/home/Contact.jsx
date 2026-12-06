import { useLanguage } from "../../localization/LanguageContext";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import snackConfig from "../../config/snack.config";
import { getContactVariant } from "../../utils/layout";

function Contact() {
  const { t, direction } = useLanguage();

  const variant = getContactVariant(snackConfig.layout);
  const { phone, whatsapp, email, address } = snackConfig.contact;

  const contactItems = [
    {
      label: t("common.phone"),
      value: phone,
      href: phone ? `tel:${phone}` : null,
      icon: Phone,
    },
    {
      label: "WhatsApp",
      value: whatsapp,
      href: whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, "")}` : null,
      icon: MessageCircle,
    },
    {
      label: t("common.email"),
      value: email,
      href: email ? `mailto:${email}` : null,
      icon: Mail,
    },
    {
      label: t("common.address"),
      value: address,
      href: null,
      icon: MapPin,
    },
  ].filter((item) => item.value);

  return (
    <section
      id="contact"
      dir={direction}
      className="bg-[var(--color-background)] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          className={
            variant === "split"
              ? "grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
              : "mx-auto max-w-4xl text-center"
          }
        >
          {/* Heading */}
          <div>
            <span className="font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
              {t("common.contact")}
            </span>

            <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
              {t("home.contactHeading")}
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--color-muted)]">
              {t("common.contactDescription")}
            </p>
          </div>

          {/* Contact Information */}
          <div
            className={
              variant === "split"
                ? "grid gap-4 sm:grid-cols-2"
                : "mt-12 grid gap-4 text-start sm:grid-cols-2"
            }
          >
            {contactItems.map((item) => (
              <article
                key={item.label}
                className="rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-background)] text-[var(--color-primary)]">
                  <item.icon size={21} strokeWidth={1.8} />
                </div>

                <h3 className="mt-5 font-semibold text-[var(--color-text)]">
                  {item.label}
                </h3>

                {item.href ? (
                  <a
                    href={item.href}
                    target={item.label === "WhatsApp" ? "_blank" : undefined}
                    rel={item.label === "WhatsApp" ? "noreferrer" : undefined}
                    className="mt-2 block break-words text-sm leading-6 text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary)]"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 break-words text-sm leading-6 text-[var(--color-muted)]">
                    {item.value}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
