import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import { Truck, ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import snackConfig from "../config/snack.config";
import { useLanguage } from "../localization/LanguageContext";
import { useCart } from "../context/CartContext";
import { useGSAP, gsap } from "../animations/gsap";

import { generateOrderMessage, generateWhatsAppUrl } from "../utils/whatsapp";

function Checkout() {
  const { t, direction, language } = useLanguage();
  const { cartItems, cartCount, cartTotal } = useCart();
  const { delivery, takeaway } = snackConfig.ordering;
  // -----------------------------------------------------------------------------------------------

  const headerRef = useRef(null);
  const contentRef = useRef(null);
  const summaryRef = useRef(null);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: {
          duration: 0.6,
          ease: "power3.out",
        },
      });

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

      if (contentRef.current) {
        const cards = contentRef.current.querySelectorAll(".checkout-card");

        gsap.set(cards, {
          autoAlpha: 0,
          y: 20,
        });

        timeline.to(
          cards,
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.15,
          },
          "-=0.25",
        );
      }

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
    },
    {
      dependencies: [direction, cartItems.length],
      revertOnUpdate: true,
    },
  );
  // -----------------------------------------------------------------------------------------------
  const [orderType, setOrderType] = useState(() => {
    if (delivery.enabled) return "delivery";
    if (takeaway.enabled) return "takeaway";
    return "";
  });

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [validationMessage, setValidationMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setCustomerInfo((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setValidationMessage("");
  };
  // ---------------------------------------------

  const handleWhatsAppOrder = () => {
    // Validate customer information
    if (!validateCheckout()) return;

    // Check delivery minimum order
    if (isBelowMinimum) {
      setValidationMessage("");
      return;
    }

    // Generate order message
    const message = generateOrderMessage({
      language,
      customerInfo,
      orderType,
      cartItems,
      subtotal,
      deliveryFee,
      total: finalTotal,
      notes: customerInfo.notes,
    });

    // Generate WhatsApp URL
    const whatsappUrl = generateWhatsAppUrl(message);

    // Open WhatsApp
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // ---------------------------------------------
  const validateCheckout = () => {
    const newErrors = {};

    if (!customerInfo.name.trim()) {
      newErrors.name = "required";
    }

    const phone = customerInfo.phone.replace(/[\s()-]/g, "");

    const moroccanPhoneRegex =
      /^(?:0[5-7]\d{8}|\+212[5-7]\d{8}|212[5-7]\d{8})$/;

    if (!phone) {
      newErrors.phone = "required";
    } else if (!moroccanPhoneRegex.test(phone)) {
      newErrors.phone = "invalidPhone";
    }

    if (orderType === "delivery" && !customerInfo.address.trim()) {
      newErrors.address = "required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setValidationMessage("");
      return false;
    }

    setValidationMessage(t("checkout.validationSuccess"));
    return true;
  };

  const subtotal = cartTotal;

  const deliveryFee = orderType === "delivery" ? delivery.fee : 0;

  const minimumOrder = delivery.minimumOrder;

  const isBelowMinimum = orderType === "delivery" && subtotal < minimumOrder;

  const remainingAmount = Math.max(0, minimumOrder - subtotal);

  const finalTotal = subtotal + deliveryFee;

  return (
    <section
      dir={direction}
      className="min-h-[60vh] bg-[#F4F3F0] px-5 py-12 md:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Page Header */}
        <div ref={headerRef} className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            {t("common.checkout")}
          </p>

          <h1 className="font-[var(--font-heading)] text-3xl font-bold text-[#291A12] md:text-4xl">
            {t("checkout.title")}
          </h1>

          <p className="mt-2 text-sm text-[#746B58]">
            {t("checkout.description")}
          </p>

          <Link
            to="/cart"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#E9E7E2] bg-white px-5 py-3 text-sm font-semibold text-[#291A12] transition hover:border-[#D2562D] hover:text-[#D2562D]"
          >
            {direction == "rtl" ? (
              <>
                <ArrowRight size={18} />
                {t("checkout.backToCart")}
              </>
            ) : (
              <>
                <ArrowLeft size={18} />
                {t("checkout.backToCart")}
              </>
            )}
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-3xl border border-[#E9E7E2] bg-white px-6 py-16 text-center shadow-sm">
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
            {/* Checkout Form */}
            <div ref={contentRef} className="space-y-6">
              {/* Delivery Method */}

              <div className=" checkout-card rounded-3xl border border-[#E9E7E2] bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-[#291A12]">
                  {t("checkout.deliveryMethod")}
                </h2>

                <div
                  checkout-card
                  className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  {delivery.enabled && (
                    <button
                      type="button"
                      onClick={() => setOrderType("delivery")}
                      aria-pressed={orderType === "delivery"}
                      className={`flex items-center gap-4 rounded-2xl border p-4 text-start transition ${
                        orderType === "delivery"
                          ? "border-[var(--color-primary)] bg-[#FFF5F0]"
                          : "border-[#E9E7E2] hover:border-[#D2562D]"
                      }`}
                    >
                      <Truck
                        size={24}
                        className="shrink-0 text-[var(--color-primary)]"
                      />

                      <div>
                        <p className="font-bold text-[#291A12]">
                          {t("checkout.delivery")}
                        </p>

                        <p className="mt-1 text-sm text-[#746B58]">
                          {snackConfig.ordering.delivery.fee} DH
                        </p>
                      </div>
                    </button>
                  )}

                  {takeaway.enabled && (
                    <button
                      type="button"
                      onClick={() => setOrderType("takeaway")}
                      aria-pressed={orderType === "takeaway"}
                      className={`flex items-center gap-4 rounded-2xl border p-4 text-start transition ${
                        orderType === "takeaway"
                          ? "border-[var(--color-primary)] bg-[#FFF5F0]"
                          : "border-[#E9E7E2] hover:border-[#D2562D]"
                      }`}
                    >
                      <ShoppingBag
                        size={24}
                        className="shrink-0 text-[var(--color-primary)]"
                      />

                      <div>
                        <p className="font-bold text-[#291A12]">
                          {t("checkout.takeaway")}
                        </p>

                        <p className="mt-1 text-sm text-[#746B58]">
                          {t("checkout.noDeliveryFee")}
                        </p>
                      </div>
                    </button>
                  )}

                  {!delivery.enabled && !takeaway.enabled && (
                    <p className="text-sm text-red-600">
                      {t("checkout.noMethodsAvailable")}
                    </p>
                  )}
                </div>
              </div>

              {/* Customer Information */}

              <div className="checkout-card rounded-3xl border border-[#E9E7E2] bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-[#291A12]">
                  {t("checkout.customerInfo")}
                </h2>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="customer-name"
                      className="mb-2 block text-sm font-semibold text-[#291A12]"
                    >
                      {t("checkout.name")}
                    </label>

                    <input
                      id="customer-name"
                      type="text"
                      name="name"
                      value={customerInfo.name}
                      onChange={handleInputChange}
                      placeholder={t("checkout.namePlaceholder")}
                      className="w-full rounded-xl border border-[#E9E7E2] bg-[#FAF9F7] px-4 py-3 outline-none transition focus:border-[#D2562D]"
                    />

                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">
                        {t("checkout.requiredField")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="customer-phone"
                      className="mb-2 block text-sm font-semibold text-[#291A12]"
                    >
                      {t("checkout.phone")}
                    </label>

                    <input
                      id="customer-phone"
                      type="tel"
                      name="phone"
                      value={customerInfo.phone}
                      onChange={handleInputChange}
                      placeholder={t("checkout.phonePlaceholder")}
                      className="w-full rounded-xl border border-[#E9E7E2] bg-[#FAF9F7] px-4 py-3 outline-none transition focus:border-[#D2562D]"
                    />

                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">
                        {t(
                          errors.phone === "invalidPhone"
                            ? "checkout.invalidPhone"
                            : "checkout.requiredField",
                        )}
                      </p>
                    )}
                  </div>

                  {orderType === "delivery" && (
                    <div>
                      <label
                        htmlFor="customer-address"
                        className="mb-2 block text-sm font-semibold text-[#291A12]"
                      >
                        {t("checkout.address")}
                      </label>

                      <textarea
                        id="customer-address"
                        name="address"
                        value={customerInfo.address}
                        onChange={handleInputChange}
                        placeholder={t("checkout.addressPlaceholder")}
                        rows={3}
                        className="w-full resize-none rounded-xl border border-[#E9E7E2] bg-[#FAF9F7] px-4 py-3 outline-none transition focus:border-[#D2562D]"
                      />

                      {errors.address && (
                        <p className="mt-1 text-sm text-red-600">
                          {t("checkout.requiredField")}
                        </p>
                      )}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="customer-notes"
                      className="mb-2 block text-sm font-semibold text-[#291A12]"
                    >
                      {t("checkout.notes")}
                    </label>

                    <textarea
                      id="customer-notes"
                      name="notes"
                      value={customerInfo.notes}
                      onChange={handleInputChange}
                      placeholder={t("checkout.notesPlaceholder")}
                      rows={3}
                      className="w-full resize-none rounded-xl border border-[#E9E7E2] bg-[#FAF9F7] px-4 py-3 outline-none transition focus:border-[#D2562D]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={validateCheckout}
                    className="w-full rounded-xl bg-[#D2562D] px-6 py-3 font-semibold text-white transition hover:bg-[#A84524]"
                  >
                    {t("checkout.validateInformation")}
                  </button>

                  {validationMessage && (
                    <p className="mt-3 text-center text-sm font-medium text-green-700">
                      {validationMessage}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Order Summary */}

            <aside
              ref={summaryRef}
              className="h-fit rounded-3xl border border-[#E9E7E2] bg-white p-6 shadow-sm lg:sticky lg:top-28"
            >
              <h2 className="text-xl font-bold text-[#291A12]">
                {t("checkout.summary")}
              </h2>

              <div className="mt-6 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex items-center gap-3 border-b border-[#E9E7E2] pb-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-xl object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-[#291A12]">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm text-[#746B58]">
                        {item.quantity} × {item.unitPrice.toFixed(2)} DH
                      </p>
                    </div>

                    <span className="shrink-0 text-sm font-bold text-[#291A12]">
                      {(item.unitPrice * item.quantity).toFixed(2)} DH
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm text-[#746B58]">
                  <span>{t("cart.itemsCount")}</span>
                  <span>{cartCount}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-[#746B58]">
                  <span>{t("checkout.subtotal")}</span>
                  <span>{subtotal.toFixed(2)} DH</span>
                </div>

                <div className="flex items-center justify-between text-sm text-[#746B58]">
                  <span>{t("checkout.deliveryFee")}</span>
                  <span>{deliveryFee.toFixed(2)} DH</span>
                </div>

                <div className="border-t border-[#E9E7E2] pt-4">
                  <div className="flex items-center justify-between font-bold text-[#291A12]">
                    <span>{t("checkout.total")}</span>
                    <span>{finalTotal.toFixed(2)} DH</span>
                  </div>
                </div>

                {isBelowMinimum && (
                  <div className="rounded-xl bg-orange-50 p-4 text-sm text-[#A84524]">
                    <p>{t("checkout.minimumOrderMessage")}</p>

                    <p className="mt-2 font-bold">
                      {remainingAmount.toFixed(2)} DH
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  disabled={isBelowMinimum || !orderType}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-4 font-bold text-white transition hover:bg-[#1DA851] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FaWhatsapp size={20} />
                  {t("checkout.confirmOrder")}
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

export default Checkout;
