
import snackConfig from "../config/snack.config";

export function generateWhatsAppUrl(message) {
  const phone = snackConfig.contact.whatsapp.replace(/\D/g, "");

  if (!phone) {
    throw new Error("WhatsApp number is missing.");
  }

  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${phone}?text=${encodedMessage}`;
}


export function generateOrderMessage({
  language,
  customerInfo,
  orderType,
  cartItems,
  subtotal,
  deliveryFee,
  total,
  notes,
}) {
  const isArabic = language === "ar";

  const labels = isArabic
    ? {
        title: "طلب جديد",
        customer: "معلومات الزبون",
        name: "الاسم",
        phone: "رقم الهاتف",
        address: "العنوان",
        orderType: "طريقة الاستلام",
        delivery: "التوصيل إلى المنزل",
        takeaway: "الاستلام من المحل",
        products: "المنتجات",
        quantity: "الكمية",
        options: "الاختيارات",
        subtotal: "المجموع الفرعي",
        deliveryFee: "رسوم التوصيل",
        total: "المجموع النهائي",
        notes: "ملاحظات",
        currency: "DH",
      }
    : {
        title: "Nouvelle commande",
        customer: "Informations du client",
        name: "Nom",
        phone: "Téléphone",
        address: "Adresse",
        orderType: "Mode de réception",
        delivery: "Livraison à domicile",
        takeaway: "À emporter",
        products: "Produits",
        quantity: "Quantité",
        options: "Options",
        subtotal: "Sous-total",
        deliveryFee: "Frais de livraison",
        total: "Total",
        notes: "Remarques",
        currency: "DH",
      };

  const lines = [
    `*${labels.title}*`,
    "",
    `*${labels.customer}*`,
    `${labels.name}: ${customerInfo.name}`,
    `${labels.phone}: ${customerInfo.phone}`,
    ...(orderType === "delivery"
      ? [`${labels.address}: ${customerInfo.address}`]
      : []),
    `${labels.orderType}: ${
      orderType === "delivery" ? labels.delivery : labels.takeaway
    }`,
    "",
    `*${labels.products}*`,
  ];

  cartItems.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.name}`,
      `   ${labels.quantity}: ${item.quantity}`,
      `   ${item.unitPrice.toFixed(2)} ${labels.currency}`,
      `   ${item.unitPrice.toFixed(2)} × ${item.quantity} = ${(item.unitPrice * item.quantity).toFixed(2)} ${labels.currency}`
    );

    if (item.selectedOptionDetails?.length) {
      lines.push(`   ${labels.options}:`);

      item.selectedOptionDetails.forEach((option) => {
        lines.push(`   - ${option.groupName}: ${option.optionName}`);
      });
    }

    lines.push("");
  });

  lines.push(
    `*${labels.subtotal}: ${subtotal.toFixed(2)} ${labels.currency}*`,
    `*${labels.deliveryFee}: ${deliveryFee.toFixed(2)} ${labels.currency}*`,
    `*${labels.total}: ${total.toFixed(2)} ${labels.currency}*`
  );

  if (notes?.trim()) {
    lines.push("", `${labels.notes}: ${notes.trim()}`);
  }

  return lines.join("\n");
}
