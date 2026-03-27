"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authApi } from "@/lib/api/auth";

export default function SignUpPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authApi.register(form);
      const { token, user } = res.data.data;
      localStorage.setItem("sira_token", token);
      localStorage.setItem("sira_user", JSON.stringify(user));
      document.cookie = `sira_token=${token}; path=/; max-age=604800`;
      document.cookie = `sira_user=${encodeURIComponent(JSON.stringify(user))}; path=/; max-age=604800`;
      if (user.role === "operations" || user.role === "admin") {
        router.push("/operations");
      } else {
        router.push("/sales");
      }
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(msg || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F0EFEF" }}>
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Logo */}
        <div className="mb-8 text-center">
          <img src="/logo.png" alt="SIRA" className="h-16 w-auto mx-auto" />
        </div>

        {/* Card */}
        <div className="w-full max-w-lg rounded-2xl bg-white px-10 py-10" style={{ boxShadow: "0 4px 32px 0 rgba(0,0,0,0.08)" }}>
          <h2 className="text-3xl font-bold text-gray-900 mb-1">Join SIRA</h2>
          <p className="text-sm text-gray-400 mb-8">Create your professional account to start tracking sales.</p>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold tracking-widest text-gray-500 mb-1.5 uppercase">Full Name</label>
              <input
                id="fullName"
                type="text"
                placeholder="Alexander Sterling"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold tracking-widest text-gray-500 mb-1.5 uppercase">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="alexander@sovereign.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold tracking-widest text-gray-500 mb-1.5 uppercase">Password</label>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                minLength={8}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-yellow-600 focus:ring-1 focus:ring-yellow-600 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-lg py-3.5 text-sm font-semibold text-white tracking-wide transition hover:opacity-90 active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ background: "linear-gradient(90deg, #C9A54C 0%, #8B6914 100%)" }}
            >
              {loading ? "Creating..." : <>Create Account <span className="text-base">→</span></>}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
            <p className="text-sm text-gray-400">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold" style={{ color: "#8B6914" }}>Sign In</Link>
            </p>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
        </div>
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
