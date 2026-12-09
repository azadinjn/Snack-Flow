import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../animations/gsap";
import { useCart } from "../context/CartContext";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { useLanguage } from "../localization/LanguageContext";
import frenchProducts from "../data/products/fr";
import arabicProducts from "../data/products/ar";
import frenchCategories from "../data/categories/fr";
import arabicCategories from "../data/categories/ar";

import ProductGrid from "../components/product/ProductGrid";
import QuantitySelector from "../components/common/QuantitySelector";

import { calculateProductPrice } from "../utils/customization";
import { validateCustomization } from "../utils/validation";

// Create initial selections for a product.
// Required single-choice groups select their first option by default.
function getInitialSelections(product) {
  if (!product?.customization?.enabled) return {};

  return product.customization.groups.reduce((selections, group) => {
    if (group.type === "single" && group.required) {
      selections[group.id] = group.options[0]?.id ?? "";
    } else if (group.type === "multiple") {
      selections[group.id] = [];
    } else {
      selections[group.id] = "";
    }

    return selections;
  }, {});
}

function ProductDetails() {
  const { id } = useParams();
  const { language, direction, t } = useLanguage();
  const { addToCart } = useCart();
  const imageRef = useRef(null);
  const detailsRef = useRef(null);

  const products = language === "ar" ? arabicProducts : frenchProducts;
  const categories = language === "ar" ? arabicCategories : frenchCategories;

  const product = products.find((item) => item.id === Number(id));
  const [cartMessage, setCartMessage] = useState("");
  const [selectedOptions, setSelectedOptions] = useState(() =>
    getInitialSelections(product),
  );

  const [quantity, setQuantity] = useState(1);

  // Reset selections and quantity when the product changes.
  useEffect(() => {
    setSelectedOptions(getInitialSelections(product));
    setQuantity(1);
    setCartMessage("");
  }, [id, language]);

  // Keep the existing product entrance animations.
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion) return;

      const imageDirection = direction === "rtl" ? -35 : 35;

      gsap.from(imageRef.current, {
        x: imageDirection,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.from("[data-product-detail-item]", {
        y: 25,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.05,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    },
    { dependencies: [id, direction], revertOnUpdate: true },
  );

  // Handle invalid product ID.
  if (!product) {
    return (
      <section
        dir={direction}
        className="flex min-h-[70vh] items-center justify-center bg-[var(--color-background)] px-6 py-20"
      >
        <div className="max-w-lg text-center">
          <h1 className="font-[var(--font-heading)] text-3xl font-bold text-[var(--color-text)]">
            {t("productDetails.notFound")}
          </h1>

          <p className="mt-4 text-[var(--color-muted)]">
            {t("productDetails.notFoundDescription")}
          </p>

          <Link
            to="/menu"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-secondary)]"
          >
            {direction === "rtl" ? (
              <ArrowRight size={17} />
            ) : (
              <ArrowLeft size={17} />
            )}
            {t("productDetails.backToMenu")}
          </Link>
        </div>
      </section>
    );
  }

  const category = categories.find((item) => item.id === product.categoryId);

  const relatedProducts = products
    .filter(
      (item) =>
        item.categoryId === product.categoryId && item.id !== product.id,
    )
    .slice(0, 4);

  const hasCustomization = product.customization?.enabled === true;

  // Calculate the price of one customized product.
  const unitPrice = calculateProductPrice(product, selectedOptions);

  // Calculate the total price according to the quantity.
  const totalPrice = unitPrice * quantity;

  // Validate the selected customization options.
  const validation = validateCustomization(product, selectedOptions);

  // Handle single-choice options.
  const handleSingleChange = (groupId, optionId) => {
    setSelectedOptions((previous) => ({
      ...previous,
      [groupId]: optionId,
    }));
  };

  // Handle multiple-choice options.
  const handleMultipleChange = (group, optionId, isChecked) => {
    setSelectedOptions((previous) => {
      const currentOptions = previous[group.id] || [];

      if (isChecked) {
        if (currentOptions.length >= group.maxSelections) {
          return previous;
        }

        return {
          ...previous,
          [group.id]: [...currentOptions, optionId],
        };
      }

      return {
        ...previous,
        [group.id]: currentOptions.filter((id) => id !== optionId),
      };
    });
  };
  // ----------------------------------

  
