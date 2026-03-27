"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clsx } from "clsx";

const allNavItems = [
  {
    label: "SALES FORM",
    href: "/sales",
    roles: ["sales", "admin"],
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    label: "MY UNITS",
    href: "/my-units",
    roles: ["sales", "admin"],
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: "OPERATIONS DASHBOARD",
    href: "/operations",
    roles: ["operations", "admin"],
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [role, setRole] = useState<string>("sales");

  useEffect(() => {
    const stored = localStorage.getItem("sira_user");
    if (stored) setRole(JSON.parse(stored).role ?? "sales");
  }, []);

  const navItems = allNavItems.filter((item) => item.roles.includes(role));

  return (
    <aside
      className="w-48 flex flex-col h-full border-r"
      style={{ backgroundColor: "#F5F4F2", borderColor: "#E5E2DC" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-4 border-b" style={{ borderColor: "#E5E2DC" }}>
        <img src="/logo.png" alt="SIRA" className="w-8 h-8 rounded object-cover" />
        <span className="font-bold text-sm text-gray-900 tracking-wide">SIRA</span>
      </div>

      {/* Project label */}
      <div className="px-4 pt-5 pb-2">
        <p className="text-xs font-semibold tracking-widest mb-0.5" style={{ color: "#C9A54C" }}>
          THE SOVEREIGN
        </p>
        <p className="text-xs tracking-widest text-gray-400 uppercase">
          Editorial Tracking
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 mt-2 space-y-0.5">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold tracking-widest uppercase transition",
                active
                  ? "text-gray-900 border-r-2"
                  : "text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              )}
              style={
                active
                  ? { backgroundColor: "rgba(201,165,76,0.08)", borderColor: "#C9A54C" }
                  : {}
              }
            >
              <span className={active ? "text-gray-700" : "text-gray-400"}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* New Entry button */}
      <div className="px-3 pb-4">
        <button
          className="w-full flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-white tracking-wide transition hover:opacity-90"
          style={{ backgroundColor: "#C9A54C" }}
        >
          <span className="text-lg leading-none">+</span>
          NEW ENTRY
        </button>
      </div>

      {/* Bottom links */}
      <div className="px-4 pb-5 space-y-2 border-t pt-4" style={{ borderColor: "#E5E2DC" }}>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
          </svg>
          <span className="tracking-widest uppercase">System Status</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span className="tracking-widest uppercase">Support</span>
        </div>
      </div>
    </aside>
  );
}
