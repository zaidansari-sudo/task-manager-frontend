"use client";
import React, { useState } from "react";
import axios from "axios";

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.name || !form.email || !form.message) {
    setMsg("Please fill in all fields.");
    return;
  }

  setLoading(true);
  setMsg("");

  try {
    const res = await axios.post("http://localhost:5000/api/contact", form);

    if (res.status === 200) {
      setMsg("Thank you! Your message has been sent.");
      setForm({ name: "", email: "", message: "" });
    } else {
      setMsg(res.data.message || "Failed to send message.");
    }
  } catch (error) {
    console.error("ContactPage Error:", error);

    // Try to extract backend error message if it exists
    const backendMessage = error.response?.data?.message;
    setMsg(
      backendMessage || error.message || " Something went wrong. Try again later."
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="bg-white rounded-3xl shadow-xl grid md:grid-cols-2 gap-8 max-w-5xl w-full p-8">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <h2 className="text-4xl font-bold text-indigo-600">Get in Touch</h2>
          <p className="text-gray-500 text-sm">
            We'd love to hear from you. Fill out the form and we'll get back to you shortly.
          </p>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none h-32"
          />

          <button
            type="submit"
            className={`w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {msg && (
            <p className="text-center mt-2 text-sm font-medium text-rose-600">
              {msg}
            </p>
          )}
        </form>

        {/* Map info */}
        <div className="flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-2xl font-semibold text-gray-800">Our Location</h3>
            <p className="text-gray-600 mt-2">
              Visit our office or reach out anytime — we’re happy to help!
            </p>
          </div>

          <div className="flex-1 space-y-4">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.7979768111236!2d72.87784377394406!3d19.072617982131305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9d250f21f0d%3A0xdb46fbfa10678856!2sNexcore%20Alliance%20LLP!5e0!3m2!1sen!2sin!4v1757011577754!5m2!1sen!2sin"
              className="w-full h-64 rounded-xl border-0 shadow"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Nexcore+Alliance+LLP,+Kurla,+Mumbai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full text-center py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
            >
              Get Directions
            </a>
          </div>

          <div>
            <p className="text-gray-700">
              <strong> Address:</strong> Near Kurla station, Mumbai, Maharashtra, India
            </p>
            <p className="text-gray-700">
              <strong> Phone:</strong> xxxxxxxxxx
            </p>
            <p className="text-gray-700">
              <strong> Email:</strong> nexcorealliance@gmail.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
