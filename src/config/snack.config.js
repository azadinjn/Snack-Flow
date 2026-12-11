const snackConfig = {
  // Basic business information
  identity: {
    name: "BUNZA",
    description: "Fresh burgers, delicious sandwiches, and good vibes.",
    slogan: "Du goût, de la bonne humeur.",
  },

  // Visual identity
  branding: {
    logo: "/images/logo.png",

    colors: {},

    font: "Plus Jakarta Sans, sans-serif",
  },

  // Languages and direction
  localization: {
    defaultLanguage: "fr",
    availableLanguages: ["fr", "ar"],
  },

  // Contact information
  contact: {
    phone: "212100000000",
    whatsapp: "212600000000",
    email: "contact@bunza.com",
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
    preset: "bold",// Options: "modern", "bold", "minimal"

    hero: {
      variant: "split",// Options: "full-image", "split", "centered"
    },

    categories: {
      variant: "horizontal",// Options: "grid", "horizontal"
    },

    products: {
      variant: "grid",// Options: "showcase", "list", "grid"
    },

    about: {
      variant: "centered",// Options: "centered", "split"
    },

    contact: {
      variant: "centered",// Options: "split", "centered"
    },

    sections: {
      order: [
        "hero",
        "categories",
        "featuredProducts",
        "about",
        "contact",
      ],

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
