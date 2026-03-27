"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { authApi } from "@/lib/api/auth";
import { useNotifications } from "@/hooks/useNotifications";

const titles: Record<string, string> = {
  "/sales": "Sales Form",
  "/operations": "Dashboard",
  "/my-units": "My Units",
};

export default function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const title = titles[pathname] ?? "Dashboard";

  const [role, setRole] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem("sira_user");
    if (stored) setRole(JSON.parse(stored).role ?? "");
  }, []);

  // only enable SSE for operations/admin
  const isOps = role === "operations" || role === "admin";
  const { notifications, unread, markRead } = useNotifications(isOps);

  // close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    try { await authApi.logout(); } catch { /* ignore */ }
    localStorage.removeItem("sira_token");
    localStorage.removeItem("sira_user");
    document.cookie = "sira_token=; path=/; max-age=0";
    document.cookie = "sira_user=; path=/; max-age=0";
    router.push("/login");
  };

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <header
      className="h-14 flex items-center justify-between px-6 border-b"
      style={{ backgroundColor: "#F5F4F2", borderColor: "#E5E2DC" }}
    >
      <div className="w-24" />

      <p className="text-sm font-semibold" style={{ color: "#C9A54C" }}>{title}</p>

      <div className="flex items-center gap-4">

        {/* Bell — only for operations */}
        {isOps && (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => { setDropdownOpen((o) => !o); markRead(); }}
              className="relative text-gray-400 hover:text-gray-600 transition"
              aria-label="Notifications"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-[10px] font-bold flex items-center justify-center" style={{ backgroundColor: "#C9A54C" }}>
                  {unread > 9 ? "9+" : unread}
                </span>
              )}
            </button>

            {/* Dropdown */}
            {dropdownOpen && (
              <div className="absolute right-0 top-8 w-80 rounded-xl bg-white border border-gray-200 shadow-lg z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-gray-700 uppercase">New Units</span>
                  <span className="text-xs text-gray-400">{notifications.length} total</span>
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-gray-100">
                  {notifications.length === 0 ? (
                    <p className="px-4 py-6 text-center text-xs text-gray-400">No new units yet</p>
                  ) : (
                    notifications.map((n) => (
                      <div key={n.id ?? n.createdAt} className="px-4 py-3 hover:bg-gray-50 transition">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-sm font-bold text-gray-800 font-mono">{n.unitCode}</span>
                          <span className="text-xs text-gray-400">{formatTime(n.createdAt)}</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          {n.submittedBy?.fullName ?? "Unknown"} · {n.ownerPhone}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-red-500 transition tracking-wide"
          aria-label="Logout"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </div>
    </header>
  );
}
