"use client";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Search,
  LogIn,
  Gamepad2,
  Home,
  Layers,
  User,
} from "lucide-react";
import Sidebar from "./Sidebar";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [loggedIn, setLoggedIn] = useState(null); // ✅ Start with null (unknown state)

  // ✅ Check if userPhone exists in localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const phone = localStorage.getItem("userPhone");
      setLoggedIn(!!phone);
    }
  }, []);

  return (
    <>
      {/* ======= NAVBAR ======= */}
      <nav className="w-full relative z-50 backdrop-blur-[4px] py-2">
        <div className="flex items-center justify-between px-4 md:px-10 py-3">
          {/* ===== Left Section: Logo + Menu ===== */}
          <div className="flex items-center gap-3 lg:gap-10">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className=" rounded-md lg:hidden  transition-all duration-200 text-indigo-400 hover:text-indigo-300"
            >
              <Menu size={26} />
            </button>

            <div className="flex h-10 items-center gap-3 group cursor-pointer">
              <div className="relative">
                <div className="absolute border"></div>
                <Link href="/">
                  <Image
                    src="/logo.png"
                    alt="GameVerse Logo"
                    width={200}
                    height={200}
                    className=" w-40 sm:w-60 mb-3 sm:mb-5 lg:mb-4"
                  />
                </Link>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-8">
              {[
                { label: "Home", icon: <Home size={18} /> },
                { label: "Categories", icon: <Layers size={18} /> },
              ].map((link, i) => (
                <a
                  key={i}
                  href="#"
                  className="relative flex items-center gap-2 font-semibold text-sm text-gray-300 hover:text-white transition group"
                >
                  <span>{link.icon}</span>
                  {link.label}
                  {/* <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-indigo-400 to-fuchsia-500 group-hover:w-full transition-all"></span> */}
                </a>
              ))}
            </div>
          </div>

          {/* ===== Right: Search + Auth ===== */}
          <div className="flex items-center gap-4">
            {/* Desktop Search */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search games..."
                className="bg-[#11111b] text-sm pl-9 pr-3 py-2 rounded-full focus:ring-2 border-2 border-blue-700 outline-none text-gray-100 w-48 md:w-64"
              />
              <Search
                size={18}
                className="absolute left-3 top-2.5 text-gray-300"
              />
            </div>

            {/* Mobile Search */}
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="block md:hidden text-gray-400 hover:text-indigo-400"
            >
              <Search size={20} />
            </button>

            {/* ✅ Conditional Auth Button - Only render after checking localStorage */}
          <div className="  sm:w-24">
              {loggedIn === null ? (
              // ✅ Show invisible placeholder to prevent layout shift
              <div className=" w-[52px] sm:w-[104px] h-[40px]" />
            ) : loggedIn ? (
              <Link
                href="/profile"
                className="relative flex items-center gap-2 px-4 py-2 rounded-md bg-[#1a1a1f] border border-indigo-500/30 hover:bg-indigo-500/20 text-sm font-semibold text-indigo-400 transition-all duration-300 hover:scale-105"
              >
                <User size={18} />{" "}
                <span className="max-sm:hidden">Profile</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="relative px-4 py-2 rounded-md bg-gradient-to-r from-indigo-500 to-fuchsia-500 hover:from-fuchsia-500 hover:to-indigo-500 text-sm font-semibold shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all duration-300 hover:scale-105"
              >
                <LogIn size={16} className="inline-block mr-1" />
                <span className="max-sm:hidden">Login</span>
                <span className="absolute inset-0 rounded-full border border-indigo-400/30 animate-pulse opacity-60"></span>
              </Link>
            )}
          </div>
          </div>
        </div>

        {/* ===== Mobile Search ===== */}
        {showSearch && (
          <div className="md:hidden px-4 pb-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search games..."
                className="w-full bg-[#11111b] text-sm pl-9 pr-3 py-2 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none text-gray-300 border-2 border-blue-700 focus:border-indigo-400 transition"
              />
              <Search
                size={18}
                className="absolute left-3 top-2.5 text-gray-400"
              />
            </div>
          </div>
        )}
      </nav>

      {/* Sidebar */}
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
}