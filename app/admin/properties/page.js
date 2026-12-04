"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import toast from "react-hot-toast";
import {
  FiPlus,
  FiTrash2,
  FiEdit2,
  FiTag,
  FiMapPin,
  FiImage,
} from "react-icons/fi";
import AdminGuard from "@/components/admin/AdminGuard";
import Spinner from "@/components/ui/Spinner";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import FadeUp from "@/components/ui/FadeUp";

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Delete flow
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Rename flow
  const [renameOpen, setRenameOpen] = useState(false);
  const [renameOld, setRenameOld] = useState("");
  const [renameNew, setRenameNew] = useState("");
  const [renaming, setRenaming] = useState(false);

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

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.delete(`/api/properties/${deleteTarget._id}`);
      setProperties((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      toast.success("Property deleted");
      setDeleteTarget(null);
      // Refresh categories in case the deleted item was the last of its category
      const catsRes = await api.get("/api/properties/categories");
      setCategories(catsRes.data);
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error(err.response?.data?.message || "Failed to delete");
    } finally {
      setDeleting(false);
    }
  };

  const openRename = (cat) => {
    setRenameOld(cat);
    setRenameNew(cat);
    setRenameOpen(true);
  };

  const handleRename = async () => {
    if (!renameOld || !renameNew.trim() || renameOld === renameNew.trim()) {
      toast.error("Please enter a different new category name");
      return;
    }
    setRenaming(true);
    try {
      const { data } = await api.put("/api/properties/categories/rename", {
        oldCategory: renameOld,
        newCategory: renameNew.trim(),
      });
      toast.success(`Renamed ${data.modifiedCount} propert${data.modifiedCount === 1 ? "y" : "ies"}`);
      setRenameOpen(false);
      fetchData();
    } catch (err) {
      console.error("Rename failed:", err);
      toast.error(err.response?.data?.message || "Failed to rename");
    } finally {
      setRenaming(false);
    }
  };

  return (
    <AdminGuard>
      <div>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-brand-navy">
              Manage Properties
            </h1>
            <p className="text-gray-500 mt-1">
              {properties.length} propert{properties.length === 1 ? "y" : "ies"} in your portfolio
            </p>
          </div>
          <Link
            href="/admin/properties/add"
            className="inline-flex items-center justify-center gap-2 bg-brand-navy text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-brand-navy-light transition"
          >
            <FiPlus /> Add Item
          </Link>
        </div>

        {/* Categories management */}
        {categories.length > 0 && (
          <FadeUp>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <FiTag className="text-brand-gold" />
                <h2 className="font-bold text-brand-navy">Categories</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => openRename(cat)}
                    className="group inline-flex items-center gap-2 bg-brand-navy/5 hover:bg-brand-gold/20 border border-gray-200 hover:border-brand-gold px-3 py-1.5 rounded-full text-sm text-brand-navy transition"
                  >
                    {cat}
                    <FiEdit2
                      size={12}
                      className="text-gray-400 group-hover:text-brand-navy"
                    />
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">
                Click any category to rename it across all properties.
              </p>
            </div>
          </FadeUp>
        )}

        {/* List */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        ) : properties.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
            <FiImage className="mx-auto text-gray-300 mb-3" size={48} />
            <p className="text-gray-500 mb-4">No properties yet.</p>
            <Link
              href="/admin/properties/add"
              className="inline-flex items-center gap-2 bg-brand-gold text-brand-navy font-semibold px-5 py-2.5 rounded-lg hover:bg-yellow-400 transition"
            >
              <FiPlus /> Add Your First Property
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {properties.map((p, i) => (
              <FadeUp key={p._id} delay={(i % 6) * 0.05}>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                  <div className="relative h-40 bg-gray-100">
                    {p.images?.[0]?.url ? (
                      <img
                        src={p.images[0].url}
                        alt={p.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                        <FiImage size={32} />
                      </div>
                    )}
                    <span className="absolute top-2 left-2 bg-brand-gold text-brand-navy text-xs font-semibold px-2.5 py-1 rounded-full">
                      {p.category}
                    </span>
                    {p.images?.length > 1 && (
                      <span className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                        {p.images.length} photos
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-bold text-brand-navy line-clamp-1">
                      {p.title}
                    </h3>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                      <FiMapPin size={12} /> {p.location}
                    </p>
                    <div className="text-brand-navy font-bold mt-2">
                      ₦{Number(p.price).toLocaleString()}
                    </div>
                    <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                      <Link
                        href={`/admin/properties/edit/${p._id}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-brand-navy/5 text-brand-navy text-sm font-semibold px-3 py-2 rounded-lg hover:bg-brand-navy/10 transition"
                      >
                        <FiEdit2 size={14} /> Edit
                      </Link>
                      <button
                        onClick={() => setDeleteTarget(p)}
                        className="inline-flex items-center justify-center gap-1.5 bg-red-50 text-red-600 text-sm font-semibold px-3 py-2 rounded-lg hover:bg-red-100 transition"
                        aria-label={`Delete ${p.title}`}
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        )}
      </div>

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete this property?"
        message={`"${deleteTarget?.title}" and all its images will be permanently deleted. This cannot be undone.`}
        confirmText={deleting ? "Deleting..." : "Delete"}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* Rename category modal */}
      {renameOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-brand-navy mb-2">
              Rename Category
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              This will update every property currently using this category.
            </p>
            <label className="block text-sm font-medium text-brand-navy mb-1">
              New name
            </label>
            <input
              type="text"
              value={renameNew}
              onChange={(e) => setRenameNew(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold mb-4"
              placeholder="e.g. For Sale"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setRenameOpen(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleRename}
                disabled={renaming}
                className="px-4 py-2 rounded-lg bg-brand-navy text-white hover:bg-brand-navy-light transition disabled:opacity-60"
              >
                {renaming ? "Renaming..." : "Rename"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminGuard>
  );
}