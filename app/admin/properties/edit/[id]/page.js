"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import api from "@/lib/api";
import AdminGuard from "@/components/admin/AdminGuard";
import PropertyForm from "@/components/admin/PropertyForm";
import Spinner from "@/components/ui/Spinner";

export default function EditPropertyPage() {
  const params = useParams();
  const id = params?.id;
  const [property, setProperty] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      api.get(`/api/properties/${id}`),
      api.get("/api/properties/categories"),
    ])
      .then(([propRes, catsRes]) => {
        setProperty(propRes.data);
        setCategories(catsRes.data);
      })
      .catch((err) => {
        console.error("Failed to load:", err);
        setError("Failed to load property.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <AdminGuard>
      <div>
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/admin/properties"
            className="p-2 rounded-lg hover:bg-gray-100 transition"
            aria-label="Back"
          >
            <FiArrowLeft />
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-brand-navy">
              Edit Property
            </h1>
            <p className="text-gray-500 mt-1">Update photos and details.</p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : property ? (
          <PropertyForm
            initial={property}
            categories={categories}
            mode="edit"
          />
        ) : null}
      </div>
    </AdminGuard>
  );
}