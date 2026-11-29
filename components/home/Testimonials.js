"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";
import FadeUp from "@/components/ui/FadeUp";

const testimonials = [
  {
    name: "Chinedu Okeke",
    role: "Property Buyer",
    initials: "CO",
    text: "Eastern Homes made buying my first home a breeze. The team was professional from start to finish.",
  },
  {
    name: "Amaka Nwosu",
    role: "Investor",
    initials: "AN",
    text: "I purchased two plots in Enugu through them. The documentation was clean and the process was transparent.",
  },
  {
    name: "Emeka Obi",
    role: "Landowner",
    initials: "EO",
    text: "Their installment plan helped me secure my land without stress. Highly recommended!",
  },
  {
    name: "Ngozi Eze",
    role: "Commercial Client",
    initials: "NE",
    text: "They helped us find the perfect commercial space for our business. Great service and great people.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => setIndex((p) => (p + 1) % testimonials.length);
  const prev = () =>
    setIndex((p) => (p - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, index]);

  const t = testimonials[index];

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <FadeUp className="text-center mb-14">
          <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy mt-2">
            What Our Clients Say
          </h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            Real stories from people who trusted us with their property journey.
          </p>
        </FadeUp>

        <div
          className="relative bg-white/60 backdrop-blur-lg border border-white/50 rounded-3xl shadow-2xl p-8 md:p-14 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-gold/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-navy/10 rounded-full blur-3xl" />

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="text-center relative z-10"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-brand-navy text-white flex items-center justify-center text-xl font-bold shadow-lg">
                {t.initials}
              </div>

              <div className="flex justify-center gap-1 mb-5 text-brand-gold">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} fill="currentColor" size={18} />
                ))}
              </div>

              <p className="text-lg md:text-2xl text-gray-700 italic mb-6 leading-relaxed">
                "{t.text}"
              </p>
              <div className="font-bold text-brand-navy text-lg">{t.name}</div>
              <div className="text-sm text-brand-gold font-medium">{t.role}</div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/80 hover:bg-brand-gold text-brand-navy transition shadow-lg hover:scale-110"
          >
            <FiChevronLeft size={22} />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/80 hover:bg-brand-gold text-brand-navy transition shadow-lg hover:scale-110"
          >
            <FiChevronRight size={22} />
          </button>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "bg-brand-gold w-8" : "bg-gray-300 w-2"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}