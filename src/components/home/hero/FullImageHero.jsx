function FullImageHero() {
  return (
    <section
      className="relative flex min-h-[550px] items-center justify-center bg-cover bg-center px-8 text-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1400)",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-3xl text-white">
        <h1 className="text-4xl font-bold md:text-6xl">
          Taste the Difference.
        </h1>

        <p className="mt-6 text-white/80">
          Discover our delicious food, prepared with fresh
          ingredients and passion.
        </p>

        <button className="mt-8 rounded-xl bg-amber-500 px-6 py-3 font-semibold">
          Explore Menu
        </button>
      </div>
    </section>
  );
}

export default FullImageHero;