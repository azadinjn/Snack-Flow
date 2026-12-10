import { Link } from "react-router-dom";
import { useLanguage } from "../localization/LanguageContext";
import { useCart } from "../context/CartContext";
import { useRef } from "react";
import { gsap, useGSAP } from "../animations/gsap";
import { Plus, Minus, Trash2 } from "lucide-react";



function Cart() {
  const { t, direction } = useLanguage();
  const {
    cartItems,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const headerRef = useRef(null);
  const itemsRef = useRef(null);
  const summaryRef = useRef(null);
  const emptyRef = useRef(null);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: {
          duration: 0.6,
          ease: "power3.out",
        },
      });

      // Header
      if (headerRef.current) {
        gsap.set(headerRef.current, {
          autoAlpha: 0,
          y: 20,
        });

        timeline.to(headerRef.current, {
          autoAlpha: 1,
          y: 0,
        });
      }

      // Cart Items
      if (itemsRef.current) {
        const items = itemsRef.current.querySelectorAll(".cart-item");

        gsap.set(items, {
          autoAlpha: 0,
          y: 20,
        });

        timeline.to(
          items,
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.12,
          },
          "-=0.25",
        );
      }

      // Cart Summary
      if (summaryRef.current) {
        gsap.set(summaryRef.current, {
          autoAlpha: 0,
          y: 20,
        });

        timeline.to(
          summaryRef.current,
          {
            autoAlpha: 1,
            y: 0,
          },
          "-=0.3",
        );
      }

      // Empty Cart
      if (emptyRef.current) {
        gsap.set(emptyRef.current, {
          autoAlpha: 0,
          y: 20,
        });

        timeline.to(
          emptyRef.current,
          {
            autoAlpha: 1,
            y: 0,
          },
          "-=0.25",
        );
      }
    },
    {
      dependencies: [cartItems.length, direction],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      dir={direction}
      className="min-h-[60vh] bg-[#F4F3F0] px-5 py-12 md:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1200px]">
        <div ref={headerRef} className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            {t("common.cart")}
          </p>

          <h1 className="font-[var(--font-heading)] text-3xl font-bold text-[#291A12] md:text-4xl">
            {t("cart.title")}
          </h1>

          <p className="mt-2 text-sm text-[#746B58]">
            {cartCount} {t("cart.itemsCount")}
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div
            ref={emptyRef}
            className="rounded-3xl border border-[#E9E7E2] bg-white px-6 py-16 text-center shadow-sm"
          >
            <h2 className="text-xl font-bold text-[#291A12]">
              {t("cart.emptyTitle")}
            </h2>

            <p className="mt-3 text-sm text-[#746B58]">
              {t("cart.emptyDescription")}
            </p>

            <Link
              to="/menu"
              className="mt-7 inline-flex rounded-full bg-[var(--color-primary)] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-secondary)]"
            >
              {t("cart.continueShopping")}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
            {/* Cart Items - Next Step */}

            <div ref={itemsRef} className="space-y-4">
              {cartItems.map((item) => (
                <article
                  key={item.cartItemId}
                  className="cart-item flex flex-col gap-4 rounded-3xl border border-[#E9E7E2] bg-white p-4 shadow-sm sm:flex-row"
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-32 w-full rounded-2xl object-cover sm:h-36 sm:w-36"
                  />

                  {/* Product Information */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <h2 className="font-semibold text-[#291A12]">
                        {item.name}
                      </h2>

                      <p className="mt-1 text-sm text-[#746B58]">
                        {t("cart.basePrice")}: {item.basePrice} DH
                      </p>

                      {item.selectedOptionDetails?.length > 0 && (
                        <div className="mt-3 space-y-1">
                          {item.selectedOptionDetails.map((option) => (
                            <div
                              key={`${option.groupId}-${option.optionId}`}
                              className="flex flex-wrap justify-between gap-2 text-sm text-[#746B58]"
                            >
                              <span>
                                {option.groupName}: {option.optionName}
                              </span>

                              <span>+{option.price} DH</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <p className="mt-4 font-bold text-[var(--color-primary)]">
                      {item.unitPrice} DH
                      <span className="ms-1 text-xs font-normal text-[#746B58]">
                        / {t("cart.unit")}
                      </span>
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 rounded-full border border-[#E9E7E2] p-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label={t("cart.decreaseQuantity")}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#291A12] transition hover:bg-[#F4F3F0] disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <Minus size={15} />
                      </button>

                      <span
                        className="min-w-5 text-center text-sm font-semibold"
                        aria-live="polite"
                      >
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity + 1)
                        }
                        aria-label={t("cart.increaseQuantity")}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#291A12] transition hover:bg-[#F4F3F0]"
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    {/* Item Subtotal */}
                    <p className="font-bold text-[#291A12]">
                      {(item.unitPrice * item.quantity).toFixed(2)} DH
                    </p>

                    {/* Remove Item */}
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartItemId)}
                      aria-label={t("cart.removeItem")}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Cart Summary - Next Step */}

            <aside
              ref={summaryRef}
              className="h-fit rounded-3xl border border-[#E9E7E2] bg-white p-6 shadow-sm lg:sticky lg:top-28"
            >
              <h2 className="text-xl font-bold text-[#291A12]">
                {t("cart.summary")}
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm text-[#746B58]">
                  <span>{t("cart.itemsCount")}</span>
                  <span>{cartCount}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-[#746B58]">
                  <span>{t("cart.subtotal")}</span>
                  <span>{cartTotal.toFixed(2)} DH</span>
                </div>

                <div className="border-t border-[#E9E7E2] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#291A12]">
                      {t("cart.total")}
                    </span>

                    <span className="text-xl font-bold text-[var(--color-primary)]">
                      {cartTotal.toFixed(2)} DH
                    </span>
                  </div>
                </div>
              </div>

              <Link to="/checkout">
              <button
              type="button"
              className="mt-7 w-full  rounded-full bg-[var(--color-primary)] px-6 py-4 text-sm font-semibold text-white"
              >
                {t("cart.checkout")}
                </button>
              </Link>

              <button
                type="button"
                onClick={clearCart}
                className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-red-200 px-6 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={16} />
                {t("cart.clearCart")}
              </button>

              <Link
                to="/menu"
                className="mt-3 block text-center text-sm font-medium text-[#746B58] transition hover:text-[var(--color-primary)]"
              >
                {t("cart.continueShopping")}
              </Link>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

export default Cart;
