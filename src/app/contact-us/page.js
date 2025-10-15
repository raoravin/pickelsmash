"use client";

import { useState } from "react";
import { Send, MapPin, Phone, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";

const SITE_CONFIG = {
  company: process.env.NEXT_PUBLIC_COMPANY_NAME || "Your Company",
  address:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ||
    "123 Business Center, Your City, Country",
  location: process.env.NEXT_PUBLIC_COMPANY_LOCATION || "Your Country",
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || "+0000000000",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "info@example.com",
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! (In production, connect to backend API)");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0b0f] via-[#111015] to-[#1a1520]">
      <Navbar />
      <div className="max-w-4xl w-full bg-[#16151b]/80 backdrop-blur-md border border-[#2b2a33] rounded-xl shadow-lg p-6 sm:p-8 md:p-10 space-y-10">
        
        {/* TOP — Contact Info */}
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-500 mb-4">
            {SITE_CONFIG.company}
          </h3>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
            <div className="flex items-start gap-3">
              <MapPin className="text-fuchsia-400 mt-1 flex-shrink-0" />
              <p className="text-gray-300 text-start text-sm leading-relaxed">
                {SITE_CONFIG.address}
                <br />
                {SITE_CONFIG.location}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Phone className="text-fuchsia-400" size={16} />
                <p className="text-gray-300 text-sm">{SITE_CONFIG.phone}</p>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="text-fuchsia-400" size={16} />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-gray-300 text-sm hover:text-fuchsia-400 transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-[#2e2b38] opacity-50" />

        {/* BOTTOM — Contact Form */}
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-500 mb-6">
            Send us a message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block mb-1 text-sm text-gray-400">Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full p-2.5 rounded-md bg-[#1e1c26] border border-[#3b3550] text-gray-200 text-sm focus:ring-2 focus:ring-fuchsia-500 outline-none transition-all placeholder-gray-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 text-sm text-gray-400">Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full p-2.5 rounded-md bg-[#1e1c26] border border-[#3b3550] text-gray-200 text-sm focus:ring-2 focus:ring-fuchsia-500 outline-none transition-all placeholder-gray-500"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block mb-1 text-sm text-gray-400">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What's this about?"
                className="w-full p-2.5 rounded-md bg-[#1e1c26] border border-[#3b3550] text-gray-200 text-sm focus:ring-2 focus:ring-fuchsia-500 outline-none transition-all placeholder-gray-500"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block mb-1 text-sm text-gray-400">Message</label>
              <textarea
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full p-2.5 rounded-md bg-[#1e1c26] border border-[#3b3550] text-gray-200 text-sm focus:ring-2 focus:ring-fuchsia-500 outline-none transition-all placeholder-gray-500 resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-fuchsia-500 to-purple-500 hover:from-purple-500 hover:to-fuchsia-500 text-white px-5 py-2 rounded-md text-sm font-semibold shadow-md hover:shadow-fuchsia-500/30 transition-all"
            >
              <Send
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
