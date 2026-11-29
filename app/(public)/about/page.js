"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FadeUp from "@/components/ui/FadeUp";
import { FiTarget, FiEye, FiHeart, FiAward } from "react-icons/fi";

const pillars = [
  {
    icon: FiTarget,
    title: "Our Mission",
    text: "To make property ownership simple, transparent, and accessible for every Nigerian family — whether you're buying your first home, securing land for the future, or investing in commercial space.",
  },
  {
    icon: FiEye,
    title: "Our Vision",
    text: "To be the most trusted real estate partner in Eastern Nigeria, known for verified properties, honest pricing, and a client-first approach that turns first-time buyers into lifelong advocates.",
  },
  {
    icon: FiHeart,
    title: "Our Values",
    text: "Integrity above profit. Transparency in every transaction. Flexibility in payment plans. And a relentless commitment to delivering exactly what we promise — on time, every time.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero band with photo */}
      <div className="relative py-24 px-4 text-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: "url('/about-hero.jpg')" }}
        />
        <div className="absolute inset-0 bg-brand-navy/75" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <span className="inline-block bg-white/10 backdrop-blur-lg border border-white/30 rounded-full px-4 py-1.5 text-sm mb-5">
            Since 2013
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold">
            About Eastern Homes
          </h1>
          <p className="text-gray-200 mt-4 max-w-2xl mx-auto text-lg">
            Building trust, one property at a time.
          </p>
        </motion.div>
      </div>

      {/* Story with image split */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <FadeUp>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="/about-story.jpg"
                alt="Eastern Homes estate"
                className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/40 to-transparent" />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-lg rounded-xl px-4 py-3 shadow-lg">
                <div className="flex items-center gap-2 text-brand-navy">
                  <FiAward className="text-brand-gold" size={20} />
                  <span className="font-semibold text-sm">10+ Years of Trust</span>
                </div>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div className="bg-white/60 backdrop-blur-lg border border-white/50 rounded-2xl shadow-lg p-8 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-4">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Eastern Homes was founded with a simple observation: buying
                  property in Nigeria was unnecessarily complicated, opaque, and
                  often risky.
                </p>
                <p>
                  We started with a single estate in Enugu and a promise — every
                  property we list is verified, every price is transparent, and
                  every client gets a dedicated point of contact.
                </p>
                <p>
                  Today, we've helped over 300 families and investors secure
                  property across Enugu State and beyond.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Founder card */}
      <section className="pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeUp>
            <div className="relative bg-brand-navy rounded-2xl shadow-2xl overflow-hidden md:flex items-center">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-gold/15 rounded-full blur-3xl" />
              <div className="md:w-1/3 h-64 md:h-auto bg-brand-gold/20 flex items-center justify-center relative">
                <motion.div
                  animate={{ boxShadow: ["0 0 0 0 rgba(245,176,65,0.4)", "0 0 0 20px rgba(245,176,65,0)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-32 h-32 rounded-full bg-brand-gold text-brand-navy flex items-center justify-center text-4xl font-bold shadow-lg"
                >
                  EH
                </motion.div>
              </div>
              <div className="md:w-2/3 p-8 text-white relative">
                <div className="text-brand-gold font-semibold text-sm uppercase tracking-wider">
                  Founder & CEO
                </div>
                <h3 className="text-2xl font-bold mt-1">Founder's Name</h3>
                <p className="text-gray-300 mt-3 leading-relaxed">
                  "Real estate should be the most exciting purchase of your life
                  — not the most stressful. We built Eastern Homes to make it
                  exactly that."
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="pb-24 px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <FadeUp key={p.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group bg-white/60 backdrop-blur-lg border border-white/50 rounded-2xl shadow-lg p-6 md:p-8 flex gap-5"
                >
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-2xl bg-brand-gold/20 text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors"
                  >
                    <Icon size={26} />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-navy mb-2">
                      {p.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{p.text}</p>
                  </div>
                </motion.div>
              </FadeUp>
            );
          })}
        </div>
      </section>
    </div>
  );
}