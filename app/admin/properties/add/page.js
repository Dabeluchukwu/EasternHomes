"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import api from "@/lib/api";
import AdminGuard from "@/components/admin/AdminGuard";
import PropertyForm from "@/components/admin/PropertyForm";

export default function AddPropertyPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api
      .get("/api/properties/categories")
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, []);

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
              Add Property
            </h1>
            <p className="text-gray-500 mt-1">Upload photos and fill in the details.</p>
          </div>
        </div>
        <PropertyForm categories={categories} mode="add" />
      </div>
    </AdminGuard>
  );
}