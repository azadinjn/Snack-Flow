
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useLanguage } from "../localization/LanguageContext";

import frProducts from "../data/products/fr";
import arProducts from "../data/products/ar";

import { calculateProductPrice } from "../utils/customization";
import { validateCustomization } from "../utils/validation";

const CartContext = createContext(null);

function areOptionsEqual(first = {}, second = {}) {
  const firstKeys = Object.keys(first).sort();
  const secondKeys = Object.keys(second).sort();

  if (firstKeys.length !== secondKeys.length) return false;

  return firstKeys.every((key, index) => {
    if (key !== secondKeys[index]) return false;

    const firstValue = first[key];
    const secondValue = second[key];

    if (Array.isArray(firstValue) && Array.isArray(secondValue)) {
      const sortedFirst = [...firstValue].sort();
      const sortedSecond = [...secondValue].sort();

      return (
        sortedFirst.length === sortedSecond.length &&
        sortedFirst.every((value, i) => value === sortedSecond[i])
      );
    }

    return firstValue === secondValue;
  });
}

function cloneOptions(options = {}) {
  return Object.fromEntries(
    Object.entries(options).map(([key, value]) => [
      key,
      Array.isArray(value) ? [...value] : value,
    ]),
  );
}

export function CartProvider({ children }) {
  const { language } = useLanguage();

  const products = language === "ar" ? arProducts : frProducts;

  const [savedItems, setSavedItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("snackflow-cart");

      if (!savedCart) return [];

      const parsedCart = JSON.parse(savedCart);

      return Array.isArray(parsedCart) ? parsedCart : [];
    } catch {
      return [];
    }
  });

  // Save cart data in localStorage.
  useEffect(() => {
    try {
      localStorage.setItem("snackflow-cart", JSON.stringify(savedItems));
    } catch (error) {
      console.error("Could not save cart:", error);
    }
  }, [savedItems]);

  // Build cart items using the current language.
  const cartItems = useMemo(() => {
    return savedItems
      .map((item) => {
        const product = products.find(
          (product) => product.id === item.productId,
        );

        if (!product) return null;

        const selectedOptions = item.selectedOptions || {};

        const selectedOptionDetails =
          product.customization?.groups?.flatMap((group) => {
            const selected = selectedOptions[group.id];

            const selectedIds =
              group.type === "multiple"
                ? Array.isArray(selected)
                  ? selected
                  : []
                : selected
                  ? [selected]
                  : [];

            return selectedIds
              .map((optionId) => {
                const option = group.options.find(
                  (option) => option.id === optionId,
                );

                if (!option) return null;

                return {
                  groupId: group.id,
                  groupName: group.name,
                  optionId: option.id,
                  optionName: option.name,
                  price: option.price,
                };
              })
              .filter(Boolean);
          }) || [];

        return {
          cartItemId: item.cartItemId,
          productId: product.id,
          name: product.name,
          image: product.image,
          basePrice: product.price,
          unitPrice: calculateProductPrice(product, selectedOptions),
          selectedOptions,
          selectedOptionDetails,
          quantity: item.quantity,
        };
      })
      .filter(Boolean);
  }, [savedItems, products]);

  function addToCart(product, selectedOptions = {}, quantity = 1) {
    if (!product || !Number.isInteger(quantity) || quantity < 1) {
      return false;
    }

    const validation = validateCustomization(product, selectedOptions);

    if (!validation.isValid) return false;

    const normalizedOptions = cloneOptions(selectedOptions);

    setSavedItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) =>
          item.productId === product.id &&
          areOptionsEqual(item.selectedOptions, normalizedOptions),
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.cartItemId === existingItem.cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          cartItemId: crypto.randomUUID(),
          productId: product.id,
          selectedOptions: normalizedOptions,
          quantity,
        },
      ];
    });

    return true;
  }

  function removeFromCart(cartItemId) {
    setSavedItems((currentItems) =>
      currentItems.filter((item) => item.cartItemId !== cartItemId),
    );
  }

  function updateQuantity(cartItemId, quantity) {
    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) return;

    setSavedItems((currentItems) =>
      currentItems.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: newQuantity }
          : item,
      ),
    );
  }

  function clearCart() {
    setSavedItems([]);
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
