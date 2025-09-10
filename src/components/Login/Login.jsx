"use client";
import React, { useState, useEffect } from "react"; // ✅ added useEffect
import { useRouter, usePathname } from "next/navigation"; // ✅ added usePathname
import Link from "next/link";
import axios from "axios";
import { toast } from "react-toastify";

// simple inline icons
const EyeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <path strokeWidth="2" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" strokeWidth="2" />
  </svg>
);

const EyeOffIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <path
      strokeWidth="2"
      d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a18.06 18.06 0 0 1 5.06-5.94M9.88 9.88A3 3 0 0 0 12 15a3 3 0 0 0 2.12-.88M1 1l22 22"
    />
  </svg>
);

function LoginForm() {
  const router = useRouter();
  const pathname = usePathname(); // ✅ track current page
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [role, setRole] = useState(""); // empty by default
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // ✅ Auto-redirect only if user is on /login
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (pathname === "/login" && token && role) {
      if (role === "admin") router.push("/admindashboard");
      else router.push("/userdashboard");
    }
  }, [pathname, router]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!role) {
      setMsg("Please select a role before logging in.");
      return;
    }
    setLoading(true);
    setMsg("");

    try {
      const res = await axios.post(
        `${API_URL}/api/auth/login`,
        { ...form, role },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.status === 200) {
        toast.success("Log in successful");
      }

      const data = res.data;

      // save token + user info
      localStorage.setItem("token", data.token);
      if (data?.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }
      localStorage.setItem("role", data.user.role);

      // ✅ redirect based on backend role
      if (data.user.role === "admin") router.push("/admindashboard");
      else router.push("/userdashboard");
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      setMsg(err.response?.data?.message || "Something went wrong. Try again.");
      toast.error(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 md:p-10 max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Login</h1>
      <p className="text-gray-500 mb-6">Enter your credentials to continue.</p>

      <form onSubmit={onSubmit} className="space-y-4">
        {/* Role Dropdown */}
        <div>
          <label className="block mb-2 text-sm text-gray-500">Login as</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="" disabled>
              Select
            </option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 text-sm text-gray-500">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            required
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none placeholder:text-gray-400"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block mb-2 text-sm text-gray-500">Password</label>
          <div className="relative">
            <input
              type={showPw ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={onChange}
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none placeholder:text-gray-400"
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPw ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 transition shadow-lg"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>

      {/* Error Message */}
      {msg && (
        <p className="mt-4 text-center text-sm text-rose-600 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
          {msg}
        </p>
      )}

      <p className="mt-6 text-center text-sm text-gray-600">
        Don’t have an account?{" "}
        <Link href="/register" className="text-indigo-600 hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
}

export default LoginForm;
