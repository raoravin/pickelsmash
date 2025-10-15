"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Calendar, DollarSign, Clock, LogOut } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function ProfilePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mobile = searchParams.get("mobile") || "+1 (555) 123-4567";

  const [isUnsubscribing, setIsUnsubscribing] = useState(false);
  const [unsubscribed, setUnsubscribed] = useState(false);

  const subscription = {
    startDate: "Oct 10, 2025",
    endDate: "Oct 17, 2025",
    priceUSD: 1,
    planType: "Weekly",
  };

const handleUnsubscribe = async () => {
  setIsUnsubscribing(true);

  // Simulate API call delay
  await new Promise((r) => setTimeout(r, 1500));

  // ✅ Clear user data from localStorage
  if (typeof window !== "undefined") {
    localStorage.removeItem("userPhone");
  }

  setIsUnsubscribing(false);
  setUnsubscribed(true);

  // Redirect to login after short delay
  setTimeout(() => {
    router.push("/login");
  }, 1000);
};


  return (
    <div className="bg-[#0b0b0d]">
      <Navbar />
      <div className=" sm:mt-10 min-h-screen flex justify-center text-white px-4 sm:px-6 py-12">
        <div className="w-full max-w-5xl h-fit bg-[#13131a] border border-[#2a2a35] shadow-[0_0_30px_rgba(0,0,0,0.4)] rounded-xl flex flex-col md:flex-row overflow-hidden transition-all duration-300">
          {/* Left Section */}
          <div className="md:w-1/2 p-5 sm:p-10 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#1f1f29] bg-[#15151e]">
            <h1 className="text-4xl font-semibold mb-3 tracking-tight">
              Welcome,
            </h1>
            <p className="text-blue-400 text-xl font-medium mb-6">{mobile}</p>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Manage your subscription, view billing cycle details, or
              unsubscribe anytime below. Your access remains active until your
              end date.
            </p>

            <div className="mt-10">
              <button
                onClick={handleUnsubscribe}
                disabled={isUnsubscribing || unsubscribed}
                className={` cursor-pointer relative group px-7 py-3 rounded-lg flex items-center gap-2 font-medium transition-all duration-300 ${
                  unsubscribed
                    ? "bg-green-600 text-white cursor-default"
                    : isUnsubscribing
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-[#22222d] text-red-400 hover:text-white hover:bg-red-500"
                }`}
              >
                <LogOut className="w-5 h-5" />
                {unsubscribed
                  ? "Unsubscribed"
                  : isUnsubscribing
                  ? "Processing..."
                  : "Unsubscribe"}
                {!unsubscribed && !isUnsubscribing && (
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    →
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="md:w-1/2 p-5 sm:p-10 flex flex-col justify-center bg-[#0f0f14]">
            <h2 className="text-2xl font-semibold mb-6 border-b border-[#1f1f29] pb-3">
              Subscription Details
            </h2>

            <div className="space-y-5 text-sm text-gray-300">
              <div className="flex items-center justify-between border-b border-[#1f1f29] pb-3">
                <div className="flex items-center gap-3">
                  <Calendar className="text-blue-400 w-5 h-5" />
                  <span>Start Date</span>
                </div>
                <span className="font-medium text-white">
                  {subscription.startDate}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-[#1f1f29] pb-3">
                <div className="flex items-center gap-3">
                  <Clock className="text-blue-400 w-5 h-5" />
                  <span>End Date</span>
                </div>
                <span className="font-medium text-white">
                  {subscription.endDate}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-[#1f1f29] pb-3">
                <div className="flex items-center gap-3">
                  <DollarSign className="text-blue-400 w-5 h-5" />
                  <span>Price</span>
                </div>
                <span className="font-medium text-white">
                  ${subscription.priceUSD} / {subscription.planType}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="text-blue-400 w-5 h-5" />
                  <span>Plan Type</span>
                </div>
                <span className="font-medium text-white">
                  {subscription.planType}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
