function CenteredHero() {
  return (
    <section className="flex min-h-[500px] flex-col items-center justify-center bg-[#FAF8F4] px-8 py-16 text-center">
      <span className="font-semibold text-amber-600">
        Fresh Food, Made with Love
      </span>

      <h1 className="mt-4 max-w-3xl text-4xl font-bold text-zinc-900 md:text-6xl">
        Taste the Difference.
      </h1>

      <p className="mt-6 max-w-xl text-zinc-600">
        Discover our delicious food, prepared with fresh
        ingredients and passion.
      </p>

      <button className="mt-8 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white">
        Explore Menu
      </button>
    </section>
  );
}

export default CenteredHero;