"use client"

import Link from "next/link"

export default function VillageCyclingPage() {
  const experiences = [
    {
      title: "Local Village Tours",
      description: "Cycle through authentic villages and experience traditional Sri Lankan life.",
      image: "/village-cycling-tour.jpg",
    },
    {
      title: "Farm Visits",
      description: "Stop at local farms to learn about traditional agriculture and tea plantations.",
      image: "/farm-visit-cycling.jpg",
    },
    {
      title: "Cultural Interactions",
      description: "Meet local families and learn about their customs, traditions, and daily life.",
      image: "/cultural-interaction-village.jpg",
    },
    {
      title: "Local Cuisine",
      description: "Enjoy authentic home-cooked meals prepared by local families.",
      image: "/local-cuisine-village.jpg",
    },
  ]

  const highlights = [
    {
      title: "Scenic Routes",
      description: "Pedal through picturesque landscapes with stunning views of rice paddies and mountains.",
      image: "/scenic-cycling-route.jpg",
    },
    {
      title: "Eco-Friendly Adventure",
      description: "Experience sustainable tourism while supporting local communities.",
      image: "/eco-cycling-adventure.jpg",
    },
    {
      title: "Photography Moments",
      description: "Capture authentic moments of village life and natural beauty.",
      image: "/village-photography.jpg",
    },
    {
      title: "Flexible Pace",
      description: "Choose your own pace with routes suitable for all fitness levels.",
      image: "/cycling-flexibility.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img src="/village-cycling-hero.jpg" alt="Village Cycling" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Village Cycling Adventure</h1>
            <p className="text-xl text-gray-200">Experience authentic Sri Lankan culture on two wheels</p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <img
            src="/village-cycling-landscape.jpg"
            alt="Village Cycling Experience"
            className="rounded-lg shadow-2xl"
          />
          <div>
            <h2 className="text-4xl font-bold mb-6" style={{ color: "#D4A574" }}>
              Discover Authentic Sri Lanka
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Escape the tourist trails and explore the real Sri Lanka on our village cycling tours. Pedal through
              scenic countryside, visit local farms, and interact with friendly villagers who will welcome you into
              their homes and share their way of life.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Our cycling tours are designed to be eco-friendly and sustainable, supporting local communities while
              providing you with authentic cultural experiences and unforgettable memories.
            </p>
          </div>
        </div>
      </section>

      {/* Cycling Experiences */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
            What You'll Experience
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

      {/* Highlights */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
          Tour Highlights
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={highlight.image || "/placeholder.svg"}
                alt={highlight.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2" style={{ color: "#D4A574" }}>
                  {highlight.title}
                </h3>
                <p className="text-gray-300">{highlight.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
            Book Your Village Cycling Tour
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
              <p className="text-gray-300">Central Highlands, Sri Lanka</p>
            </div>
          </div>
          <div className="text-center">
            <Link href="/#contact">
              <button
                className="px-8 py-3 rounded-lg font-bold text-black transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: "#D4A574" }}
              >
                Book Your Village Cycling Tour
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
