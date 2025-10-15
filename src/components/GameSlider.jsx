"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Play,
  Star,
  TrendingUp,
  Clock,
} from "lucide-react";
import { getGamesByCategory } from "@/data/games";

export default function GameSlider({ category, limit, explore=true }) {
  const sliderRef = useRef(null);
  const [likedItems, setLikedItems] = useState({});
  const [hoveredCard, setHoveredCard] = useState(null);
  const data = getGamesByCategory(category, limit);
  const games = data.games || [];

  const scroll = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const scrollAmount = slider.clientWidth * 0.7;
    slider.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const toggleLike = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    setLikedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="relative w-full py-14 sm:py-16">
      {/* Animated Background Grid */}
      {/* <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      ></div> */}
      {/* Header Section */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center justify-between">
          <div className="flex items-end gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="text-white" size={18} />
                <span className="text-neutral-400 text-xs font-semibold uppercase tracking-[0.2em]">
                  Trending Now
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500 text-transparent bg-clip-text tracking-tight">
                {data?.category}
              </h2>
            </div>
          </div>
          {
            explore && <button className="hidden lg:flex items-center gap-2 px-4 py-3 rounded-md bg-gray-600 text-white font-medium hover:opacity-90 transition">
            <span>Explore All</span>
            <ChevronRight
              className="transition-transform group-hover:translate-x-1"
              size={20}
            />
          </button>
          }
          
        </div>
      </div>

      {/* Desktop Slider */}
      <div className="hidden md:block max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Navigation Buttons */}
          {/* Navigation Buttons */}
          <button
            onClick={() => scroll("left")}
            className="absolute bottom-[-35px] right-24 z-30 w-12 h-12 bg-white/90 backdrop-blur-xl rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft className="text-black" size={28} strokeWidth={2.5} />
          </button>

          <button
            onClick={() => scroll("right")}
            className="absolute bottom-[-35px] right-6 z-30 w-12 h-12 bg-white/90 backdrop-blur-xl rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
          >
            <ChevronRight className="text-black" size={28} strokeWidth={2.5} />
          </button>

          {/* Slider Track */}
          <div
            ref={sliderRef}
            className="flex gap-8 overflow-x-hidden scroll-smooth pb-8"
          >
            {[...games].map((char, i) => (
              <a
                key={i}
                href={char.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex-shrink-0 w-[320px] lg:w-[380px] overflow-hidden"
              >
                {/* Image */}
                <div className="relative w-full h-[200px]">
                  <Image
                    src="/images/slider/01JBC7W1RB3D591MS1YMC26HR7.png"
                    alt={char.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Subtle gradient overlay */}
                  {/* <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div> */}

                  {/* Top Controls */}
                  <div className="absolute top-2 left-3 right-2 flex items-center justify-end">
                    {/* Like button */}
                    <button
                      onClick={(e) => toggleLike(e, i)}
                      className="w-9 h-9 bg-black/50 rounded-full flex items-center justify-center hover:bg-black/90 transition-all"
                    >
                      <Heart
                        className={` text-white transition-all duration-300`}
                        size={18}
                      />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="py-2">
                  <h3 className="text-lg font-semibold text-white line-clamp-2">
                    {char.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Grid */}
      <div className="md:hidden px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4">
          {games.map((char, i) => (
            <a
              key={i}
              href={char.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              {/* Image */}
              <div className="group overflow-hidden transition-all duration-300">
                <div className="relative sm:h-40 md:h-36 overflow-hidden">
                  <Image
                    src="/images/slider/01JBC7W1RB3D591MS1YMC26HR7.png"
                    alt={char.title}
                    width={400}
                    height={300}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex relative justify-between mt-1">
                  <h3 className=" sm:text-lg max-w-[80%] font-medium text-white">
                    {char.title}
                  </h3>
                  <button className="text-lg absolute right-0 top-0 text-blue-600/90">
                    <Heart />
                  </button>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className=" flex justify-center">
          <button className="w-full max-w-[200px] mx-auto mt-8 px-6 py-4 bg-white text-black rounded-md font-semibold text-sm transition-all duration-300 hover:bg-neutral-100 active:scale-95 shadow-md">
            Explore All Games
          </button>
        </div>
      </div>
    </div>
  );
}
