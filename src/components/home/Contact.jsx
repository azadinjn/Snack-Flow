import { useRef } from "react";

import { useLanguage } from "../../localization/LanguageContext";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";

import snackConfig from "../../config/snack.config";
import { getContactVariant } from "../../utils/layout";

import { gsap, useGSAP } from "../../animations/gsap";

function Contact() {
  const { t, direction, language } = useLanguage();
  const contactRef = useRef(null);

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

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".contact-content", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "bounce.out",
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".contact-card", {
        y: 45,
        opacity: 0,
        scale: 0.96,
        duration: 0.7,
        stagger: 0.15,
        ease: "back.out",
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    {
      scope: contactRef,
      dependencies: [language, direction, variant],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={contactRef}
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
            <span className="contact-content inline-block font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
              {t("common.contact")}
            </span>

            <h2 className="contact-content mt-3 font-[var(--font-heading)] text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
              {t("home.contactHeading")}
            </h2>

            <p className="contact-content mx-auto mt-6 max-w-xl text-base leading-8 text-[var(--color-muted)]">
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
                className="contact-card flex  items-center justify-between rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-background)] text-[var(--color-primary)]">
                    <item.icon size={21} strokeWidth={1.8} />
                  </div>

                  <div className="flex flex-1 items-center">
                    <h3 className="font-semibold text-[var(--color-text)]">
                      {item.label}
                    </h3>
                  </div>
                </div>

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
