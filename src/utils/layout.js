
export function getVisibleSections(layout) {
  return layout.sections.order.filter((section) => {
    return layout.sections.visibility[section] === true;
  });
}

// Supported layout variants for each section
const supportedVariants = {
  hero: ["split", "centered", "full-image"],
  categories: ["grid", "horizontal"],
  products: ["grid", "list", "showcase"],
  about: ["split", "centered"],
  contact: ["split", "centered"],
};

// Default variant for each section
const defaultVariants = {
  hero: "split",
  categories: "grid",
  products: "grid",
  about: "split",
  contact: "split",
};

// Reusable function to get a valid layout variant
function getVariant(layout, section) {
  const variant = layout?.[section]?.variant;
  const supported = supportedVariants[section];

  if (supported.includes(variant)) {
    return variant;
  }

  return defaultVariants[section];
}

// Hero
export function getHeroVariant(layout) {
  return getVariant(layout, "hero");
}

// Categories
export function getCategoriesVariant(layout) {
  return getVariant(layout, "categories");
}

// Products
export function getProductVariant(layout) {
  return getVariant(layout, "products");
}

// About
export function getAboutVariant(layout) {
  return getVariant(layout, "about");
}

// Contact
export function getContactVariant(layout) {
  return getVariant(layout, "contact");
}
