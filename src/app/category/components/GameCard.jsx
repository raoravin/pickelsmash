import { Heart } from "lucide-react";
import Image from "next/image";

export default function GameCard({ game }) {
  return (
    <div className="group overflow-hidden transition-all duration-300">
      <div className="relative sm:h-40 md:h-36 overflow-hidden">
        <Image
          src="/images/slider/01JBC7W1RB3D591MS1YMC26HR7.png"
          alt={game.title}
          width={400}
          height={300}
          className="object-cover w-full h-full"
        />
        {/* {game.isPopular && (
          <span className="absolute top-2 right-2 bg-gradient-to-r from-pink-500 to-yellow-400 text-xs px-2 py-1 rounded-full font-bold text-white shadow-md">
            ★ Popular
          </span>
        )} */}
      </div>
      <div className="flex relative justify-between mt-1">
        <h3 className=" sm:text-lg max-w-[80%] font-medium text-white">
          {game.title}
        </h3>
        <button className="text-lg absolute right-0 top-0 text-blue-600/90">
          <Heart />
        </button>
      </div>
    </div>
  );
}
