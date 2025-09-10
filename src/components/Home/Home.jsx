"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ClipboardList, Users, ShieldCheck, X } from "lucide-react";
import { Instagram, Twitter, Github } from "lucide-react";

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);

  // ✅ Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      setIsLoggedIn(true);
      setUserName("John Doe");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setIsLoggedIn(false);
    setUserName("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gray-100 text-gray-900 mt-16 py-20 ">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to <span className="text-yellow-300">Task Manager</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            Stay productive, organized, and in control of your daily tasks.
            Empower your team with collaboration and secure task management.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="bg-yellow-400 text-indigo-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500 transition"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="bg-yellow-400 text-indigo-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500 transition"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-yellow-400 text indigo-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500  transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl font-semibold mb-12">Platform Highlights</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-xl transition">
              <ClipboardList className="mx-auto text-blue-600 w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold text-indigo-600 mb-3">
                Manage Tasks
              </h3>
              <p className="text-gray-600">
                Create, edit, and track your tasks with ease.
              </p>
            </div>
            <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-xl transition">
              <Users className="mx-auto text-green-600 w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold text-indigo-600 mb-3">
                Collaborate
              </h3>
              <p className="text-gray-600">
                Work together with your team and share progress.
              </p>
            </div>
            <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-xl transition">
              <ShieldCheck className="mx-auto text-purple-600 w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold text-indigo-600 mb-3">
                Secure Access
              </h3>
              <p className="text-gray-600">
                Keep your data safe with authentication & JWT security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Task Manager</h3>
            <p className="text-gray-600 text-sm">
              The ultimate solution for managing your tasks and boosting
              productivity.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/documentation">Documentation</Link></li>
              <li><Link href="/support">Support</Link></li>
              <li><Link href="/api">API</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect With Us</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <Instagram className="w-5 h-5 text-pink-600" />
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Twitter className="w-5 h-5 text-sky-500" />
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Twitter
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Github className="w-5 h-5 text-gray-800" />
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      
    </div>
  );
};

export default Home;
