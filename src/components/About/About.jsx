"use client";
import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gray-100 text-gray-900 py-20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            About <span className="text-yellow-300">Our Platform</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            Empowering teams with tools to manage tasks, collaborate efficiently, 
            and achieve more together.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
          <p className="bg-gray-100 text-gray-900 leading-relaxed">
            We believe productivity should be simple, smart, and collaborative. 
            Our mission is to provide an intuitive platform where users and admins 
            can seamlessly manage tasks, track progress, and stay organized—whether 
            you're a small startup or a growing enterprise.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1551434678-e076c223a692"
          alt="Teamwork"
          className="rounded-2xl shadow-lg"
        />
      </section>

      {/* Values Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl font-semibold mb-12">Our Core Values</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-indigo-600 mb-3">Innovation</h3>
              <p className="text-gray-600">
                Continuously evolving with modern tech to bring you smarter task management solutions.
              </p>
            </div>
            <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-indigo-600 mb-3">Collaboration</h3>
              <p className="text-gray-600">
                We design tools that foster teamwork and communication across all levels of your organization.
              </p>
            </div>
            <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-indigo-600 mb-3">Integrity</h3>
              <p className="text-gray-600">
                Trust, transparency, and reliability form the backbone of everything we build.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-gray-200 text-gray-900 py-16 mt-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Want to learn more?
        </h2>
        <p className="mb-6 opacity-90 max-w-xl mx-auto">
          Explore our platform and see how we can help you achieve your goals.
        </p>
        <a
          href="/contact"
          className="bg-yellow-400 text-indigo-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500 transition"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
}
