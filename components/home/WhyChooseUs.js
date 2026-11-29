"use client";

import { motion } from "framer-motion";
import { FiShield, FiAward, FiTrendingUp, FiClock } from "react-icons/fi";
import FadeUp from "@/components/ui/FadeUp";

const reasons = [
  {
    icon: FiShield,
    title: "Verified Properties",
    desc: "Every listing is verified and documented so you never worry about title disputes.",
  },
  {
    icon: FiAward,
    title: "Trusted Experience",
    desc: "Over a decade of delivering quality real estate across Enugu and beyond.",
  },
  {
    icon: FiTrendingUp,
    title: "Flexible Payment Plans",
    desc: "We offer installment options to make property ownership accessible to everyone.",
  },
  {
    icon: FiClock,
    title: "Dedicated Support",
    desc: "Our team is always available to guide you from inquiry to key handover.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 px-4 bg-gradient-to-br from-brand-navy via-brand-navy to-brand-navy-light overflow-hidden">
      {/* Blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-brand-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        <FadeUp className="text-center mb-14">
          <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">
            Why Eastern Homes
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-2">
            Why Choose Us
          </h2>
          <p className="text-gray-300 mt-3 max-w-xl mx-auto">
            We make finding your dream home simple, safe, and affordable.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <FadeUp key={r.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 h-full hover:bg-white/10 hover:border-brand-gold/50 transition-colors"
                >
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-14 h-14 flex items-center justify-center rounded-2xl bg-brand-gold/20 text-brand-gold mb-5 group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors"
                  >
                    <Icon size={26} />
                  </motion.div>
                  <h3 className="font-bold text-white text-lg mb-2 group-hover:text-brand-gold transition-colors">
                    {r.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{r.desc}</p>
                </motion.div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}