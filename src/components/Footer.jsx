"use client";

import { Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#131010] text-gray-300 py-10 px-6 md:px-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* LEFT: Social Icons */}
        <div className="flex items-center space-x-5">
          <a
            href="#"
            className="bg-gradient-to-r from-fuchsia-500 to-purple-500 p-3 rounded-xl shadow-md hover:translate-y-[-4px] transition-transform"
          >
            <Facebook className="text-white w-5 h-5" />
          </a>
          <a
            href="#"
            className="bg-gradient-to-r from-fuchsia-500 to-purple-500 p-3 rounded-xl shadow-md hover:translate-y-[-4px] transition-transform"
          >
            <Linkedin className="text-white w-5 h-5" />
          </a>
        </div>

        {/* CENTER: Footer Links */}
        <div className="flex flex-wrap justify-center items-center text-sm md:text-base font-light">
          <a href="#" className="hover:text-white transition px-3 border-r border-gray-700">
            Terms & Conditions
          </a>
          <a href="#" className="hover:text-white transition px-3 border-r border-gray-700">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition px-3 border-r border-gray-700">
            About Us
          </a>
          <a href="#" className="hover:text-white transition px-3">
            Contact Us
          </a>
        </div>

        {/* RIGHT: Action Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="bg-white/10 text-white px-5 py-2 rounded-lg font-medium hover:bg-white/20 transition"
          >
            Back to Top
          </button>
        </div>
      </div>

      {/* Bottom small text */}
      <div className="mt-10 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} GameZone. All Rights Reserved.
      </div>
    </footer>
  );
}
