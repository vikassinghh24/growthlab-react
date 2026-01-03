export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-r from-cyan-400 to-blue-600 text-white text-center px-6"
    >
      <div>
        <h1 className="text-4xl md:text-5xl font-bold">
          Helping Businesses Grow Digitally
        </h1>
        <p className="mt-4 max-w-xl mx-auto">
          Data-driven marketing solutions for modern brands.
        </p>
        <a
          href="#contact"
          className="inline-block mt-6 bg-slate-900 px-6 py-3 rounded"
        >
          Get Started
        </a>
      </div>
    </section>
  );
}
