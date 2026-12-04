"use client";

import { useCart } from "@/context/CartContext";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export default function WhatsAppButton({
  label = "Order via WhatsApp",
  message = "Hi Lightwork Clothing! I'd like to ask about ordering.",
  className = "",
}: {
  label?: string;
  message?: string;
  className?: string;
}) {
  const { settings } = useCart();
  const href = buildWhatsAppUrl(message, settings.whatsappNumber);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {label}
    </a>
  );
}
