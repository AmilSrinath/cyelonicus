"use client"
import Link from "next/link"

export default function BirdWatchingPage() {
  const birds = [
    {
      name: "Sri Lanka Junglefowl",
      description: "Endemic species with vibrant plumage, the national bird of Sri Lanka.",
      image: "/junglefowl-endemic.jpg",
    },
    {
      name: "Green-billed Coucal",
      description: "Large ground-dwelling bird with distinctive green bill and loud calls.",
      image: "/coucal-bird.jpg",
    },
    {
      name: "Sri Lanka Spurfowl",
      description: "Endemic partridge species found in forests and grasslands.",
      image: "/spurfowl-endemic.jpg",
    },
    {
      name: "Crimson-fronted Barbet",
      description: "Colorful endemic bird with distinctive red markings and loud calls.",
      image: "/barbet-bird.jpg",
    },
    {
      name: "Asian Paradise Flycatcher",
      description: "Elegant migratory bird with long tail feathers and striking colors.",
      image: "/flycatcher-bird.jpg",
    },
    {
      name: "Black Eagle",
      description: "Majestic raptor soaring through the forest canopy.",
      image: "/black-eagle-wildlife.jpg",
    },
  ]

  const highlights = [
    {
      title: "Endemic Species",
      description: "Discover 33 endemic bird species found nowhere else in the world.",
      image: "/endemic-birds-gallery.jpg",
    },
    {
      title: "Expert Guides",
      description: "Learn from experienced ornithologists who know every bird call and behavior.",
      image: "/bird-guide-expert.jpg",
    },
    {
      title: "Prime Locations",
      description: "Visit the best birding hotspots including Sinharaja and Horton Plains.",
      image: "/birding-hotspots.jpg",
    },
    {
      title: "Photography Tours",
      description: "Capture stunning images of rare and colorful bird species.",
      image: "/bird-photography-tour.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img src="/bird-watching-hero.jpg" alt="Bird Watching" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Bird Watching Paradise</h1>
            <p className="text-xl text-gray-200">Discover 200+ bird species in their natural habitat</p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <img src="/bird-watching-forest.jpg" alt="Bird Watching Experience" className="rounded-lg shadow-2xl" />
          <div>
            <h2 className="text-4xl font-bold mb-6" style={{ color: "#D4A574" }}>
              Sri Lanka's Avian Treasure
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Sri Lanka is a paradise for bird watchers with over 200 bird species recorded, including 33 endemic
              species found nowhere else on Earth. From the misty highlands to tropical lowlands, each ecosystem offers
              unique birding opportunities.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Our expert guides will help you spot rare and colorful species while teaching you about their behavior,
              migration patterns, and ecological importance in Sri Lanka's diverse ecosystems.
            </p>
          </div>
        </div>
      </section>

      {/* Bird Gallery */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
            Endemic & Rare Birds
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {birds.map((bird, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <img src={bird.image || "/placeholder.svg"} alt={bird.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2" style={{ color: "#D4A574" }}>
                    {bird.name}
                  </h3>
                  <p className="text-gray-300">{bird.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
          Why Bird Watch with Us
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {highlights.map((highlight, index) => (
            <div key={index} className="relative rounded-lg overflow-hidden group cursor-pointer h-64">
              <img
                src={highlight.image || "/placeholder.svg"}
                alt={highlight.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all duration-300 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold mb-2" style={{ color: "#D4A574" }}>
                  {highlight.title}
                </h3>
                <p className="text-gray-200">{highlight.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
            Book Your Bird Watching Tour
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
              <p className="text-gray-300">Sinharaja, Sri Lanka</p>
            </div>
          </div>
          <div className="text-center">
            <Link href="/#contact">
              <button
                className="px-8 py-3 rounded-lg font-bold text-black transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: "#D4A574" }}
              >
                Book Your Bird Watching Tour
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
