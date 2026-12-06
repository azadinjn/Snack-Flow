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

    instagram: "https://www.instagram.com/your_account/",
    facebook: "https://www.facebook.com/your_page/",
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
    preset: "modern", // Options: "modern", "bold", "minimal"

    hero: {
      variant: "full-image",// Options: "full-image", "split", "centered"
    },

    categories: {
      variant: "grid",// Options: "grid", "horizontal"
    },

    products: {
      variant: "showcase",// Options: "showcase", "list", "grid"
    },

    about: {
      variant: "centered",// Options: "centered", "split"
    },

    contact: {
      variant: "split",// Options: "split", "centered"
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
