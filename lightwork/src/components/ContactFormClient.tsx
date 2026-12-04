"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

const TOPICS = [
  "Order Inquiry",
  "Sizing & Fit Help",
  "Delivery / Pickup",
  "Bulk or Custom Order",
];

export default function ContactFormClient() {
  const { settings } = useCart();
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hi ${settings.siteName},`,
      "",
      `Topic: ${topic}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"), settings.whatsappNumber);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <h2 className="text-xl font-black uppercase tracking-tight text-neutral-950">
          Send a WhatsApp Message
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          Fill in your question below and it will open directly in WhatsApp with
          your message pre-filled.
        </p>
      </div>

      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-neutral-700"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Ndapewa"
          className="w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-neutral-700"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-neutral-950 focus:outline-none"
        >
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-neutral-700"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about sizes, stock, delivery timelines, or an existing order..."
          className="w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-6 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-700"
      >
        Open in WhatsApp
      </button>
    </form>
  );
}
