"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

function Register() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", // default user
  });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      // 🔹 Log API URL before making request
      console.log("API URL:", API_URL);

      const res = await axios.post(`${API_URL}/api/auth/register`, form, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (res.status === 201) {
        setMsg("Account created successfully!");
        toast.success(" Account created successfully!");
        setForm({ name: "", email: "", password: "", role: "user" });

        // Redirect after short delay
        setTimeout(() => router.push("/login"), 1500);
      }
    } catch (err) {
      // 🔹 Improved error logging
      console.error("Register error raw:", err);
      console.error("Register error details:", {
        message: err.message,
        response: err.response?.data,
        status: err.response?.status,
      });

      setMsg(
        err.response?.data?.message ||
          "⚠️ Something went wrong, please try again."
      );
      toast.error(
        err.response?.data?.message ||
          "⚠️ Something went wrong, please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-3xl shadow-lg max-w-md w-full space-y-4"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800">Signup</h2>

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
          className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          required
          className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        {/* 🔹 Role Dropdown */}
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
        >
          {loading ? "Creating..." : "Signup"}
        </button>

        {msg && (
          <p className="text-center mt-2 text-sm text-rose-600">{msg}</p>
        )}
      </form>
    </div>
  );
}

export default Register;
