"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiTrash2,
  FiMinus,
  FiPlus,
  FiShoppingBag,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

export default function CartModal() {
  const {
    cart,
    cartCount,
    cartTotal,
    customerName,
    setCustomerName,
    updateQuantity,
    removeFromCart,
    clearCart,
    isCartOpen,
    closeCart,
  } = useCart();

  const [confirmClear, setConfirmClear] = useState(false);

  const handleWhatsApp = () => {
    const url = buildWhatsAppUrl({ cart, customerName });
    window.open(url, "_blank");
  };

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            className="fixed inset-0 z-[9999] flex justify-end bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          >
            <motion.div
              className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <FiShoppingBag className="text-brand-navy" />
                  <h2 className="text-lg font-bold text-brand-navy">
                    Your Inquiry ({cartCount})
                  </h2>
                </div>
                <button
                  onClick={closeCart}
                  className="p-2 rounded-full hover:bg-gray-100 transition"
                  aria-label="Close"
                >
                  <FiX size={20} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-5">
                {cart.length === 0 ? (
                  <div className="text-center text-gray-500 mt-16">
                    <FiShoppingBag size={48} className="mx-auto mb-3 text-gray-300" />
                    <p>Your inquiry list is empty.</p>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {cart.map((item) => (
                      <li
                        key={item._id}
                        className="flex gap-3 border border-gray-100 rounded-xl p-3"
                      >
                        <img
                          src={item.image || "/placeholder.jpg"}
                          alt={item.title}
                          className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-brand-navy text-sm line-clamp-1">
                            {item.title}
                          </h3>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {item.location}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1 border border-gray-200 rounded-lg">
                              <button
                                onClick={() =>
                                  updateQuantity(item._id, item.quantity - 1)
                                }
                                className="p-1.5 hover:bg-gray-100 rounded-l-lg"
                                aria-label="Decrease"
                              >
                                <FiMinus size={12} />
                              </button>
                              <span className="w-6 text-center text-sm font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item._id, item.quantity + 1)
                                }
                                className="p-1.5 hover:bg-gray-100 rounded-r-lg"
                                aria-label="Increase"
                              >
                                <FiPlus size={12} />
                              </button>
                            </div>
                            <button
                              onClick={() => removeFromCart(item._id)}
                              className="text-red-500 hover:text-red-700 p-1.5"
                              aria-label="Remove"
                            >
                              <FiTrash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="border-t border-gray-100 p-5 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1">
                      Your Name (optional)
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    />
                  </div>

                  <div className="flex items-center justify-between text-brand-navy">
                    <span className="font-semibold">Total Price</span>
                    <span className="font-bold text-xl">
                      ₦{Number(cartTotal).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setConfirmClear(true)}
                      className="p-3 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition"
                      aria-label="Clear cart"
                    >
                      <FiTrash2 size={18} />
                    </button>
                    <button
                      onClick={handleWhatsApp}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-green-500 text-white font-semibold px-4 py-3 rounded-lg hover:bg-green-600 transition"
                    >
                      <FaWhatsapp size={18} /> Send Inquiry on WhatsApp
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 text-center">
                    Prices are shown for reference. Final pricing will be
                    confirmed via WhatsApp.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        isOpen={confirmClear}
        title="Clear Inquiry List?"
        message="This will remove all properties from your inquiry list."
        confirmText="Clear"
        onConfirm={() => {
          clearCart();
          setConfirmClear(false);
        }}
        onCancel={() => setConfirmClear(false)}
      />
    </>
  );
}