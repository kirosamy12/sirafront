"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { salesApi } from "@/lib/api/sales";
import type { SalesEntry } from "@/lib/api/sales";

const LIMIT = 10;


const formatDate = (iso: string) => {
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
    " · " +
    d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
  );
};

export default function MyUnitsPage() {
  const [entries, setEntries] = useState<SalesEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await salesApi.getMy({ unitCode: search, page, limit: LIMIT });
      setEntries(res.data.entries);
      setTotal(res.data.total);
    } catch {
      setEntries([]);
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const totalPages = Math.max(1, Math.ceil(total / LIMIT));
  const completionRate = total > 0 ? Math.min(100, Math.round((total / (total + 5)) * 100)) : 0;

  return (
    <div className="min-h-full flex flex-col" style={{ backgroundColor: "#F0EFEF" }}>
      <div className="flex-1 px-10 py-8">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-gray-900 mb-1">My Units</h1>
        <p className="text-xs tracking-widest text-gray-400 uppercase mb-8">
          Tracking your personal sales entries
        </p>

        {/* Stats cards */}
        <div className="grid grid-cols-[1fr_2.5fr] gap-4 mb-8">
          {/* Total listings */}
          <div className="rounded-xl bg-white border border-gray-200 px-6 py-5">
            <p className="text-xs tracking-widest text-gray-400 uppercase mb-3">Total Listings</p>
            <p className="text-5xl font-bold text-gray-900">{loading ? "—" : total}</p>
          </div>

          {/* Sales performance */}
          <div className="rounded-xl px-8 py-5 flex flex-col justify-between" style={{ backgroundColor: "#8B6914" }}>
            <p className="text-xs tracking-widest text-white/70 uppercase mb-2">Sales Performance</p>
            <p className="text-5xl font-bold text-white mb-1">{completionRate}%</p>
            <p className="text-xs text-white/60 mb-4">Completion Rate</p>
            {/* Progress bar */}
            <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
              <div
                className="h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${completionRate}%`, backgroundColor: "#C9A54C" }}
              />
            </div>
          </div>
        </div>

        {/* Search + actions */}
        <div className="flex items-center justify-between mb-4">
          <div className="relative w-64">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Filter units..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full rounded-lg border border-gray-200 bg-white pl-9 pr-4 py-2.5 text-sm text-gray-600 placeholder-gray-300 outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition"
            />
          </div>
          <div className="flex items-center gap-3">
            {/* Filter icon */}
            <button className="text-gray-400 hover:text-gray-600 transition" aria-label="Filter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
            </button>
            {/* Download icon */}
            <button className="text-gray-400 hover:text-gray-600 transition" aria-label="Export">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-xl overflow-hidden border border-gray-200 bg-white">
          {/* Header */}
          <div className="grid grid-cols-3 px-6 py-3 border-b border-gray-100">
            <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Unit Code</span>
            <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Owner Phone</span>
            <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Timestamp</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-gray-100">
            {loading ? (
              <div className="px-6 py-10 text-center text-sm text-gray-400">Loading...</div>
            ) : entries.length === 0 ? (
              <div className="px-6 py-10 text-center text-sm text-gray-400">No units submitted yet.</div>
            ) : (
              entries.map((entry) => (
                <div key={entry._id} className="grid grid-cols-3 items-center px-6 py-4 hover:bg-gray-50 transition">
                  <span className="text-sm font-bold text-gray-800 font-mono">{entry.unitCode}</span>
                  <span className="text-sm text-gray-500">{entry.ownerPhone}</span>
                  <span className="text-xs text-gray-400">{formatDate(entry.createdAt)}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-gray-400">
            Showing {entries.length > 0 ? (page - 1) * LIMIT + 1 : 0} to {Math.min(page * LIMIT, total)} of {total} units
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

      {/* Footer */}
      <footer className="w-full px-10 py-5 flex items-center justify-between text-xs text-gray-400 tracking-wide border-t" style={{ borderColor: "#E5E2DC" }}>
        <img src="/logo.png" alt="SIRA" className="h-8 w-auto" />
        <div className="flex items-center gap-6">
          <span>© 2024 SIRA SOVEREIGN EDITORIAL. ALL RIGHTS RESERVED.</span>
          <Link href="#" className="hover:text-gray-600 transition uppercase tracking-widest">Privacy Policy</Link>
          <Link href="#" className="hover:text-gray-600 transition uppercase tracking-widest">Terms of Service</Link>
          <Link href="#" className="hover:text-gray-600 transition uppercase tracking-widest">Support</Link>
        </div>
      </footer>
    </div>
  );
}
