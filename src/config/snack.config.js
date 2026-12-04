const snackConfig = {
  // Basic business information
  identity: {
    name: "SnackFlow Demo",
    description: "Fresh food, made with love.",
    slogan: "Taste the difference.",
  },

  // Visual identity
  branding: {
    logo: "/images/logo.png",

    colors: {
      primary: "#F59E0B",
      secondary: "#18181B",
      background: "#FAF8F4",
      text: "#242424",
    },

    font: "Inter",
  },

  // Languages and direction
  localization: {
    defaultLanguage: "ar",
    availableLanguages: ["fr", "ar"],
  },

  // Contact information
  contact: {
    phone: "",
    whatsapp: "212600000000",
    email: "",
    address: "",
  },

  // Ordering options
  ordering: {
    delivery: {
      enabled: true,
      fee: 10,
      minimumOrder: 30,
    },

    takeaway: {
      enabled: true,
    },
  },

  // Website layout customization
  layout: {
    preset: "modern",

    hero: {
      variant: "full-image",
    },

    products: {
      variant: "grid",
    },

    sections: {
      order: ["hero", "categories", "featuredProducts", "about", "contact"],

      visibility: {
        hero: true,
        categories: true,
        featuredProducts: true,
        about: true,
        contact: true,
      },
    },
  },

  // Optional website features
  features: {
    search: true,
    productFilters: true,
    productExtras: true,
    whatsappOrdering: true,
  },
};

export default snackConfig;
