"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { salesApi } from "@/lib/api/sales";

export default function SalesPage() {
  const router = useRouter();
  const [form, setForm] = useState({ unitCode: "", ownerPhone: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);
    try {
      await salesApi.create(form);
      setSuccess(true);
      setForm({ unitCode: "", ownerPhone: "" });
    } catch (err: unknown) {
      const data = (err as { response?: { data?: { errors?: { msg: string }[]; message?: string } } })?.response?.data;
      setError(data?.errors?.[0]?.msg || data?.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-full flex flex-col" style={{ backgroundColor: "#F0EFEF" }}>
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ backgroundColor: "#FEF3E2" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E07B2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Enter Unit Owner Details</h2>
        <p className="text-sm text-gray-400 text-center mb-10 leading-relaxed max-w-xs">
          Please provide the registered unit<br />information to update the Sovereign<br />Editorial tracking.
        </p>

        {error && (
          <div className="w-full max-w-sm mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}
        {success && (
          <div className="w-full max-w-sm mb-4 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
            Entry submitted successfully.
          </div>
        )}

        <form className="w-full max-w-sm space-y-6" onSubmit={handleSubmit}>
          {/* Unit Code */}
          <div>
            <label htmlFor="unitCode" className="block text-xs font-bold tracking-widest text-gray-700 uppercase mb-2">Unit Code</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
                </svg>
              </span>
              <input
                id="unitCode"
                type="text"
                placeholder="Enter unit code (e.g. A-1010)"
                value={form.unitCode}
                onChange={(e) => setForm({ ...form, unitCode: e.target.value })}
                required
                className="w-full rounded-lg border border-gray-200 bg-white pl-9 pr-4 py-3 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition"
              />
            </div>
          </div>

          {/* Owner Phone */}
          <div>
            <label htmlFor="phone" className="block text-xs font-bold tracking-widest text-gray-700 uppercase mb-2">Owner Phone Number</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <input
                id="phone"
                type="tel"
                placeholder="01012345678"
                value={form.ownerPhone}
                onChange={(e) => setForm({ ...form, ownerPhone: e.target.value })}
                required
                className="w-full rounded-lg border border-gray-200 bg-white pl-9 pr-4 py-3 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition"
              />
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-xs text-gray-400 italic">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              Egyptian mobile number (e.g. 01012345678 or +201012345678)
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg py-3.5 text-sm font-semibold text-white tracking-wide transition hover:opacity-90 active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-60"
            style={{ backgroundColor: "#C9A54C" }}
          >
            {loading ? "Submitting..." : <>Confirm Entry <span className="text-base">→</span></>}
          </button>
        </form>

        <div className="mt-10 flex items-center gap-8 text-xs text-gray-400">
          <button onClick={() => router.push("/operations")} className="flex items-center gap-1.5 hover:text-gray-600 transition tracking-widest uppercase">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><polyline points="12 8 8 12 12 16" /><line x1="16" y1="12" x2="8" y2="12" />
            </svg>
            Recent Submissions
          </button>
          <button className="flex items-center gap-1.5 hover:text-gray-600 transition tracking-widest uppercase">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="9" height="9" /><rect x="13" y="2" width="9" height="9" /><rect x="13" y="13" width="9" height="9" /><rect x="2" y="13" width="9" height="9" />
            </svg>
            Need Assistance?
          </button>
        </div>
      </div>

      <footer className="w-full px-6 py-4 flex items-center justify-between text-xs text-gray-400 tracking-wide border-t" style={{ borderColor: "#E5E2DC" }}>
        <span>© 2024 SIRA Sovereign Editorial. All Rights Reserved.</span>
        <div className="flex items-center gap-5">
          <Link href="#" className="hover:text-gray-600 transition">Privacy Policy</Link>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: "#22c55e" }} />
            System Status: Operational
          </span>
          <span className="text-gray-300">v2.4.1</span>
        </div>
      </footer>
    </div>
  );
}
