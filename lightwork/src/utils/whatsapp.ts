export interface WhatsAppOrderDetails {
  name: string;
  size: string;
  /** Price the customer will actually pay (sale price when a sale is active). */
  price: number | null;
  /** Original price. Pass it only when `price` is a discounted price. */
  originalPrice?: number | null;
  sku?: string | null;
  quantity?: number;
}

export interface WhatsAppCartCheckoutDetails {
  items: WhatsAppOrderDetails[];
  customerName?: string;
  fulfillment?: "delivery" | "pickup";
  deliveryNote?: string;
}

const CURRENCY_SYMBOL = "N$";
export const FALLBACK_WHATSAPP_NUMBER = "264814953446";
export const FALLBACK_WHATSAPP_DISPLAY = "081 495 3446";

/** Formats a number as Namibian dollars, e.g. 1250 -> "N$1,250". */
export function formatPrice(amount: number): string {
  const formatted = new Intl.NumberFormat("en-NA", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  return `${CURRENCY_SYMBOL}${formatted}`;
}

/**
 * Resolves the business WhatsApp number from (1) explicit override / Prismic settings,
 * (2) NEXT_PUBLIC_WHATSAPP_NUMBER, or (3) the fallback number, keeping digits only.
 * Converts 10-digit local Namibian numbers starting with "0" (e.g. 081 495 3446)
 * to international format (264814953446) for wa.me links.
 */
export function getBusinessWhatsAppNumber(override?: string | null): string {
  const raw =
    (override && override.trim()) ||
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ||
    FALLBACK_WHATSAPP_NUMBER;
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 10) {
    return `264${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppUrl(message: string, phoneNumber?: string | null): string {
  const number = getBusinessWhatsAppNumber(phoneNumber);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(details: WhatsAppOrderDetails): string {
  const { name, size, price, originalPrice, sku, quantity = 1 } = details;

  const lines: string[] = [
    "Hi Lightwork Clothing, I'd like to order:",
    "",
    `Item: ${name}`,
    `Size: ${size}`,
    `Qty: ${quantity}`,
  ];

  if (price !== null) {
    const isDiscounted =
      typeof originalPrice === "number" && originalPrice > price;
    const total = price * quantity;

    lines.push(
      isDiscounted
        ? `Price: ${formatPrice(price)} each (sale price, was ${formatPrice(originalPrice)})`
        : `Price: ${formatPrice(price)} each`,
    );

    if (quantity > 1) {
      lines.push(`Total: ${formatPrice(total)}`);
    }
  }

  if (sku) {
    lines.push(`SKU: ${sku}`);
  }

  lines.push(
    "",
    "Please confirm stock availability and EFT / eWallet / cash payment details.",
  );

  return lines.join("\n");
}

/** Returns a `https://wa.me/<number>?text=...` link with a single-item order pre-filled. */
export function buildWhatsAppOrderUrl(
  details: WhatsAppOrderDetails,
  phoneNumber?: string | null,
): string {
  return buildWhatsAppUrl(buildOrderMessage(details), phoneNumber);
}

export function buildCartOrderMessage(details: WhatsAppCartCheckoutDetails): string {
  const { items, customerName, fulfillment, deliveryNote } = details;

  const lines: string[] = [
    "Hi Lightwork Clothing, I'd like to place an order:",
    "",
  ];

  let subtotal = 0;
  let hasUnpriced = false;

  items.forEach((item, idx) => {
    const qty = item.quantity ?? 1;
    const unitPrice = item.price;
    let priceText = "Price on request";

    if (typeof unitPrice === "number") {
      subtotal += unitPrice * qty;
      const isDiscounted =
        typeof item.originalPrice === "number" && item.originalPrice > unitPrice;
      const lineTotal = formatPrice(unitPrice * qty);
      priceText = isDiscounted
        ? `${formatPrice(unitPrice)} (was ${formatPrice(item.originalPrice as number)}) x ${qty} = ${lineTotal}`
        : `${formatPrice(unitPrice)} x ${qty} = ${lineTotal}`;
    } else {
      hasUnpriced = true;
    }

    lines.push(`${idx + 1}. ${item.name}`);
    lines.push(`   Size: ${item.size} | Qty: ${qty} | ${priceText}`);
    if (item.sku) {
      lines.push(`   SKU: ${item.sku}`);
    }
  });

  lines.push("");
  if (subtotal > 0) {
    lines.push(
      `Estimated Subtotal: ${formatPrice(subtotal)}${hasUnpriced ? " (+ unpriced items)" : ""}`,
    );
  }

  if (customerName?.trim()) {
    lines.push(`Name: ${customerName.trim()}`);
  }
  if (fulfillment) {
    lines.push(
      `Fulfillment: ${fulfillment === "delivery" ? "Delivery" : "Local Pickup"}`,
    );
  }
  if (deliveryNote?.trim()) {
    lines.push(`Location / Note: ${deliveryNote.trim()}`);
  }

  lines.push(
    "",
    "Please confirm availability and payment details (EFT / eWallet / Cash).",
  );

  return lines.join("\n");
}

export function buildWhatsAppCartCheckoutUrl(
  details: WhatsAppCartCheckoutDetails,
  phoneNumber?: string | null,
): string {
  return buildWhatsAppUrl(buildCartOrderMessage(details), phoneNumber);
}
