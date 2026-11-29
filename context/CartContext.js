"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("eh_cart");
      const savedName = localStorage.getItem("eh_customer_name");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedName) setCustomerName(savedName);
    } catch (e) {
      console.error("Failed to hydrate cart:", e);
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist cart on change (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("eh_cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("eh_customer_name", customerName);
  }, [customerName, hydrated]);

  const addToCart = (property) => {
    setCart((prev) => {
      const existing = prev.find((item) => item._id === property._id);
      if (existing) {
        return prev.map((item) =>
          item._id === property._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          _id: property._id,
          title: property.title,
          price: property.price,
          image: property.images?.[0]?.url || null,
          location: property.location,
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return removeFromCart(id);
    setCart((prev) =>
      prev.map((item) => (item._id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setCustomerName("");
    localStorage.removeItem("eh_cart");
    localStorage.removeItem("eh_customer_name");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <CartContext.Provider
      value={{
        cart,
        customerName,
        setCustomerName,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isCartOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);