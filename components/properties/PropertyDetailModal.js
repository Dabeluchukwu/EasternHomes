"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiMapPin,
  FiHome,
  FiMaximize,
  FiPlus,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

export default function PropertyDetailModal({ property, onClose, onAdd }) {
  const [imgIndex, setImgIndex] = useState(0);
  if (!property) return null;

  const images = property.images || [];
  const hasMultiple = images.length > 1;

  const next = () => setImgIndex((i) => (i + 1) % images.length);
  const prev = () => setImgIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image carousel */}
          <div className="relative h-72 md:h-96 bg-gray-100 overflow-hidden rounded-t-2xl">
            {images.length > 0 ? (
              <>
                <motion.img
                  key={imgIndex}
                  src={images[imgIndex].url}
                  alt={property.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
                {hasMultiple && (
                  <>
                    <button
                      onClick={prev}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white transition"
                    >
                      <FiChevronLeft size={20} />
                    </button>
                    <button
                      onClick={next}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white transition"
                    >
                      <FiChevronRight size={20} />
                    </button>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {images.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setImgIndex(i)}
                          className={`h-2 rounded-full transition-all ${
                            i === imgIndex
                              ? "bg-brand-gold w-6"
                              : "bg-white/70 w-2"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No image
              </div>
            )}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition"
              aria-label="Close"
            >
              <FiX size={20} />
            </button>
          </div>

          {/* Details */}
          <div className="p-6 md:p-8">
            <span className="inline-block bg-brand-gold/20 text-brand-navy text-xs font-semibold px-3 py-1 rounded-full mb-3">
              {property.category}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-brand-navy">
              {property.title}
            </h2>
            <p className="flex items-center gap-1 text-gray-500 mt-2">
              <FiMapPin size={15} /> {property.location}
            </p>

            <div className="flex flex-wrap gap-3 mt-5">
              {property.bedrooms != null && (
                <div className="flex items-center gap-2 bg-brand-navy/5 rounded-lg px-3 py-2">
                  <FiHome className="text-brand-navy" />
                  <span className="text-sm text-brand-navy">
                    {property.bedrooms} Bedroom{property.bedrooms !== 1 ? "s" : ""}
                  </span>
                </div>
              )}
              {property.bathrooms != null && (
                <div className="flex items-center gap-2 bg-brand-navy/5 rounded-lg px-3 py-2">
                  <FiHome className="text-brand-navy" />
                  <span className="text-sm text-brand-navy">
                    {property.bathrooms} Bathroom{property.bathrooms !== 1 ? "s" : ""}
                  </span>
                </div>
              )}
              {property.size && (
                <div className="flex items-center gap-2 bg-brand-navy/5 rounded-lg px-3 py-2">
                  <FiMaximize className="text-brand-navy" />
                  <span className="text-sm text-brand-navy">{property.size}</span>
                </div>
              )}
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-brand-navy mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-gray-100">
              <div>
                <div className="text-sm text-gray-500">Price</div>
                <div className="text-2xl font-bold text-brand-navy">
                  ₦{Number(property.price).toLocaleString()}
                </div>
              </div>
              <button
                onClick={() => onAdd(property)}
                className="inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-navy font-semibold px-6 py-3 rounded-lg hover:bg-yellow-400 transition"
              >
                <FiPlus /> Add to Inquiry
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}