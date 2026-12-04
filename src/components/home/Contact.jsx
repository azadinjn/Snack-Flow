
import { useLanguage } from "../../localization/LanguageContext";

function Contact() {
  const { t, direction } = useLanguage();

  return (
    <section
      id="contact"
      dir={direction}
      className="bg-[#FAF8F4] px-8 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold">
          {t("common.contact")}
        </h2>

        <p className="mt-4 text-zinc-600">
          {t("common.contactDescription")}
        </p>
      </div>
    </section>
  );
}

export default Contact;
