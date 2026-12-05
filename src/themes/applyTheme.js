
import presets from "./presets";

export function applyTheme(snackConfig) {
  // 1. Get the selected preset
  const presetName = snackConfig.layout.preset;

  // 2. Get preset settings (fallback to modern)
  const preset = presets[presetName] || presets.modern;

  // 3. Get custom branding settings
  const branding = snackConfig.branding;

  // 4. Merge preset colors with custom colors
  const colors = {
    ...preset.colors,
    ...branding.colors,
  };

  // 5. Apply CSS variables
  const root = document.documentElement;

  Object.entries(colors).forEach(([key, value]) => {
    root.style.setProperty(`--color-${key}`, value);
  });

  // 6. Apply font family
  root.style.setProperty(
    "--font-family",
    branding.font || preset.typography.fontFamily
  );

  // 7. Apply border radius
  root.style.setProperty("--radius-card", preset.radius.card);
  root.style.setProperty("--radius-button", preset.radius.button);

  // 8. Apply card shadow
  root.style.setProperty("--shadow-card", preset.shadows.card);
}
