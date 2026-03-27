"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { operationsApi } from "@/lib/api/operations";
import { useNotifications } from "@/hooks/useNotifications";
import type { SalesEntry } from "@/lib/api/sales";

const LIMIT = 10;

const getInitials = (name: string) =>
  name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

const COLORS = ["#9CA3AF", "#C9A54C", "#6EE7B7", "#FCA5A5", "#93C5FD", "#A78BFA", "#FCD34D"];
const getColor = (name: string) => COLORS[name.charCodeAt(0) % COLORS.length];

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
    " • " +
    d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
  );
};

export default function OperationsPage() {
  const [entries, setEntries] = useState<SalesEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [unitCode, setUnitCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const { notifications } = useNotifications(true);
  const prevLenRef = useRef(0);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await operationsApi.getDashboard({ search, unitCode, page, limit: LIMIT });
      setEntries(res.data.entries);
      setTotal(res.data.total);
    } catch {
      setEntries([]);
    } finally {
      setLoading(false);
    }
  }, [search, unitCode, page]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // show toast + refresh only when a NEW notification arrives
  useEffect(() => {
    if (notifications.length === 0 || notifications.length <= prevLenRef.current) return;
    prevLenRef.current = notifications.length;

    const latest = notifications[0];
    setToast(`New unit: ${latest.unitCode} — ${latest.submittedBy?.fullName ?? "Unknown"}`);
    fetchData();

    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [notifications, fetchData]);

  const totalPages = Math.max(1, Math.ceil(total / LIMIT));

  return (
    <div className="min-h-full flex flex-col" style={{ backgroundColor: "#F0EFEF" }}>

      {/* Toast */}
      {toast && (
        <div
          className="fixed top-5 right-5 z-50 flex items-center gap-3 rounded-xl px-5 py-3.5 text-white text-sm font-semibold shadow-lg"
          style={{ backgroundColor: "#8B6914" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          {toast}
        </div>
      )}

      <div className="flex-1 px-10 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Sales Entry Dashboard</h1>
        <p className="text-sm text-gray-400 mb-8 max-w-xl">
          Real-time editorial monitoring of unit sales performance and executive lead tracking across the Sovereign portfolio.
        </p>

        {/* Search bar */}
        <div className="flex items-center gap-3 mb-5">
          <div className="relative flex-1 max-w-xs">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Filter by Sales Name..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full rounded-lg border border-gray-200 bg-white pl-9 pr-4 py-2.5 text-sm text-gray-600 placeholder-gray-300 outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition"
            />
          </div>
          <div className="relative flex-1 max-w-xs">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Unit Code (e.g. A-1010)"
              value={unitCode}
              onChange={(e) => { setUnitCode(e.target.value); setPage(1); }}
              className="w-full rounded-lg border border-gray-200 bg-white pl-9 pr-4 py-2.5 text-sm text-gray-600 placeholder-gray-300 outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition"
            />
          </div>
          <button
            onClick={fetchData}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-600 tracking-wide hover:bg-gray-50 transition"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" />
            </svg>
            Refine
          </button>
        </div>

        {/* Table */}
        <div className="rounded-xl overflow-hidden border border-gray-200">
          <div className="grid grid-cols-[2fr_1fr_1.5fr_1.5fr_1fr] px-6 py-3.5" style={{ backgroundColor: "#1a1a1a" }}>
            <div className="text-xs font-semibold tracking-widest text-white uppercase">Sales Name</div>
            <div className="text-xs font-semibold tracking-widest text-white uppercase">Unit Code</div>
            <div className="text-xs font-semibold tracking-widest text-white uppercase">Owner Phone</div>
            <div className="text-xs font-semibold tracking-widest text-white uppercase">Time Stamp</div>
            <div className="text-xs font-semibold tracking-widest text-white uppercase text-right">Actions</div>
          </div>

          <div className="bg-white divide-y divide-gray-100">
            {loading ? (
              <div className="px-6 py-10 text-center text-sm text-gray-400">Loading...</div>
            ) : entries.length === 0 ? (
              <div className="px-6 py-10 text-center text-sm text-gray-400">No entries found.</div>
            ) : (
              entries.map((entry) => {
                const name = entry.submittedBy?.fullName ?? "Unknown";
                return (
                  <div key={entry._id} className="grid grid-cols-[2fr_1fr_1.5fr_1.5fr_1fr] items-center px-6 py-4 hover:bg-gray-50 transition">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                        style={{ backgroundColor: getColor(name) }}
                      >
                        {getInitials(name)}
                      </div>
                      <span className="text-sm font-semibold text-gray-800">{name}</span>
                    </div>
                    <span className="text-sm text-gray-500 font-mono">{entry.unitCode}</span>
                    <span className="text-sm text-gray-500">{entry.ownerPhone}</span>
                    <span className="text-xs text-gray-400">{formatDate(entry.createdAt)}</span>
                    <div className="flex justify-end">
                      <button
                        className="rounded-lg px-4 py-2 text-xs font-bold tracking-widest uppercase transition hover:opacity-90"
                        style={{ color: "#C9A54C", border: "1.5px solid #C9A54C" }}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs tracking-widest text-gray-400 uppercase">
            Showing {entries.length > 0 ? (page - 1) * LIMIT + 1 : 0}–{Math.min(page * LIMIT, total)} of {total} Entries
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-400 hover:bg-gray-50 transition text-xs disabled:opacity-40">‹</button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold transition"
                style={p === page ? { backgroundColor: "#C9A54C", color: "#fff" } : { backgroundColor: "#fff", color: "#6B7280", border: "1px solid #E5E7EB" }}
              >
                {p}
              </button>
            ))}
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-400 hover:bg-gray-50 transition text-xs disabled:opacity-40">›</button>
          </div>
        </div>
      </div>

      <footer className="w-full px-6 py-4 flex items-center justify-between text-xs text-gray-400 tracking-wide border-t" style={{ borderColor: "#E5E2DC" }}>
        <span>© 2024 SIRA Sovereign Editorial. All Rights Reserved.</span>
        <Link href="#" className="hover:text-gray-600 transition">Privacy Policy</Link>
      </footer>
    </div>
  );
}
