"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authApi } from "@/lib/api/auth";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authApi.login(form);
      const { token, user } = res.data.data;
      localStorage.setItem("sira_token", token);
      localStorage.setItem("sira_user", JSON.stringify(user));
      // also set cookies for middleware route protection
      document.cookie = `sira_token=${token}; path=/; max-age=604800`;
      document.cookie = `sira_user=${encodeURIComponent(JSON.stringify(user))}; path=/; max-age=604800`;
      // redirect based on role
      if (user.role === "operations" || user.role === "admin") {
        router.push("/operations");
      } else {
        router.push("/sales");
      }
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(msg || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F0EFEF" }}>
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Logo */}
        <div className="mb-6 self-start ml-[calc(50%-22rem)] max-w-lg w-full">
          <img src="/logo.png" alt="SIRA" className="h-14 w-auto" />
        </div>

        {/* Gold line */}
        <div className="w-full max-w-lg mb-0 h-px" style={{ backgroundColor: "#C9A54C" }} />

        {/* Card */}
        <div className="w-full max-w-lg rounded-b-2xl bg-white px-10 py-10" style={{ boxShadow: "0 4px 32px 0 rgba(0,0,0,0.08)" }}>
          <h2 className="text-3xl font-bold text-gray-900 mb-1">Welcome back</h2>
          <p className="text-sm text-gray-400 mb-8 leading-relaxed">
            Enter your credentials to access the sovereign<br />dashboard.
          </p>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-xs font-semibold tracking-widest text-gray-500 mb-1.5 uppercase">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  placeholder="name@luxury-estate.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition pr-10"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="block text-xs font-semibold tracking-widest text-gray-500 uppercase">
                  Password
                </label>
                <Link href="#" className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#8B6914" }}>
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition pr-10"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-400 transition" aria-label="Toggle password">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-lg py-3.5 text-sm font-semibold text-white tracking-wide transition hover:opacity-90 active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ backgroundColor: "#C9A54C" }}
            >
              {loading ? "Signing in..." : <>Sign In <span className="text-base">→</span></>}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-400">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="font-bold text-gray-800 hover:underline">Sign Up</Link>
            </p>
          </div>
        </div>

        <p className="mt-6 text-xs tracking-widest text-gray-400 uppercase">The Editorial Standard</p>
      </div>

      <footer className="w-full px-8 py-5 flex items-center justify-between text-xs text-gray-400 tracking-wide">
        <span>© 2024 SIRA SOVEREIGN EDITORIAL. ALL RIGHTS RESERVED.</span>
        <div className="flex items-center gap-6">
          <Link href="#" className="hover:text-gray-600 transition">PRIVACY POLICY</Link>
          <span>SYSTEM STATUS: <span className="text-green-500 font-medium">OPERATIONAL</span></span>
          <Link href="#" className="hover:text-gray-600 transition">SUPPORT</Link>
        </div>
      </footer>
    </div>
  );
}
