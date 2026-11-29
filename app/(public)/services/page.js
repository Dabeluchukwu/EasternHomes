"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import FadeUp from "@/components/ui/FadeUp";
import { FiHome, FiKey, FiTool, FiTrendingUp, FiArrowRight } from "react-icons/fi";

const services = [
  {
    icon: FiHome,
    title: "Property Sales",
    image: "/service-1.jpg",
    description:
      "Browse verified residential and commercial properties across Enugu State and beyond. Every listing is title-checked, documented, and priced transparently.",
    points: ["Verified titles and documentation", "Residential homes & duplexes", "Land plots with C of O"],
  },
  {
    icon: FiKey,
    title: "Rentals & Leasing",
    image: "/service-2.jpg",
    description:
      "Find quality rental properties for short or long-term stays. We handle tenant vetting, lease drafting, and move-in coordination.",
    points: ["Short & long-term rentals", "Tenant vetting included", "Lease documentation handled"],
  },
  {
    icon: FiTool,
    title: "Property Management",
    image: "/service-3.jpg",
    description:
      "Own property but don't want the day-to-day hassle? We manage maintenance, tenant relations, rent collection, and reporting on your behalf.",
    points: ["Maintenance coordination", "Rent collection & reporting", "Tenant relations management"],
  },
  {
    icon: FiTrendingUp,
    title: "Investment Advisory",
    image: "/service-4.jpg",
    description:
      "Whether you're diversifying into real estate or scaling an existing portfolio, our team helps you identify high-yield opportunities.",
    points: ["High-yield property sourcing", "Market analysis & timing", "Portfolio diversification"],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero with photo */}
      <div className="relative py-24 px-4 text-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: "url('/services-hero.jpg')" }}
        />
        <div className="absolute inset-0 bg-brand-navy/75" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <span className="inline-block bg-white/10 backdrop-blur-lg border border-white/30 rounded-full px-4 py-1.5 text-sm mb-5">
            What We Offer
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold">Our Services</h1>
          <p className="text-gray-200 mt-4 max-w-2xl mx-auto text-lg">
            Everything you need to buy, rent, manage, or invest in property — under one trusted roof.
          </p>
        </motion.div>
      </div>

      {/* Service cards with images */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <FadeUp key={s.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden h-full"
                >
                  {/* Image header */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/30 to-transparent" />
                    <div className="absolute bottom-4 left-5 flex items-center gap-3 text-white">
                      <motion.div
                        whileHover={{ rotate: 12, scale: 1.15 }}
                        className="w-12 h-12 flex items-center justify-center rounded-xl bg-brand-gold text-brand-navy shadow-lg"
                      >
                        <Icon size={22} />
                      </motion.div>
                      <h3 className="text-xl font-bold">{s.title}</h3>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {s.description}
                    </p>
                    <ul className="space-y-2 mb-5">
                      {s.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-sm text-gray-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-brand-navy font-semibold text-sm hover:text-brand-gold transition group/link"
                    >
                      Learn more
                      <FiArrowRight className="transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>

                  {/* Gold sweep bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                </motion.div>
              </FadeUp>
            );
          })}
        </div>

        {/* CTA */}
        <FadeUp className="text-center mt-16">
          <div className="relative max-w-3xl mx-auto bg-brand-navy rounded-2xl p-10 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-gold/20 rounded-full blur-3xl" />
            <div className="relative">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Not sure which service fits you?
              </h3>
              <p className="text-gray-300 mb-6">
                Talk to our team — we'll guide you to the right option.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-brand-gold text-brand-navy font-semibold px-8 py-3.5 rounded-lg hover:bg-yellow-400 transition hover:-translate-y-0.5 shadow-lg"
              >
                Talk to Our Team →
              </Link>
            </div>
          </div>
        </FadeUp>
      </section>
    </div>
  );
}