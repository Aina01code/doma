export default function Home() {
  return (
    <main className="min-h-screen bg-green-50 text-green-950">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-700">
          Landscaping & Garden Care
        </p>

        <h1 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">
          Professional landscaping for your home and garden
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-green-900/80 md:text-xl">
          Garden maintenance, hedge trimming, lawn care, and cleanups in Emmen and nearby areas.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="rounded-full bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            Get a free quote
          </a>
          <a
            href="#services"
            className="rounded-full border border-green-700 px-6 py-3 font-semibold text-green-800 transition hover:bg-green-100"
          >
            See services
          </a>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-3xl font-bold">Services</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Garden maintenance</h3>
            <p className="mt-2 text-green-900/70">Regular care for a clean and healthy garden.</p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Hedge trimming</h3>
            <p className="mt-2 text-green-900/70">Neat and precise trimming for hedges and bushes.</p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Lawn care</h3>
            <p className="mt-2 text-green-900/70">Mowing, cleanup, and seasonal lawn maintenance.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-3xl bg-green-700 p-8 text-white md:p-10">
          <h2 className="text-3xl font-bold">Contact</h2>
          <p className="mt-3 max-w-2xl text-white/90">
            Call, WhatsApp, or send a message to request a quote.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="https://wa.me/31600000000"
              className="rounded-full bg-white px-6 py-3 font-semibold text-green-800"
            >
              WhatsApp
            </a>
            <a
              href="tel:+31600000000"
              className="rounded-full border border-white px-6 py-3 font-semibold text-white"
            >
              Call now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}