"use client";

import { motion } from "framer-motion";
import { FiMapPin, FiPlus, FiEye } from "react-icons/fi";

export default function PropertyCard({ property, onOpen, onAdd }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group bg-white/70 backdrop-blur-lg border border-white/60 rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-shadow flex flex-col"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={property.images?.[0]?.url || "/placeholder.jpg"}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="absolute top-3 left-3 bg-brand-gold text-brand-navy text-xs font-semibold px-3 py-1 rounded-full shadow">
          {property.category}
        </span>
        {property.images?.length > 1 && (
          <span className="absolute top-3 right-3 bg-black/60 backdrop-blur text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {property.images.length} photos
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col relative">
        <div className="absolute top-0 left-5 right-5 h-0.5 bg-brand-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
        <h3 className="font-bold text-lg text-brand-navy line-clamp-1 group-hover:text-brand-gold transition-colors">
          {property.title}
        </h3>
        <p className="flex items-center gap-1 text-gray-500 text-sm mt-1">
          <FiMapPin size={14} /> {property.location}
        </p>

        <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-100">
          <span className="text-brand-navy font-bold text-xl">
            ₦{Number(property.price).toLocaleString()}
          </span>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => onAdd(property)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-brand-navy text-white text-sm font-semibold px-3 py-2.5 rounded-lg hover:bg-brand-navy-light transition"
          >
            <FiPlus size={16} /> Add to Inquiry
          </button>
          <button
            onClick={() => onOpen(property)}
            className="inline-flex items-center justify-center gap-1.5 bg-brand-gold text-brand-navy text-sm font-semibold px-3 py-2.5 rounded-lg hover:bg-yellow-400 transition"
            aria-label="View details"
          >
            <FiEye size={16} /> View
          </button>
        </div>
      </div>
    </motion.div>
  );
}