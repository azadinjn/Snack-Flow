function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-7xl font-bold text-[#D2562D]">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold">
        Page Not Found
      </h2>

      <p className="mt-3 text-gray-600">
        Sorry, the page you are looking for does not exist.
      </p>

      <a
        href="/"
        className="mt-6 rounded-full bg-[#D2562D] px-6 py-3 text-white transition hover:bg-[#A84524]"
      >
        Back to Home
      </a>
    </section>
  );
}

export default NotFound;