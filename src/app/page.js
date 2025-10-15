import CharacterSlider from "@/components/CharacterSlider";
import GameSlider from "@/components/GameSlider";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f0f] to-[#141212] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(255,80,255,0.4)_0%,rgba(80,120,255,0.25)_2%,transparent_68%),radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.45)_45%,rgba(0,0,0,0.85)_75%,rgba(0,0,0,1)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute top-[1000px] inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(255,80,255,0.4)_0%,rgba(80,120,255,0.25)_6%,transparent_58%),radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.45)_45%,rgba(0,0,0,0.85)_75%,rgba(0,0,0,1)_100%)]"
      />
      <Navbar />
      <CharacterSlider />
      <GameSlider explore={false} category="popular" limit={10} />
      <GameSlider category="Adventure" limit={10} />
      <GameSlider category="Puzzle" limit={10} />
    </div>
  );
}
