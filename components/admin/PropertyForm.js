"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import toast from "react-hot-toast";
import { FiUploadCloud, FiX, FiSave } from "react-icons/fi";
import Spinner from "@/components/ui/Spinner";

export default function PropertyForm({ initial, categories = [], mode = "add" }) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: initial?.title || "",
    category: initial?.category || "",
    description: initial?.description || "",
    price: initial?.price ?? "",
    location: initial?.location || "",
    bedrooms: initial?.bedrooms ?? "",
    bathrooms: initial?.bathrooms ?? "",
    size: initial?.size || "",
  });

  // New file selections (for add, and for edit = appended)
  const [newFiles, setNewFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  // Existing images in edit mode (remove via key)
  const [existingImages, setExistingImages] = useState(initial?.images || []);
  const [removedKeys, setRemovedKeys] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const combined = [...newFiles, ...files].slice(0, 10);
    setNewFiles(combined);
    setPreviews(combined.map((f) => URL.createObjectURL(f)));
    e.target.value = ""; // allow re-selecting the same files if needed
  };

  const removePreview = (index) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExisting = (key) => {
    setExistingImages((prev) => prev.filter((img) => img.key !== key));
    setRemovedKeys((prev) => [...prev, key]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    // Validation
    if (!form.title.trim() || !form.category.trim() || !form.location.trim()) {
      toast.error("Title, category and location are required");
      return;
    }
    if (!form.price || Number(form.price) <= 0) {
      toast.error("Please enter a valid price");
      return;
    }
    if (mode === "add" && newFiles.length === 0) {
      toast.error("Please upload at least one image");
      return;
    }
    if (mode === "edit" && existingImages.length === 0 && newFiles.length === 0) {
      toast.error("At least one image is required");
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v !== "" && v != null) fd.append(k, v);
      });
      newFiles.forEach((file) => fd.append("images", file));
      if (removedKeys.length > 0) {
        fd.append("removeImageKeys", JSON.stringify(removedKeys));
      }

      const config = { headers: { "Content-Type": "multipart/form-data" } };

      if (mode === "add") {
        await api.post("/api/properties", fd, config);
        toast.success("Property added");
      } else {
        await api.put(`/api/properties/${initial._id}`, fd, config);
        toast.success("Property updated");
      }
      router.push("/admin/properties");
    } catch (err) {
      console.error("Save failed:", err);
      toast.error(
        err.response?.data?.message || "Failed to save property"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold transition";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Image upload */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-bold text-brand-navy mb-4">Photos</h2>

        {/* Existing images (edit mode) */}
        {existingImages.length > 0 && (
          <div className="mb-4">
            <p className="text-xs text-gray-500 mb-2">Current photos</p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {existingImages.map((img) => (
                <div
                  key={img.key}
                  className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 group"
                >
                  <img
                    src={img.url}
                    alt="Property"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeExisting(img.key)}
                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                    aria-label="Remove image"
                  >
                    <FiX size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* New previews */}
        {previews.length > 0 && (
          <div className="mb-4">
            <p className="text-xs text-gray-500 mb-2">New photos ({previews.length})</p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {previews.map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 group"
                >
                  <img src={src} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removePreview(i)}
                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                    aria-label="Remove preview"
                  >
                    <FiX size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload input */}
        <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-300 hover:border-brand-gold rounded-xl p-6 cursor-pointer transition">
          <FiUploadCloud size={28} className="text-brand-gold" />
          <span className="text-sm text-gray-600">
            Click to upload images (up to 10, 5MB each)
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFiles}
            className="hidden"
          />
        </label>
      </div>

      {/* Core fields */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
        <h2 className="font-bold text-brand-navy">Details</h2>

        <div>
          <label className="block text-sm font-medium text-brand-navy mb-1">
            Title *
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            placeholder="e.g. Eastern Homes Estate Phase 2"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1">
              Category *
            </label>
            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              list="category-suggestions"
              placeholder="e.g. For Sale, Land, Commercial"
              className={inputClass}
            />
            <datalist id="category-suggestions">
              {categories.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
            <p className="text-xs text-gray-400 mt-1">
              Free text — type any name to create a new category.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1">
              Price (₦) *
            </label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
              min="0"
              placeholder="e.g. 25000000"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-brand-navy mb-1">
            Location *
          </label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            required
            placeholder="e.g. Lekki, Lagos"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1">
              Bedrooms
            </label>
            <input
              type="number"
              name="bedrooms"
              value={form.bedrooms}
              onChange={handleChange}
              min="0"
              placeholder="e.g. 4"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1">
              Bathrooms
            </label>
            <input
              type="number"
              name="bathrooms"
              value={form.bathrooms}
              onChange={handleChange}
              min="0"
              placeholder="e.g. 3"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1">
              Size
            </label>
            <input
              type="text"
              name="size"
              value={form.size}
              onChange={handleChange}
              placeholder="e.g. 500 sqm"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-brand-navy mb-1">
            Description *
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows={5}
            placeholder="Describe the property, its features, and any notable details."
            className={`${inputClass} resize-none`}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push("/admin/properties")}
          className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-brand-navy text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-brand-navy-light transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <Spinner size="sm" /> Saving...
            </>
          ) : (
            <>
              <FiSave /> {mode === "add" ? "Add Property" : "Save Changes"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}