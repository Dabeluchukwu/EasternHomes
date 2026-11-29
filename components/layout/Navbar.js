"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/properties", label: "Properties" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-white/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-brand-navy">
            Eastern<span className="text-brand-gold">Homes</span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-brand-navy hover:text-brand-gold transition font-medium"
              >
                {l.label}
              </Link>
            ))}
            {isAuthenticated && (
              <Link
                href="/admin/dashboard"
                className="bg-brand-navy text-white px-4 py-2 rounded-lg hover:bg-brand-navy-light transition"
              >
                Dashboard
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-brand-navy text-2xl"
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-brand-navy hover:text-brand-gold transition font-medium"
              >
                {l.label}
              </Link>
            ))}
            {isAuthenticated && (
              <Link
                href="/admin/dashboard"
                onClick={() => setOpen(false)}
                className="bg-brand-navy text-white px-4 py-2 rounded-lg text-center"
              >
                Dashboard
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}