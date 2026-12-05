
const presets = {
  modern: {
    name: "Modern Premium",

    colors: {
      primary: "#D2562D",
      secondary: "#A84524",
      background: "#F4F3F0",
      surface: "#FFFFFF",
      text: "#291A12",
      muted: "#746B58",
      border: "#E9E7E2",
    },

    typography: {
      fontFamily: "Plus Jakarta Sans, sans-serif",
      headingFontFamily: "Playfair Display, serif",
      accentFontFamily: "Pacifico, cursive",
      logoFontFamily: "Fredoka, sans-serif",
    },

    radius: {
      card: "20px",
      button: "999px",
    },

    shadows: {
      card: "0 8px 30px rgba(41, 26, 18, 0.08)",
    },
  },

  // --------------------------------------------------

  bold: {
    name: "Bold & Creative",

    colors: {
      primary: "#F97316",
      secondary: "#18181B",
      background: "#FFF7ED",
      surface: "#FFFFFF",
      text: "#18181B",
      muted: "#57534E",
      border: "#FED7AA",
    },

    typography: {
      fontFamily: "Inter, sans-serif",
    },

    radius: {
      card: "8px",
      button: "6px",
    },

    shadows: {
      card: "0 6px 20px rgba(249, 115, 22, 0.12)",
    },
  },

  // --------------------------------------------------

  minimal: {
    name: "Minimal Modern",

    colors: {
      primary: "#27272A",
      secondary: "#52525B",
      background: "#FFFFFF",
      surface: "#FAFAFA",
      text: "#1B1B18",
      muted: "#71717A",
      border: "#E4E4E7",
    },

    typography: {
      fontFamily: "Inter, sans-serif",
    },

    radius: {
      card: "4px",
      button: "4px",
    },

    shadows: {
      card: "none",
    },
  },
};

export default presets;
