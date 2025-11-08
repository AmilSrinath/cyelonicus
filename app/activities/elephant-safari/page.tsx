"use client"

import Link from "next/link"

export default function ElephantSafariPage() {
  const experiences = [
    {
      title: "Herd Observation",
      description: "Watch elephant herds in their natural behavior, from feeding to bathing.",
      image: "/elephant-herd-safari.jpg",
    },
    {
      title: "Close Encounters",
      description: "Get up close with these magnificent creatures in their natural habitat.",
      image: "/elephant-close-encounter.jpg",
    },
    {
      title: "Sunset Safari",
      description: "Experience the magic of golden hour with elephants against stunning backdrops.",
      image: "/elephant-sunset-safari.jpg",
    },
    {
      title: "Photography Paradise",
      description: "Capture incredible moments of elephants in their natural environment.",
      image: "/elephant-photography.jpg",
    },
  ]

  const facts = [
    {
      title: "Asian Elephants",
      description: "Sri Lanka is home to the largest population of Asian elephants in the world.",
      image: "/asian-elephant-facts.jpg",
    },
    {
      title: "Intelligent Creatures",
      description: "Elephants display remarkable intelligence, memory, and social bonds.",
      image: "/elephant-intelligence.jpg",
    },
    {
      title: "Conservation Efforts",
      description: "Learn about ongoing conservation programs protecting these endangered species.",
      image: "/elephant-conservation.jpg",
    },
    {
      title: "Cultural Significance",
      description: "Discover the deep cultural and spiritual importance of elephants in Sri Lanka.",
      image: "/elephant-culture.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img src="/elephant-safari-hero.jpg" alt="Elephant Safari" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Elephant Safari Adventure</h1>
            <p className="text-xl text-gray-200">Encounter the majestic giants of Sri Lanka</p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl font-bold mb-6" style={{ color: "#D4A574" }}>
              Meet the Giants
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Sri Lanka is home to the largest population of Asian elephants in the world. Our elephant safaris offer
              unforgettable encounters with these magnificent creatures in their natural habitat, providing insights
              into their behavior, social structures, and ecological importance.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Experienced guides will help you understand elephant behavior and ensure a safe, respectful experience
              that prioritizes the well-being of these endangered animals.
            </p>
          </div>
          <img
            src="/elephant-safari-landscape.jpg"
            alt="Elephant Safari Experience"
            className="rounded-lg shadow-2xl"
          />
        </div>
      </section>

      {/* Safari Experiences */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
            Safari Experiences
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative rounded-lg overflow-hidden group cursor-pointer h-64">
                <img
                  src={exp.image || "/placeholder.svg"}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: "#D4A574" }}>
                    {exp.title}
                  </h3>
                  <p className="text-gray-200">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elephant Facts */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
          About Asian Elephants
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {facts.map((fact, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <img src={fact.image || "/placeholder.svg"} alt={fact.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2" style={{ color: "#D4A574" }}>
                  {fact.title}
                </h3>
                <p className="text-gray-300">{fact.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
            Book Your Elephant Safari
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gray-800 p-8 rounded-lg text-center">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <p className="text-gray-300">+94 123 456 789</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg text-center">
              <div className="text-4xl mb-4">✉️</div>
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-300">info@wildtours.lk</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg text-center">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-gray-300">Udawalawe, Sri Lanka</p>
            </div>
          </div>
          <div className="text-center">
            <Link href="/#contact">
              <button
                className="px-8 py-3 rounded-lg font-bold text-black transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: "#D4A574" }}
              >
                Book Your Elephant Safari
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
