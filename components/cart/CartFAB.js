"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FiShoppingBag } from "react-icons/fi";
import { useCart } from "@/context/CartContext";

export default function CartFAB() {
  const { cartCount, openCart } = useCart();

  return (
    <AnimatePresence>
      {cartCount > 0 && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          onClick={openCart}
          className="fixed bottom-24 right-6 z-40 bg-brand-navy text-white p-4 rounded-full shadow-2xl hover:bg-brand-navy-light transition"
          aria-label="Open inquiry cart"
        >
          <FiShoppingBag size={24} />
          <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-navy text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}