const snackConfig = {
  // Basic business information
  identity: {
    name: "SnackFlow Demo",
    description: "Fresh food, made with love.",
    slogan: "Taste the difference.",
  },

  // Visual identity
  branding: {
    // logo: "/images/logo.png",

    colors: {},

    font: "Plus Jakarta Sans, sans-serif",
  },

  // Languages and direction
  localization: {
    defaultLanguage: "ar",
    availableLanguages: ["fr", "ar"],
  },

  // Contact information
  contact: {
    phone: "212100000000",
    whatsapp: "212600000000",
    email: "contact@snackflow.com",
    address: "123 Main Street, City, Country",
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
      variant: "split",
    },

    categories: {
      variant: "horizontal",
    },

    products: {
      variant: "showcase",
    },

    about: {
      variant: "centered",
    },

    contact: {
      variant: "centered",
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
