export default function HeroContact() {
  return (
    <section className="relative bg-gradient-to-r from-indigo-50 to-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Свяжитесь с <span className="text-indigo-600">Helyot</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Запросите коммерческое предложение, поддержку или партнёрство. Ответ в течение 24 часов.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#contact-form"
            className="px-6 py-3 rounded-md bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700"
          >
            Request a Quote
          </a>
          <a
            href="https://calendly.com/helyot"
            className="px-6 py-3 rounded-md border border-gray-300 font-medium hover:bg-gray-50"
          >
            Book a Meeting
          </a>
        </div>
      </div>
    </section>
  );
}
