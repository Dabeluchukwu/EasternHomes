"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import FadeUp from "@/components/ui/FadeUp";

export default function CTABanner() {
  return (
    <section className="py-24 px-4">
      <FadeUp>
        <div className="relative max-w-6xl mx-auto rounded-3xl shadow-2xl overflow-hidden">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
            backgroundImage: "url('/cta-bg.jpg')",
         }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/65 via-brand-navy/60 to-brand-navy/65" />
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -right-20 w-64 h-64 bg-brand-gold/20 rounded-full blur-3xl"
          />

          <div className="relative p-10 md:p-16 text-center text-white">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Ready to Find Your Next Home?
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's help you secure the perfect property. Reach out today and
              our team will guide you every step of the way.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brand-gold text-brand-navy font-semibold px-8 py-3.5 rounded-lg hover:bg-yellow-400 transition shadow-lg hover:shadow-brand-gold/40 hover:-translate-y-0.5"
            >
              Get Started Today →
            </Link>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}