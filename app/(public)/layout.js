

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFAB from "@/components/layout/WhatsAppFAB";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "react-hot-toast";

export default function PublicLayout({ children }) {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-brand-white relative overflow-x-hidden">
        {/* Background blur blobs for glassmorphism */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-gold/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-10 w-96 h-96 bg-brand-navy/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-brand-gold/15 rounded-full blur-3xl" />
        </div>

        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
        <WhatsAppFAB />
        <Toaster position="top-right" />
      </div>
    </CartProvider>
  );
}