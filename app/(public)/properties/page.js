"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import { useCart } from "@/context/CartContext";
import PropertyCard from "@/components/properties/PropertyCard";
import PropertyDetailModal from "@/components/properties/PropertyDetailModal";
import Spinner from "@/components/ui/Spinner";
import FadeUp from "@/components/ui/FadeUp";
import toast from "react-hot-toast";

export default function PropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const { addToCart, openCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propsRes, catsRes] = await Promise.all([
          api.get("/api/properties"),
          api.get("/api/properties/categories"),
        ]);
        setProperties(propsRes.data);
        setCategories(catsRes.data);
      } catch (err) {
        console.error("Failed to load properties:", err);
        toast.error("Failed to load properties");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return properties;
    return properties.filter((p) => p.category === activeCategory);
  }, [properties, activeCategory]);

  const handleAdd = (property) => {
    addToCart(property);
    toast.success(`${property.title} added to inquiry`);
    openCart();
  };

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="bg-brand-navy py-14 px-4 text-center text-white relative overflow-hidden">
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl" />
        <div className="relative">
          <h1 className="text-3xl md:text-5xl font-bold">Our Properties</h1>
          <p className="text-gray-300 mt-3 max-w-xl mx-auto">
            Browse our curated listings — filter by category to find your next
            home, land, or commercial space.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Category filter */}
        {!loading && categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  activeCategory === cat
                    ? "bg-brand-gold text-brand-navy shadow"
                    : "bg-white/70 backdrop-blur border border-white/60 text-brand-navy hover:bg-brand-gold/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-500 py-20">
            No properties found for this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <FadeUp key={p._id} delay={(i % 6) * 0.06}>
                <PropertyCard
                  property={p}
                  onOpen={setSelectedProperty}
                  onAdd={handleAdd}
                />
              </FadeUp>
            ))}
          </div>
        )}
      </div>

      {/* Detail modal */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onAdd={(p) => {
            handleAdd(p);
            setSelectedProperty(null);
          }}
        />
      )}
    </div>
  );
}