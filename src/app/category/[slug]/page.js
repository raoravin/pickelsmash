import GameSection from "@/app/category/components/GameSection";
import React from "react";
import Sidebar from "../components/Sidebar";
import { getGamesByCategory } from "@/data/games";
import Navbar from "@/components/Navbar";

const Page = async ({ params }) => {
  const { slug } = await params;
  const data = getGamesByCategory(slug);

  return (
    <main className="min-h-screen relative overflow-hidden bg-[#0a0a0f]">
      <Navbar />
      {/* 🌌 Base Dark Gradient */}
      {/* Background overlay: full parent width/height, small pink/blue glow top-right, dark fade on all sides */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_85%_15%,rgba(255,80,255,0.38)_0%,rgba(80,120,255,0.24)_0%,transparent_38%),radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.45)_45%,rgba(0,0,0,0.82)_75%,rgba(0,0,0,1)_100%)]"
      />

      {/* 🧱 Content */}
      <div className="relative z-10 md:w-[95%] lg:max-w-6xl mx-auto flex flex-col md:flex-row gap-8 p-4 sm:p-5 md:p-6">
        <Sidebar category={slug} />
        <GameSection
          category={data.category}
          description={data.description}
          games={data.games}
        />
      </div>
    </main>
  );
};

export default Page;
