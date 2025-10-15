'use client';
import { useEffect } from 'react';
import {
  Gamepad2,
  Rocket,
  Puzzle,
  Brain,
  Joystick,
  Crosshair,
  Shirt,
  Car,
  Utensils,
  Smile,
  Sword,
  X,
} from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const categories = [
    { name: 'Adventure', icon: Rocket },
    { name: 'Puzzle', icon: Puzzle },
    { name: 'Memory', icon: Brain },
    { name: 'Arcade', icon: Joystick },
    { name: 'Shooter', icon: Crosshair },
    { name: 'Fashion', icon: Shirt },
    { name: 'Racing', icon: Car },
    { name: 'Cooking', icon: Utensils },
    { name: 'Kids & Family', icon: Smile },
    { name: 'Action', icon: Sword },
  ];

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/70 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 sm:w-72 bg-[#0b0b13] border-r border-indigo-500/30 z-50  transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-5 border-b border-indigo-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gamepad2 className="text-fuchsia-400 max-sm:text-xs" size={22} />
            <h2 className=" text-sm sm:text-lg font-bold tracking-wide text-indigo-400 uppercase">
              Game Categories
            </h2>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-[#1c1c2a] transition-all duration-200"
          >
            <X size={18} />
          </button>
        </div>

        {/* Category List */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 scrollbar-thin scrollbar-thumb-[#2a2a40] scrollbar-track-transparent">
          {categories.map(({ name, icon: Icon }, index) => (
            <button
              key={index}
              className="group w-full flex items-center gap-3 px-5 py-3 mb-2 text-gray-300 rounded-md relative overflow-hidden transition-all duration-300 hover:pl-6"
            >
              {/* Glow Bar */}
              <span className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-indigo-500 via-fuchsia-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>

              {/* Icon */}
              <Icon
                size={20}
                className="text-indigo-400 group-hover:text-fuchsia-400 transition-colors duration-300 drop-shadow-[0_0_6px_#6366f1]"
              />

              {/* Label */}
              <span className="font-semibold tracking-wide text-sm group-hover:text-white transition-colors duration-300">
                {name}
              </span>

              {/* Hover Background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-indigo-600/20 via-fuchsia-600/20 to-cyan-600/20 transition-all duration-500 rounded-md"></div>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-indigo-500/20 text-gray-500 text-xs text-center tracking-wide">
          © 2025 GameVerse. All rights reserved.
        </div>
      </div>
    </>
  );
}
