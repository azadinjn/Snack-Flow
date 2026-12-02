export function getVisibleSections(layout) {
  return layout.sections.order.filter((section) => {
    return layout.sections.visibility[section] === true;
  });
}

const supportedHeroVariants = [
  "split",
  "centered",
  "full-image",
];

const supportedProductVariants = [
  "grid",
  "list",
];

export function getHeroVariant(layout) {
  const variant = layout.hero.variant;

  if (supportedHeroVariants.includes(variant)) {
    return variant;
  }

  return "split";
}

export function getProductVariant(layout) {
  const variant = layout.products.variant;

  if (supportedProductVariants.includes(variant)) {
    return variant;
  }

  return "grid";
}