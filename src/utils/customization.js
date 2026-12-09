
export function calculateProductPrice(product, selectedOptions = {}) {
  let total = product.price;

  if (!product.customization?.enabled) {
    return total;
  }

  product.customization.groups.forEach((group) => {
    const selected = selectedOptions[group.id];

    const selectedIds =
      group.type === "multiple"
        ? selected || []
        : selected
          ? [selected]
          : [];

    selectedIds.forEach((optionId) => {
      const option = group.options.find(
        (item) => item.id === optionId
      );

      if (option) {
        total += option.price;
      }
    });
  });

  return total;
}
