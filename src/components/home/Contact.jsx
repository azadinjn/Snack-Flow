
import { useLanguage } from "../../localization/LanguageContext";

import snackConfig from "../../config/snack.config";
import { getContactVariant } from "../../utils/layout";

function Contact() {
  const { t, direction } = useLanguage();

  const variant = getContactVariant(snackConfig.layout);
  const { phone, whatsapp, email, address } = snackConfig.contact;

  const contactItems = [
    { label: "Phone", value: phone },
    { label: "WhatsApp", value: whatsapp },
    { label: "Email", value: email },
    { label: "Address", value: address },
  ].filter((item) => item.value);

  return (
    <section
      id="contact"
      dir={direction}
      className="bg-[var(--color-background)] px-8 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div
          className={
            variant === "split"
              ? "grid items-start gap-10 md:grid-cols-2"
              : "mx-auto max-w-3xl text-center"
          }
        >
          <div>
            <h2 className="text-3xl font-bold">
              {t("common.contact")}
            </h2>

            <p className="mt-4 leading-7 text-[var(--color-muted)]">
              {t("common.contactDescription")}
            </p>
          </div>

          <div
            className={
              variant === "split"
                ? "grid gap-4"
                : "mt-8 grid gap-4 text-start sm:grid-cols-2"
            }
          >
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
              >
                <h3 className="font-semibold text-[var(--color-text)]">
                  {item.label}
                </h3>

                <p className="mt-2 break-words text-[var(--color-muted)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
