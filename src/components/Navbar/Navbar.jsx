"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import axios from "axios";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // Check login status when route changes
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [pathname]);

  // Also listen to storage changes (e.g., login/logout in another tab)
  useEffect(() => {
    const handleStorage = () => {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // ✅ Updated handleLogout to call backend logout API
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        await axios.post(
          `${API_URL}/api/auth/logout`,
          {},
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      }
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      setIsLoggedIn(false);
      router.push("/login");
    }
  };

  // ✅ Only control visibility of Logout button, navigation is always allowed
  const showLogout =
    isLoggedIn && (pathname === "/userdashboard" || pathname === "/admindashboard");

  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          TaskManager
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-lg font-medium items-center">
          <Link href="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link href="/about" className="hover:text-yellow-300 transition">About</Link>
          <Link href="/services" className="hover:text-yellow-300 transition">Services</Link>
          <Link href="/contact" className="hover:text-yellow-300 transition">Contact</Link>

          {/* ✅ Only show Logout button if on dashboard */}
          {showLogout && (
            <button
              onClick={handleLogout}
              className="hover:text-red-400 transition"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-indigo-700 px-6 py-4 space-y-4">
          <Link href="/" className="block hover:text-yellow-300 transition">Home</Link>
          <Link href="/about" className="block hover:text-yellow-300 transition">About</Link>
          <Link href="/services" className="block hover:text-yellow-300 transition">Services</Link>
          <Link href="/contact" className="block hover:text-yellow-300 transition">Contact</Link>

          {/* ✅ Only show Logout button if on dashboard */}
          {showLogout && (
            <button
              onClick={handleLogout}
              className="block w-full text-left hover:text-red-400 transition"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
