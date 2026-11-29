"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FiArrowDown } from "react-icons/fi";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden"
    >
 {/* Parallax background */}
<motion.div
  style={{
    y: bgY,
    backgroundImage: "url('/hero-bg.jpg')",
  }}
  className="absolute inset-0 z-0 bg-cover bg-center scale-110"
/>

{/* Overlay */}
<div className="absolute inset-0 z-[1] bg-brand-navy/50" />
    <motion.div
      style={{ opacity }}
      className="relative z-[2] max-w-4xl mx-auto text-center text-white"
    >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block bg-white/10 backdrop-blur-lg border border-white/30 rounded-full px-4 py-1.5 text-sm mb-6"
        >
          🏡 Enugu's Most Trusted Real Estate Partner
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
        >
          Find Your Dream Home in{" "}
          <span className="relative inline-block text-brand-gold">
            Eastern Homes
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.8 }}
              className="absolute left-0 -bottom-2 h-1 bg-brand-gold rounded-full"
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto mb-10"
        >
          Discover premium properties, affordable land, and commercial spaces
          in the heart of Enugu State and beyond.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/properties"
            className="group bg-brand-gold text-brand-navy font-semibold px-8 py-3.5 rounded-lg hover:bg-yellow-400 transition shadow-lg hover:shadow-brand-gold/50 hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            Browse Properties
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/contact"
            className="bg-white/10 backdrop-blur-lg border border-white/50 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-white/20 transition hover:-translate-y-0.5"
          >
            Contact Us
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70"
      >
        <FiArrowDown size={24} />
      </motion.div>
    </section>
  );
}