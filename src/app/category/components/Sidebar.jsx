"use client";
import {
  Gamepad2,
  Puzzle,
  MemoryStick,
  Sword,
  Car,
  ChefHat,
  Users,
  Flame,
  Shirt,
  Crosshair,
  Mountain,
} from "lucide-react";
import { useState } from "react";

const categories = [
  { name: "Adventure", icon: Mountain },
  { name: "Puzzle", icon: Puzzle },
  { name: "Memory", icon: MemoryStick },
  { name: "Arcade", icon: Gamepad2 },
  { name: "Shooter", icon: Crosshair },
  { name: "Fashion", icon: Shirt },
  { name: "Racing", icon: Car },
  { name: "Cooking", icon: ChefHat },
  { name: "Kids & Family", icon: Users },
  { name: "Action", icon: Flame },
];

export default function Sidebar({ category }) {
  const [active, setActive] = useState("Arcade");

  return (
    <aside className="hidden border border-gray-900 bg-gray-950 p-4 rounded-lg h-fit lg:flex flex-col gap-3 w-[270px]">
      <div className="flex flex-col gap-2">
        {categories.map((cat, index) => {
          const Icon = cat.icon;
          const isActive = category.toLowerCase() === cat.name.toLowerCase();

          return (
            <button
              key={index}
              onClick={() => setActive(cat.name)}
              className={` cursor-pointer group w-full flex items-center gap-3 px-4 py-2.5 mb-1 text-gray-300 rounded-md relative overflow-hidden transition-all duration-300 ${
                isActive ? "pl-4" : "hover:pl-4"
              }`}
            >
              {/* Glow Bar */}
              <span
                className={`absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-indigo-500 via-fuchsia-500 to-cyan-500 transition-all duration-300 ${
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              ></span>

              {/* Icon */}
              <Icon
                size={20}
                className={`transition-colors duration-300 drop-shadow-[0_0_6px_#6366f1] ${
                  isActive
                    ? "text-fuchsia-400"
                    : "text-indigo-400 group-hover:text-fuchsia-400"
                }`}
              />

              {/* Label */}
              <span
                className={`font-semibold tracking-wide text-sm transition-colors duration-300 ${
                  isActive ? "text-white" : "group-hover:text-white"
                }`}
              >
                {cat.name}
              </span>

              {/* Background Gradient */}
              <div
                className={`absolute inset-0 rounded-md transition-all duration-500 ${
                  isActive
                    ? "opacity-100 bg-gradient-to-r from-indigo-600/20 via-fuchsia-600/20 to-cyan-600/20"
                    : "opacity-0 group-hover:opacity-100 bg-gradient-to-r from-indigo-600/20 via-fuchsia-600/20 to-cyan-600/20"
                }`}
              ></div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
