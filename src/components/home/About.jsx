
import { useLanguage } from "../../localization/LanguageContext";

import snackConfig from "../../config/snack.config";
import { getAboutVariant } from "../../utils/layout";

function About() {
  const { t, direction } = useLanguage();

  const variant = getAboutVariant(snackConfig.layout);
  const image = "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80";

  return (
    <section
      id="about"
      dir={direction}
      className="bg-[var(--color-surface)] px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">

        {variant === "split" && (
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

            {/* Image */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="overflow-hidden rounded-[32px]">
                <img
                  src={image}
                  alt={t("common.aboutTitle")}
                  loading="lazy"
                  className="h-[350px] w-full object-cover sm:h-[460px]"
                />
              </div>

              <div className="absolute -bottom-5 end-5 -z-10 h-full w-full rounded-[32px] bg-[var(--color-background)]" />
            </div>

            {/* Content */}
            <div className="pt-4 lg:py-8">
              <span className="font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
                {t("common.aboutTitle")}
              </span>

              <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
                {t("home.aboutHeading")}
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-[var(--color-muted)]">
                {t("common.aboutDescription")}
              </p>
            </div>
          </div>
        )}

        {variant === "centered" && (
          <div className="mx-auto max-w-4xl text-center">

            <span className="font-[var(--font-accent)] text-lg text-[var(--color-primary)]">
              {t("common.aboutTitle")}
            </span>

            <h2 className="mt-3 font-[var(--font-heading)] text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
              {t("home.aboutHeading")}
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--color-muted)]">
              {t("common.aboutDescription")}
            </p>

            <div className="mt-12 overflow-hidden rounded-[32px]">
              <img
                src={image}
                alt={t("common.aboutTitle")}
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[460px]"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default About;
