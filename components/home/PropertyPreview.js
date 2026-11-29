"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import api from "@/lib/api";
import { FiMapPin, FiArrowUpRight } from "react-icons/fi";
import FadeUp from "@/components/ui/FadeUp";
import Spinner from "@/components/ui/Spinner";

export default function PropertyPreview() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const { data } = await api.get("/api/properties");
        setProperties(data.slice(0, 6));
      } catch (err) {
        console.error("Failed to fetch properties:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <FadeUp className="text-center mb-14">
          <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy mt-2">
            Featured Properties
          </h2>
          <p className="text-gray-600 mt-3 max-w-xl mx-auto">
            Handpicked listings from our latest portfolio — ready for you to
            explore.
          </p>
        </FadeUp>

        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : properties.length === 0 ? (
          <p className="text-center text-gray-500 py-12">
            No properties available yet. Check back soon!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((p, i) => (
              <FadeUp key={p._id} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group bg-white/70 backdrop-blur-lg border border-white/60 rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-shadow"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={p.images?.[0]?.url || "/placeholder.jpg"}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute top-3 left-3 bg-brand-gold text-brand-navy text-xs font-semibold px-3 py-1 rounded-full shadow">
                      {p.category}
                    </span>
                    <span className="absolute top-3 right-3 bg-brand-navy/80 backdrop-blur text-white text-xs font-semibold px-3 py-1 rounded-full">
                      For {p.category === "Land" ? "Sale" : p.category}
                    </span>
                  </div>

                  <div className="p-5 relative">
                    <div className="absolute top-0 left-5 right-5 h-0.5 bg-brand-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                    <h3 className="font-bold text-lg text-brand-navy line-clamp-1 group-hover:text-brand-gold transition-colors">
                      {p.title}
                    </h3>
                    <p className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                      <FiMapPin size={14} /> {p.location}
                    </p>

                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                      <span className="text-brand-navy font-bold text-xl">
                        ₦{Number(p.price).toLocaleString()}
                      </span>
                      <Link
                        href="/properties"
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-brand-navy text-white group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors"
                        aria-label={`View ${p.title}`}
                      >
                        <FiArrowUpRight size={18} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        )}

        <FadeUp className="text-center mt-14">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 bg-brand-navy text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-navy-light transition hover:-translate-y-0.5 shadow-lg"
          >
            View All Properties →
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}