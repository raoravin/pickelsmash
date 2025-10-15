"use client";

import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [mobile, setMobile] = useState("+9715");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter(); // ✅ Next.js router

  const handleChange = (e) => {
    let value = e.target.value;

    // Allow only '+' and digits
    value = value.replace(/[^\d+]/g, "");

    // If starts with +971, limit 9 digits after it
    if (value.startsWith("+971")) {
      const numbersOnly = value.replace(/\D/g, ""); // remove +
      const after971 = numbersOnly.slice(3); // everything after 971
      const limited = after971.slice(0, 9);
      value = "+971" + limited;
    } else if (value.startsWith("971")) {
      // If user removes '+', reinsert automatically
      const numbersOnly = value.replace(/\D/g, "");
      const after971 = numbersOnly.slice(3, 12);
      value = "+971" + after971;
    } else if (value.startsWith("5")) {
      // If user starts directly with 5 (e.g. 501234567)
      const digits = value.replace(/\D/g, "").slice(0, 9);
      value = "+971" + digits;
    } else {
      // Limit generic input
      value = value.slice(0, 14);
    }

    setMobile(value);
  };

  const handleBlur = () => {
    // Auto-restore prefix if user clears input
    if (!mobile.startsWith("+971")) {
      setMobile("+971");
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess(false);

  const trimmed = mobile.trim();
  const isValid = /^\+9715[0-9]{8,9}$/.test(trimmed);

  if (!isValid) {
    setError(
      "Please enter a valid UAE mobile number (e.g. +9715XXXXXXXX or +9715XXXXXXXXX)."
    );
    return;
  }

  try {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // simulate API

    // ✅ Save mobile number in localStorage
    localStorage.setItem("userPhone", trimmed);

    setSuccess(true);
    router.push("/profile"); // redirect to profile
    setMobile("+971");
  } catch (err) {
    setError("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      <Navbar />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(255,80,255,0.4)_0%,rgba(80,120,255,0.25)_6%,transparent_58%),radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.45)_45%,rgba(0,0,0,0.85)_75%,rgba(0,0,0,1)_100%)]"
      />

      <div className="relative flex mt-20 justify-center min-h-screen">
        {/* 🌌 Background gradient */}

        {/* 🧾 Form container */}
        <div className="relative h-fit z-10 w-full max-w-md p-8 rounded-2xl bg-[#11111a]/70 backdrop-blur-md border border-[#2a2a35] shadow-2xl">
          <h1 className="text-3xl font-semibold text-center mb-6">Login</h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="mobile"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                Mobile Number
              </label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                value={mobile}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="+9715XXXXXXXX"
                className="w-full px-4 py-3 rounded-lg bg-[#1b1b25] text-white border border-gray-600 focus:border-blue-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              {/* Example text */}
              <p className="mt-2 text-xs text-gray-400">
                Example:{" "}
                <span className="text-gray-300 font-medium">
                  +9715012345678
                </span>
              </p>

              {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
              {/* {success && (
              <p className="mt-2 text-sm text-green-400">
                OTP sent successfully!
              </p>
            )} */}
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 text-lg font-medium rounded-lg transition-all duration-200 ${
                loading
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-gradient-to-r from-pink-500 to-blue-500 hover:from-pink-600 hover:to-blue-600"
              }`}
            >
              {loading ? "Processing..." : "Send OTP"}
            </button>
          </form>

          <p className="text-xs text-gray-400 text-center mt-6">
            By continuing, you agree to our Terms & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
