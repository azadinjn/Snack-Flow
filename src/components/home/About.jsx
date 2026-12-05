
import { useLanguage } from "../../localization/LanguageContext";

import snackConfig from "../../config/snack.config";
import { getAboutVariant } from "../../utils/layout";

function About() {
  const { t, direction } = useLanguage();

  const variant = getAboutVariant(snackConfig.layout);

  const image = "/images/about.jpg";

  return (
    <section
      id="about"
      dir={direction}
      className="bg-[var(--color-background)] px-8 py-16"
    >
      <div className="mx-auto max-w-6xl">
        {variant === "split" && (
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">
                {t("common.aboutTitle")}
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-[var(--color-muted)]">
                {t("common.aboutDescription")}
              </p>
            </div>

            <img
              src={image}
              alt={t("common.aboutTitle")}
              className="h-72 w-full rounded-[var(--radius-card)] object-cover shadow-[var(--shadow-card)]"
            />
          </div>
        )}

        {variant === "centered" && (
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold">
              {t("common.aboutTitle")}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[var(--color-muted)]">
              {t("common.aboutDescription")}
            </p>

            <img
              src={image}
              alt={t("common.aboutTitle")}
              className="mt-8 h-80 w-full rounded-[var(--radius-card)] object-cover shadow-[var(--shadow-card)]"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default About;
