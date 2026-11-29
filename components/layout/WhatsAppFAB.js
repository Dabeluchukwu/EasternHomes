"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppFAB() {
  return (
    <a
      href="https://wa.me/2349074815410"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}