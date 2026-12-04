"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  FiGrid,
  FiHome,
  FiMail,
  FiExternalLink,
  FiLogOut,
} from "react-icons/fi";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: FiGrid },
  { href: "/admin/properties", label: "Properties", icon: FiHome },
  { href: "/admin/messages", label: "Messages", icon: FiMail },
];

export default function AdminShell({ children }) {
  const { logout, admin } = useAuth();
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  // Login page: bare shell, no sidebar
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="h-screen flex bg-gray-50 overflow-hidden">
      <aside className="w-64 flex-shrink-0 bg-brand-navy text-white flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-white/10">
          <Link href="/admin/dashboard" className="text-xl font-bold">
            Eastern<span className="text-brand-gold">Homes</span>
          </Link>
          <p className="text-xs text-gray-400 mt-1">Admin Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                  active
                    ? "bg-brand-gold text-brand-navy shadow"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-1">
          <div className="px-4 py-2 text-xs text-gray-400">
            Signed in as
            <div className="text-white font-medium truncate">
              {admin?.email || "Admin"}
            </div>
          </div>
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition"
          >
            <FiExternalLink size={18} /> View Site
          </Link>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-300 hover:bg-red-500/20 hover:text-red-200 transition"
          >
            <FiLogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 h-screen overflow-y-auto">
        <div className="p-6 md:p-10 max-w-7xl mx-auto">{children}</div>
      </div>
    </div>
  );
}