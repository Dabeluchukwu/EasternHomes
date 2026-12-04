"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";
import {
  FiArrowLeft,
  FiSend,
  FiTrash2,
  FiMail,
  FiInbox,
  FiCheckCircle,
  FiClock,
} from "react-icons/fi";
import AdminGuard from "@/components/admin/AdminGuard";
import Spinner from "@/components/ui/Spinner";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

const FILTERS = ["All", "Unread", "Read", "Replied"];

const statusStyle = (status) => {
  switch (status) {
    case "unread":
      return "bg-brand-gold/20 text-brand-navy font-semibold";
    case "replied":
      return "bg-green-100 text-green-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [replying, setReplying] = useState(false);

  // Delete flow
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const { data } = await api.get("/api/contact");
        setMessages(data);
      } catch (err) {
        console.error("Failed to load messages:", err);
        toast.error("Failed to load messages");
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  const filtered = useMemo(() => {
    if (filter === "All") return messages;
    if (filter === "Unread") return messages.filter((m) => m.status === "unread");
    if (filter === "Read") return messages.filter((m) => m.status === "read");
    if (filter === "Replied") return messages.filter((m) => m.status === "replied");
    return messages;
  }, [messages, filter]);

  // Auto-mark-as-read when opening
  const openMessage = async (msg) => {
    setSelected(msg);
    setReplyText("");
    if (msg.status === "unread") {
      try {
        const { data } = await api.put(`/api/contact/${msg._id}/read`);
        setMessages((prev) =>
          prev.map((m) => (m._id === msg._id ? data : m))
        );
        setSelected(data);
      } catch (err) {
        console.error("Failed to mark as read:", err);
      }
    }
  };

  const closeMessage = () => {
    setSelected(null);
    setReplyText("");
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!selected || !replyText.trim()) {
      toast.error("Please enter a reply");
      return;
    }
    setReplying(true);
    try {
      const { data } = await api.post(`/api/contact/${selected._id}/reply`, {
        reply: replyText.trim(),
      });
      setMessages((prev) =>
        prev.map((m) => (m._id === selected._id ? data : m))
      );
      setSelected(data);
      setReplyText("");
      toast.success("Reply sent");
    } catch (err) {
      console.error("Reply failed:", err);
      toast.error(
        err.response?.data?.message || "Failed to send reply"
      );
    } finally {
      setReplying(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.delete(`/api/contact/${deleteTarget._id}`);
      setMessages((prev) => prev.filter((m) => m._id !== deleteTarget._id));
      if (selected?._id === deleteTarget._id) closeMessage();
      toast.success("Message deleted");
      setDeleteTarget(null);
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error(err.response?.data?.message || "Failed to delete");
    } finally {
      setDeleting(false);
    }
  };

  const unreadCount = messages.filter((m) => m.status === "unread").length;

  return (
    <AdminGuard>
      <div>
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-brand-navy">
            Inbox
          </h1>
          <p className="text-gray-500 mt-1">
            {messages.length} message{messages.length === 1 ? "" : "s"}
            {unreadCount > 0 && (
              <span className="ml-2 text-brand-gold font-semibold">
                ({unreadCount} unread)
              </span>
            )}
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        ) : (
          <>
            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-5">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                    filter === f
                      ? "bg-brand-navy text-white shadow"
                      : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {f}
                  {f === "Unread" && unreadCount > 0 && (
                    <span className="ml-1.5 bg-brand-gold text-brand-navy text-xs px-1.5 rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Two-pane layout */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex h-[calc(100vh-280px)] min-h-[400px]">
                {/* Left: message list — hidden on mobile when a message is selected */}
                <div
                  className={`w-full md:w-96 md:border-r border-gray-100 flex-shrink-0 overflow-y-auto ${
                    selected ? "hidden md:block" : "block"
                  }`}
                >
                  {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400 p-8">
                      <FiInbox size={40} className="mb-2" />
                      <p className="text-sm">No {filter.toLowerCase()} messages</p>
                    </div>
                  ) : (
                    <ul className="divide-y divide-gray-100">
                      {filtered.map((m) => (
                        <li key={m._id}>
                          <button
                            onClick={() => openMessage(m)}
                            className={`w-full text-left p-4 hover:bg-gray-50 transition ${
                              selected?._id === m._id
                                ? "bg-brand-gold/10 border-l-4 border-brand-gold"
                                : "border-l-4 border-transparent"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-semibold text-brand-navy text-sm truncate">
                                {m.name}
                              </span>
                              <span
                                className={`text-[10px] uppercase px-2 py-0.5 rounded-full flex-shrink-0 ${statusStyle(
                                  m.status
                                )}`}
                              >
                                {m.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 truncate">
                              {m.subject}
                            </p>
                            <p className="text-xs text-gray-400 truncate mt-1">
                              {m.email}
                            </p>
                            <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                              <FiClock size={10} />
                              {new Date(m.createdAt).toLocaleString()}
                            </p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Right: detail pane — full screen on mobile when selected */}
                <div
                  className={`flex-1 flex flex-col ${
                    selected ? "block" : "hidden md:flex"
                  }`}
                >
                  {!selected ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400 p-8">
                      <FiMail size={48} className="mb-3" />
                      <p className="text-sm">Select a message to view</p>
                    </div>
                  ) : (
                    <>
                      {/* Header */}
                      <div className="p-4 md:p-5 border-b border-gray-100 flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <button
                            onClick={closeMessage}
                            className="md:hidden inline-flex items-center gap-1 text-brand-navy text-sm font-semibold mb-2"
                          >
                            <FiArrowLeft size={16} /> Back
                          </button>
                          <h2 className="font-bold text-brand-navy text-lg truncate">
                            {selected.subject}
                          </h2>
                          <p className="text-sm text-gray-600 mt-1">
                            From <span className="font-medium">{selected.name}</span>{" "}
                            &lt;{selected.email}&gt;
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            {selected.phone} ·{" "}
                            {new Date(selected.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <button
                          onClick={() => setDeleteTarget(selected)}
                          className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition flex-shrink-0"
                          aria-label="Delete message"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>

                      {/* Scrollable body */}
                      <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-5">
                        <div className="bg-gray-50 rounded-xl p-4">
                          <p className="text-sm text-gray-700 whitespace-pre-line">
                            {selected.message}
                          </p>
                        </div>

                        {selected.reply && (
                          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                            <div className="flex items-center gap-1.5 text-green-700 text-xs font-semibold uppercase mb-2">
                              <FiCheckCircle size={12} /> Your Reply
                            </div>
                            <p className="text-sm text-gray-700 whitespace-pre-line">
                              {selected.reply}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Reply form */}
                      <form
                        onSubmit={handleReply}
                        className="p-4 md:p-5 border-t border-gray-100 bg-white"
                      >
                        <label className="block text-sm font-medium text-brand-navy mb-2">
                          {selected.reply ? "Send another reply" : "Reply"}
                        </label>
                        <textarea
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          rows={3}
                          placeholder={`Reply to ${selected.name}...`}
                          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold resize-none text-sm"
                        />
                        <div className="flex justify-end mt-2">
                          <button
                            type="submit"
                            disabled={replying || !replyText.trim()}
                            className="inline-flex items-center gap-2 bg-brand-navy text-white font-semibold px-4 py-2 rounded-lg hover:bg-brand-navy-light transition disabled:opacity-60 disabled:cursor-not-allowed text-sm"
                          >
                            {replying ? (
                              <>
                                <Spinner size="sm" /> Sending...
                              </>
                            ) : (
                              <>
                                <FiSend size={14} /> Send Reply
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete this message?"
        message={`The message from "${deleteTarget?.name}" will be permanently deleted.`}
        confirmText={deleting ? "Deleting..." : "Delete"}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminGuard>
  );
}