function handleAddToCart() {
  const success = addToCart(product, selectedOptions, quantity);

  if (success) {
    setCartMessage(t("productDetails.addedToCart"));
  }
}


  return (
    <section
      dir={direction}
      className="min-h-screen bg-[var(--color-background)] px-6 py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Back to Menu */}
        <Link
          to="/menu"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-muted)] transition hover:text-[var(--color-primary)]"
        >
          {direction === "rtl" ? (
            <ArrowRight size={18} />
          ) : (
            <ArrowLeft size={18} />
          )}
          {t("productDetails.backToMenu")}
        </Link>

        {/* Product Information */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-14">
          {/* Product Image */}
          <div
            ref={imageRef}
            className="overflow-hidden rounded-3xl bg-[var(--color-surface)]"
          >
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square w-full object-cover"
            />
          </div>

          {/* Product Details */}
          <div ref={detailsRef} className="flex flex-col items-start">
            {category && (
              <span
                data-product-detail-item
                className="rounded-full bg-[var(--color-primary)]/10 px-4 py-2 text-xs font-bold text-[var(--color-primary)]"
              >
                {category.name}
              </span>
            )}

            <h1
              data-product-detail-item
              className="mt-5 font-[var(--font-heading)] text-3xl font-bold leading-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl"
            >
              {product.name}
            </h1>

            <p
              data-product-detail-item
              className="mt-6 text-base leading-8 text-[var(--color-muted)]"
            >
              {product.description}
            </p>

            <div className="mt-8 h-px w-full bg-[var(--color-border)]" />

            {/* Base Price */}
            <div
              data-product-detail-item
              className="mt-6 flex items-center gap-2"
            >
              <span className="text-sm font-medium text-[var(--color-muted)]">
                {t("productDetails.price")}
              </span>

              <p className="text-xl font-bold text-[var(--color-primary)]">
                {product.price} {t("common.currency")}
              </p>
            </div>

            {/* Customization Groups */}
            {hasCustomization && (
              <div className="mt-8 w-full space-y-7">
                {product.customization.groups.map((group) => (
                  <fieldset
                    key={group.id}
                    data-product-detail-item
                    className="w-full"
                  >
                    <legend className="mb-4 font-[var(--font-heading)] text-lg font-bold text-[var(--color-text)]">
                      {group.name}
                      {group.required && (
                        <span className="ms-2 text-xs font-medium text-[var(--color-primary)]">
                          *
                        </span>
                      )}
                    </legend>

                    <div className="space-y-3">
                      {group.options.map((option) => {
                        const isSelected =
                          group.type === "multiple"
                            ? (selectedOptions[group.id] || []).includes(
                                option.id,
                              )
                            : selectedOptions[group.id] === option.id;

                        return (
                          <label
                            key={option.id}
                            className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 transition ${
                              isSelected
                                ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5"
                                : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-primary)]/50"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <input
                                type={
                                  group.type === "multiple"
                                    ? "checkbox"
                                    : "radio"
                                }
                                name={`customization-${group.id}`}
                                checked={isSelected}
                                onChange={(event) => {
                                  if (group.type === "multiple") {
                                    handleMultipleChange(
                                      group,
                                      option.id,
                                      event.target.checked,
                                    );
                                  } else {
                                    handleSingleChange(group.id, option.id);
                                  }
                                }}
                                className="h-4 w-4 accent-[var(--color-primary)]"
                              />

                              <span className="text-sm font-medium text-[var(--color-text)]">
                                {option.name}
                              </span>
                            </span>

                            <span className="shrink-0 text-sm font-semibold text-[var(--color-primary)]">
                              {option.price > 0
                                ? `+${option.price} ${t("common.currency")}`
                                : t("productDetails.included")}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    {validation.errors[group.id] === "required" && (
                      <p className="mt-2 text-xs text-red-600">
                        {t("productDetails.requiredOption")}
                      </p>
                    )}

                    {validation.errors[group.id] === "tooMany" && (
                      <p className="mt-2 text-xs text-red-600">
                        {t("productDetails.tooManyOptions")}
                      </p>
                    )}
                  </fieldset>
                ))}
              </div>
            )}

            {/* Quantity */}
            <div
              data-product-detail-item
              className="mt-8 flex w-full flex-wrap items-center justify-between gap-4"
            >
              <span className="font-semibold text-[var(--color-text)]">
                {t("productDetails.quantity")}
              </span>

              <QuantitySelector quantity={quantity} onChange={setQuantity} />
            </div>

            {/* Total Price */}
            <div
              data-product-detail-item
              className="mt-8 w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-[var(--color-muted)]">
                  {t("productDetails.totalPrice")}
                </span>

                <span className="text-2xl font-bold text-[var(--color-primary)]">
                  {totalPrice} {t("common.currency")}
                </span>
              </div>

              {quantity > 1 && (
                <p className="mt-2 text-xs text-[var(--color-muted)]">
                  {unitPrice} {t("common.currency")} × {quantity}
                </p>
              )}
            </div>

              {/* add to cart */}
            <div data-product-detail-item className="mt-6 space-y-3">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!validation.isValid}
                className="w-full rounded-full bg-[#D2562D] px-6 py-4 font-semibold text-white transition hover:bg-[#A84524] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {t("productDetails.addToCart")}
              </button>

              {cartMessage && (
                <p
                  role="status"
                  className="text-center text-sm font-medium text-green-700"
                >
                  {cartMessage}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div data-product-detail-item className="mt-24">
            <div className="mb-8">
              <span className="text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)]">
                {t("productDetails.discoverMore")}
              </span>

              <h2 className="mt-2 font-[var(--font-heading)] text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
                {t("productDetails.relatedProducts")}
              </h2>
            </div>

            <ProductGrid products={relatedProducts} variant="default" />
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductDetails;
