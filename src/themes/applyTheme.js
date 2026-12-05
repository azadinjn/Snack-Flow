
import presets from "./presets";

export function applyTheme(snackConfig) {
  // 1. Get selected preset
  const presetName = snackConfig.layout.preset;
  const preset = presets[presetName] || presets.modern;

  // 2. Get custom branding
  const branding = snackConfig.branding;

  // 3. Merge preset colors with custom colors
  const colors = {
    ...preset.colors,
    ...branding.colors,
  };

  // 4. Get root element
  const root = document.documentElement;

  // 5. Apply colors
  Object.entries(colors).forEach(([key, value]) => {
    if (value) {
      root.style.setProperty(`--color-${key}`, value);
    }
  });

  // 6. Apply typography
  const typography = preset.typography;

  root.style.setProperty(
    "--font-family",
    branding.font || typography.fontFamily
  );

  root.style.setProperty(
    "--font-heading",
    typography.headingFontFamily || typography.fontFamily
  );

  root.style.setProperty(
    "--font-accent",
    typography.accentFontFamily || typography.fontFamily
  );

  root.style.setProperty(
    "--font-logo",
    typography.logoFontFamily || typography.fontFamily
  );

  // 7. Apply border radius
  root.style.setProperty("--radius-card", preset.radius.card);
  root.style.setProperty("--radius-button", preset.radius.button);

  // 8. Apply shadows
  root.style.setProperty("--shadow-card", preset.shadows.card);
}
