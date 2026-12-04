"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { FiHome, FiMail, FiInbox, FiArrowRight } from "react-icons/fi";
import Spinner from "@/components/ui/Spinner";
import FadeUp from "@/components/ui/FadeUp";
import AdminGuard from "@/components/admin/AdminGuard";

export default function DashboardPage() {
  const [stats, setStats] = useState({ properties: 0, unreadMessages: 0, totalMessages: 0 });
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propsRes, msgsRes] = await Promise.all([
          api.get("/api/properties"),
          api.get("/api/contact"),
        ]);
        const messages = msgsRes.data;
        setStats({
          properties: propsRes.data.length,
          unreadMessages: messages.filter((m) => m.status === "unread").length,
          totalMessages: messages.length,
        });
        setRecentMessages(messages.slice(0, 5));
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    { label: "Total Properties", value: stats.properties, icon: FiHome, color: "bg-brand-navy text-white" },
    { label: "Unread Messages", value: stats.unreadMessages, icon: FiInbox, color: "bg-brand-gold text-brand-navy" },
    { label: "Total Messages", value: stats.totalMessages, icon: FiMail, color: "bg-white text-brand-navy border border-gray-200" },
  ];

  return (
    <AdminGuard>
      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : (
        <div>
          <FadeUp>
            <h1 className="text-2xl md:text-3xl font-bold text-brand-navy mb-2">Dashboard</h1>
            <p className="text-gray-500 mb-8">Welcome back. Here's what's happening at Eastern Homes.</p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {statCards.map((s, i) => {
              const Icon = s.icon;
              return (
                <FadeUp key={s.label} delay={i * 0.08}>
                  <div className={`rounded-2xl p-6 shadow-sm ${s.color}`}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm opacity-80">{s.label}</span>
                      <Icon size={20} className="opacity-80" />
                    </div>
                    <div className="text-3xl font-bold">{s.value}</div>
                  </div>
                </FadeUp>
              );
            })}
          </div>

          <FadeUp>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="font-bold text-brand-navy">Recent Messages</h2>
                <Link href="/admin/messages" className="text-sm text-brand-gold hover:underline flex items-center gap-1">
                  View All <FiArrowRight size={14} />
                </Link>
              </div>
              {recentMessages.length === 0 ? (
                <p className="text-center text-gray-500 py-10">No messages yet.</p>
              ) : (
                <ul className="divide-y divide-gray-100">
                  {recentMessages.map((m) => (
                    <li key={m._id} className="p-4 flex items-start justify-between gap-3 hover:bg-gray-50 transition">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-brand-navy text-sm">{m.name}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            m.status === "unread" ? "bg-brand-gold/20 text-brand-navy font-semibold"
                            : m.status === "replied" ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                          }`}>{m.status}</span>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-1 mt-0.5">{m.subject}</p>
                      </div>
                      <span className="text-xs text-gray-400 flex-shrink-0">
                        {new Date(m.createdAt).toLocaleDateString()}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </FadeUp>
        </div>
      )}
    </AdminGuard>
  );
}