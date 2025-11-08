export default function About() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
            <img src="/leopard-wildlife-nature.jpg" alt="Wildlife" className="w-full h-full object-cover" />
          </div>

          {/* Content */}
          <div>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">About Us</p>
            <h2 className="text-4xl font-bold text-foreground mb-6">Welcome to Wild Tours Sri Lanka</h2>
            <p className="text-foreground/70 text-lg mb-4 leading-relaxed">
              Wild Tours Sri Lanka is one of the leading specialist travel agencies in Sri Lanka. Our professional and
              personalized service makes your wildlife experience an unforgettable one.
            </p>
            <p className="text-foreground/70 text-lg mb-6 leading-relaxed">
              We provide comprehensive wildlife solutions with exclusive, one-of-a-kind travel packages as well as
              tailor-made travel packages designed specifically for your needs.
            </p>
            <button className="px-6 py-3 bg-accent text-black font-semibold rounded-full hover:bg-accent/90 transition-colors">
              Read More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
