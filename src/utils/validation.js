
export function validateCustomization(product, selectedOptions = {}) {
  const errors = {};

  if (!product.customization?.enabled) {
    return {
      isValid: true,
      errors: {},
    };
  }

  product.customization.groups.forEach((group) => {
    const selected = selectedOptions[group.id];

    const selectedIds =
      group.type === "multiple"
        ? Array.isArray(selected) ? selected : []
        : selected ? [selected] : [];

    const min = group.minSelections ?? 0;
    const max = group.maxSelections ?? 1;

    if (selectedIds.length < min) {
      errors[group.id] = "required";
      return;
    }

    if (selectedIds.length > max) {
      errors[group.id] = "tooMany";
      return;
    }

    const validIds = group.options.map((option) => option.id);

    const hasInvalidOption = selectedIds.some(
      (id) => !validIds.includes(id)
    );

    if (hasInvalidOption) {
      errors[group.id] = "invalidOption";
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

