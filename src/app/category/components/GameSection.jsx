import GameCard from "@/app/category/components/GameCard";



export default function GameSection({ category, description, games }) {
  return (
    <section className="flex-1">
      <h2 className="text-4xl font-medium bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500 text-transparent bg-clip-text tracking-tight">
        {category}
      </h2>
      <p className="text-base text-gray-400 mb-6 max-w-xl mt-4">{description}</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 sm:gap-x-4 gap-y-8 sm:gap-y-14">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
}
