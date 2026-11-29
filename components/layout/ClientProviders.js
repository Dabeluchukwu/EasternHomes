"use client";

import { CartProvider } from "@/context/CartContext";
import { Toaster } from "react-hot-toast";
import CartFAB from "@/components/cart/CartFAB";
import CartModal from "@/components/cart/CartModal";

export default function ClientProviders({ children }) {
  return (
    <CartProvider>
      {children}
      <CartFAB />
      <CartModal />
      <Toaster position="top-right" />
    </CartProvider>
  );
}