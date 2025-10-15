"use client";
import Image from "next/image";
import { Star, Heart, Play } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function GameDetailPage() {
  const game = {
    title: "Barbie Make Up",
    cover: "/images/slider/01JBC7W1RB3D591MS1YMC26HR7.png",
    rating: 4.8,
    reviews: "1.23M",
    plays: 14713,
    featured: true,
    description:
      "Unleash your inner stylist with Barbie Make Up — a vibrant, creative world of beauty and imagination. Experiment with endless makeup combinations inspired by Barbie herself, from glossy pink lips to dreamy pastel eyeshadows. Whether you prefer natural charm or bold runway glam, express your style freely and craft your perfect look!",
    similar: [
      {
        title: "Tom and Jerry Dress Up",
        image: "/images/slider/01JBC7W1RB3D591MS1YMC26HR7.png",
      },
      {
        title: "Delancey Dress Up",
        image: "/images/slider/01JBC7W1RB3D591MS1YMC26HR7.png",
      },
      {
        title: "Fashion Game",
        image: "/images/slider/01JBC7W1RB3D591MS1YMC26HR7.png",
      },
      {
        title: "Dora's Wardrobe",
        image: "/images/slider/01JBC7W1RB3D591MS1YMC26HR7.png",
      },
      {
        title: "Chelsea Dress Up",
        image: "/images/slider/01JBC7W1RB3D591MS1YMC26HR7.png",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-gray-200">
      <Navbar />
      {/* <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(255,80,255,0.4)_0%,rgba(80,120,255,0.25)_6%,transparent_58%),radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.45)_45%,rgba(0,0,0,0.85)_75%,rgba(0,0,0,1)_100%)]"
      /> */}

      <main className="max-w-6xl mx-auto px-5 sm:px-10 py-10 sm:py-16">
        <div className="flex flex-col md:flex-row items-start gap-10">
          {/* Game Info */}
          <div className="flex flex-col justify-between w-full md:w-[55%]">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold lg:font-black bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500 text-transparent bg-clip-text tracking-tight sm:mb-4">
                {game.title}
              </h1>

              <div className=" hidden sm:flex flex-wrap items-center gap-6 text-gray-400 text-sm mb-6">
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-400" size={16} />
                  <span className="text-white">{game.rating}</span>
                  <span className="text-gray-500">
                    ({game.reviews} reviews)
                  </span>
                </div>
                <div>{game.plays.toLocaleString()} plays</div>
                {game.featured && (
                  <div className="flex items-center gap-2 text-[#a78bfa]">
                    <Heart size={14} /> Featured
                  </div>
                )}
                <p className="text-gray-400 leading-relaxed text-[15px]">
                  {game.description}
                </p>
                <button className="flex items-center justify-center gap-2 bg-[#a78bfa] text-white px-8 py-3 rounded-md hover:bg-[#9b7ff2] transition w-fit">
                  <Play size={18} /> Play Now
                </button>
              </div>
            </div>
          </div>
          {/* Thumbnail */}
          <div className="flex-shrink-0 w-full md:w-[45%] overflow-hidden rounded-xl">
            <Image
              src={game.cover}
              alt={game.title}
              width={800}
              height={500}
              className="w-full h-auto object-cover rounded-xl"
            />
          </div>

          <div className="  hidden max-sm:block items-center gap-6 text-gray-400 text-sm mb-6">
            <button className=" cursor-pointer flex items-center justify-center gap-2 bg-[#a78bfa] text-white px-8 py-3 rounded-md hover:bg-[#9b7ff2] transition w-full">
              <Play size={18} /> Play Now
            </button>

            <div className=" flex items-center gap-3 flex-wrap mt-8">
                <div className="flex gap-2 ">
              <Star className="text-yellow-400" size={16} />
              <span className="text-white">{game.rating}</span>
              <span className="text-gray-500">({game.reviews} reviews)</span>
            </div>
            <div>{game.plays.toLocaleString()} plays</div>
            {game.featured && (
              <div className="flex items-center gap-2 text-[#a78bfa]">
                <Heart size={14} /> Featured
              </div>
            )}
            </div>
            <p className="text-gray-400 leading-relaxed text-base mt-5">
              {game.description}
            </p>
            
          </div>
        </div>

        {/* Similar Games */}
        <section className="mt-16">
          <h2 className="text-4xl font-semibold bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500 text-transparent bg-clip-text tracking-tight mb-4">
            More like this
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            {game.similar.map((item, i) => (
              <div key={i} className="cursor-pointer group">
                <div className="relative overflow-hidden rounded-lg">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={300}
                    height={180}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <p className="mt-3 text-gray-300 text-sm group-hover:text-[#a78bfa] transition">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
