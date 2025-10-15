"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const characters = [
  { name: "BABYSITTING", image: "/images/slider/top/BABYSITTING.png", link: "https://picklesmash.net/character/BABYSITTING" },
  { name: "ROADRUNNER", image: "/images/slider/top/ROADRUNNER.png", link: "https://picklesmash.net/character/ROADRUNNER" },
  { name: "BUGSBUNNY", image: "/images/slider/top/BUGSBUNNY.png", link: "https://picklesmash.net/character/BUGSBUNNY" },
  { name: "TOMNJERRY", image: "/images/slider/top/TOMNJERRY.png", link: "https://picklesmash.net/character/TOMNJERRY" },
  { name: "TASMANIANDEVIL", image: "/images/slider/top/TASMANIANDEVIL.png", link: "https://picklesmash.net/character/TASMANIANDEVIL" },
  { name: "BEN10", image: "/images/slider/top/BEN10.png", link: "https://picklesmash.net/character/BEN10" },
  { name: "BARBIE", image: "/images/slider/top/BARBIE.png", link: "https://picklesmash.net/character/BARBIE" },
  { name: "APPLENONION", image: "/images/slider/top/APPLENONION.png", link: "https://picklesmash.net/character/APPLENONION" },
  { name: "FIONNA", image: "/images/slider/top/FIONNA.png", link: "https://picklesmash.net/character/FIONNA" },
  { name: "PHINEASANDFERB", image: "/images/slider/top/PHINEASANDFERB.png", link: "https://picklesmash.net/character/PHINEASANDFERB" }
];

export default function CharacterSlider() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const scrollAmount = slider.clientWidth * 0.6; // Scroll by ~60% of viewport width
    slider.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Title */}

      {/* Slider Wrapper */}
    <div className="relative w-full py-2 sm:py-6 ">
      {/* ====== Buttons (Above All Layers) ====== */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 bg-[#1a1a2e]/40 hover:bg-[#262640] border border-indigo-500/40 rounded-full p-1 transition-transform duration-300 hover:scale-110 shadow-lg"
      >
        <ChevronLeft size={26} className="text-white" strokeWidth={3} />
      </button>
        {/* Slider Track */}
        <div
          ref={sliderRef}
          className="flex gap-2 sm:gap-6 overflow-hidden px-2 sm:px-10 -ml-20 scroll-smooth no-scrollbar"
          
        >
          {[...characters, ...characters].map((char, i) => (
            <a
              key={i}
              href={char.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-shrink-0 w-[120px] md:w-[140px] rounded-xl border border-indigo-500/30 bg-[#fafafd] hover:border-fuchsia-500/50 transition-all duration-300 shadow-[0_0_10px_rgba(99,102,241,0.25)]"
            >
              <div className="relative w-full h-[110px] sm:h-[100px] md:h-[120px] overflow-hidden rounded-t-xl">
                <Image
                  src={char.image}
                  alt={char.name}
                  fill
                  className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* <p className="pb-3 text-center text-xs sm:text-sm font-semibold text-gray-300 group-hover:text-white tracking-wide">
                {char.name}
              </p> */}
            </a>
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 md:right-6 bg-[#1a1a2e]/40 hover:bg-[#262640] border border-fuchsia-500/30 rounded-full p-1 transition-all hover:scale-110"
        >
          <ChevronRight size={26} className="text-white" strokeWidth={3}  />
        </button>
      </div>
    </div>
  );
}
