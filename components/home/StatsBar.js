"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 500, suffix: "+", label: "Properties Sold" },
  { value: 300, suffix: "+", label: "Happy Clients" },
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Locations Covered" },
];

export default function StatsBar() {
  return (
    <section className="relative z-10 -mt-16 px-4">
      <div className="max-w-5xl mx-auto bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl shadow-2xl py-8 px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="text-center group cursor-default"
          >
            <div className="text-3xl md:text-4xl font-bold text-brand-navy group-hover:text-brand-gold transition-colors">
              <AnimatedCounter to={s.value} suffix={s.suffix} />
            </div>
            <div className="text-sm text-gray-600 mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}