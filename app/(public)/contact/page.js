"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import api from "@/lib/api";
import toast from "react-hot-toast";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiSend,
  FiUser,
  FiMessageSquare,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Spinner from "@/components/ui/Spinner";
import FadeUp from "@/components/ui/FadeUp";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const contactItems = [
  {
    icon: FiPhone,
    label: "Phone",
    value: "0907 481 5410",
    href: "tel:+2349074815410",
    color: "text-brand-gold bg-brand-gold/20",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "0907 481 5410",
    href: "https://wa.me/2349074815410",
    color: "text-green-600 bg-green-100",
  },
  {
    icon: FiMail,
    label: "Email",
    value: "info@easternhomes.com",
    href: "mailto:info@easternhomes.com",
    color: "text-brand-gold bg-brand-gold/20",
  },
  {
    icon: FiMapPin,
    label: "Office",
    value: "Enugu State, Nigeria",
    href: null,
    color: "text-brand-gold bg-brand-gold/20",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.subject ||
      !form.message
    ) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/api/contact", form);
      toast.success("Message sent! We'll get back to you shortly.");
      setForm(initialForm);
    } catch (err) {
      console.error("Contact submit error:", err);
      toast.error(
        err.response?.data?.message || "Failed to send. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition";

  return (
    <div className="min-h-screen">
      {/* Hero with photo */}
      <div className="relative py-24 px-4 text-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: "url('/contact-hero.jpg')" }}
        />
        <div className="absolute inset-0 bg-brand-navy/75" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <span className="inline-block bg-white/10 backdrop-blur-lg border border-white/30 rounded-full px-4 py-1.5 text-sm mb-5">
            We'd Love to Hear From You
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold">
            Get in Touch
          </h1>
          <p className="text-gray-200 mt-4 max-w-xl mx-auto text-lg">
            Have a question about a property? Reach out — we respond within 24
            hours.
          </p>
        </motion.div>
      </div>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: contact info */}
          <div className="space-y-4">
            {contactItems.map((item, i) => {
              const Icon = item.icon;
              const content = (
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white/60 backdrop-blur-lg border border-white/50 rounded-2xl shadow-lg p-5 flex items-start gap-4 hover:shadow-xl transition-shadow"
                >
                  <div
                    className={`w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">{item.label}</div>
                    <div className="text-brand-navy font-semibold">
                      {item.value}
                    </div>
                  </div>
                </motion.div>
              );
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            <div className="relative bg-brand-navy rounded-2xl shadow-lg p-6 text-white overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-gold/15 rounded-full blur-2xl" />
              <div className="relative">
                <h3 className="font-bold mb-2">Office Hours</h3>
                <p className="text-sm text-gray-300">
                  Monday – Friday: 8am – 6pm
                </p>
                <p className="text-sm text-gray-300">Saturday: 9am – 4pm</p>
                <p className="text-sm text-gray-300">Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <FadeUp>
            <form
              onSubmit={handleSubmit}
              className="bg-white/60 backdrop-blur-lg border border-white/50 rounded-2xl shadow-lg p-6 md:p-8 space-y-4"
            >
              <h2 className="text-xl font-bold text-brand-navy mb-2">
                Send Us a Message
              </h2>

              <div>
                <label className="block text-sm font-medium text-brand-navy mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1">
                    Phone
                  </label>
                  <div className="relative">
                    <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="080..."
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-navy mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Inquiry about Eastern Homes Estate Phase 2"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-navy mb-1">
                  Message
                </label>
                <div className="relative">
                  <FiMessageSquare className="absolute left-3 top-3 text-gray-400" />
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us what you're looking for..."
                    className={`${inputClass} pl-10 resize-none`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy text-white font-semibold px-6 py-3 rounded-lg hover:bg-brand-navy-light transition disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-0.5"
              >
                {submitting ? (
                  <>
                    <Spinner size="sm" /> Sending...
                  </>
                ) : (
                  <>
                    <FiSend /> Send Message
                  </>
                )}
              </button>
              <p className="text-xs text-gray-500 text-center">
                We'll respond within 24 hours. You'll get an email
                acknowledgment right away.
              </p>
            </form>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
