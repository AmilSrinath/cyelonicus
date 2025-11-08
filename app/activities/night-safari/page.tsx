"use client"

import { useState } from "react"
import { MapPin, Phone, Mail } from "lucide-react"

export default function NightSafariPage() {
  const [selectedAnimal, setSelectedAnimal] = useState<number | null>(null)

  const animals = [
    {
      name: "Fishing Cat",
      scientific: "Prionailurus viverrinus",
      description: "Second largest wild cat of Sri Lanka, endangered and rare to spot.",
      image: "/fishing-cat-night.jpg",
    },
    {
      name: "Jungle Cat",
      scientific: "Felis chaus",
      description: "Elusive feline that hunts in the darkness of the jungle.",
      image: "/jungle-cat-wildlife.jpg",
    },
    {
      name: "Rusty-Spotted Cat",
      scientific: "Prionailurus rubiginosus",
      description: "Rarest and smallest wild cat in the world.",
      image: "/nocturnal-wildlife.jpg",
    },
    {
      name: "Grey Slender Loris",
      scientific: "Loris tardigradus",
      description: "Small, slow-moving primate with large eyes, fascinating to observe.",
      image: "/slender-loris-night.jpg",
    },
    {
      name: "Brown-Fish Owl",
      scientific: "Ketupa zeylonensis",
      description: "Nocturnal owl species commonly heard during night safaris.",
      image: "/owl-night-forest.jpg",
    },
    {
      name: "Golden Jackal",
      scientific: "Canis aureus",
      description: "Opportunistic predator often spotted during night safaris.",
      image: "/nocturnal-wildlife.jpg",
    },
  ]

  const highlights = [
    {
      title: "Private Safari Jeep",
      description: "Intimate wildlife encounters in your own vehicle",
      image: "/night-safari-jeep.jpg",
      icon: "🚙",
    },
    {
      title: "Expert Guides",
      description: "Years of experience tracking nocturnal wildlife",
      image: "/night-safari-hero.jpg",
      icon: "👨‍🦯",
    },
    {
      title: "Starlit Adventure",
      description: "Experience the jungle under a blanket of stars",
      image: "/starry-night-safari.jpg",
      icon: "⭐",
    },
    {
      title: "Rare Species",
      description: "Spot endangered and elusive nocturnal animals",
      image: "/nocturnal-wildlife.jpg",
      icon: "🦁",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img src="/night-safari-hero.jpg" alt="Night Safari Adventure" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white text-balance">Night Safari Adventure</h1>
            <p className="text-lg md:text-2xl text-gray-200">Explore the Wilderness in the Dark</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Section with Image */}
        <div className="mb-20">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-[#D4A574] mb-6">About Night Safari Experience</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Habarana, a tranquil town nestled in Sri Lanka's cultural triangle, is not just a gateway to ancient
                kingdoms but also a vibrant hub for incredible wildlife encounters.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                A night safari offers a unique and exhilarating perspective on Sri Lanka's wild side, immersing you in a
                world of nocturnal activity under a blanket of stars.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Accompanied by experienced local guides, you'll travel in a private safari jeep, using spotlights to
                scan the shadows for glimmers of life.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <img src="/night-safari-jeep.jpg" alt="Night Safari Experience" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Wildlife Gallery Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-[#D4A574] mb-12 text-center">What to Expect to See</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {animals.map((animal, index) => (
              <div
                key={index}
                onClick={() => setSelectedAnimal(selectedAnimal === index ? null : index)}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg mb-4 h-64 md:h-72">
                  <img
                    src={animal.image || "/placeholder.svg"}
                    alt={animal.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div>
                      <h3 className="text-xl font-bold text-[#D4A574]">{animal.name}</h3>
                      <p className="text-sm text-gray-300 italic">{animal.scientific}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-white/5 border border-[#D4A574]/30 rounded-lg group-hover:border-[#D4A574]/60 transition-all">
                  <h3 className="text-lg font-bold text-[#D4A574] mb-2">{animal.name}</h3>
                  <p className="text-sm text-gray-400 italic mb-3">{animal.scientific}</p>
                  <p className="text-gray-300 text-sm leading-relaxed">{animal.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Highlights Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-[#D4A574] mb-12 text-center">Experience Highlights</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {highlights.map((highlight, index) => (
              <div key={index} className="group overflow-hidden rounded-lg shadow-xl">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={highlight.image || "/placeholder.svg"}
                    alt={highlight.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                    <div className="text-5xl mb-4">{highlight.icon}</div>
                    <h3 className="text-2xl font-bold text-[#D4A574] mb-2">{highlight.title}</h3>
                    <p className="text-gray-200">{highlight.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Cards Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="p-8 bg-gradient-to-br from-[#D4A574]/20 to-transparent border border-[#D4A574]/30 rounded-lg hover:border-[#D4A574]/60 transition-all">
            <MapPin className="w-8 h-8 text-[#D4A574] mb-4" />
            <h3 className="text-2xl font-bold text-[#D4A574] mb-3">Location</h3>
            <p className="text-gray-300">Habarana, Sri Lanka</p>
            <p className="text-gray-400 text-sm mt-2">Gateway to the cultural triangle and wildlife hotspots</p>
          </div>

          <div className="p-8 bg-gradient-to-br from-[#D4A574]/20 to-transparent border border-[#D4A574]/30 rounded-lg hover:border-[#D4A574]/60 transition-all">
            <Phone className="w-8 h-8 text-[#D4A574] mb-4" />
            <h3 className="text-2xl font-bold text-[#D4A574] mb-3">Phone</h3>
            <p className="text-gray-300">+94 719 288 988</p>
            <p className="text-gray-400 text-sm mt-2">Available 24/7 for bookings</p>
          </div>

          <div className="p-8 bg-gradient-to-br from-[#D4A574]/20 to-transparent border border-[#D4A574]/30 rounded-lg hover:border-[#D4A574]/60 transition-all">
            <Mail className="w-8 h-8 text-[#D4A574] mb-4" />
            <h3 className="text-2xl font-bold text-[#D4A574] mb-3">Email</h3>
            <p className="text-gray-300">booking@pugmark.lk</p>
            <p className="text-gray-400 text-sm mt-2">Quick response to all inquiries</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center p-12 bg-gradient-to-r from-[#D4A574]/20 to-transparent border border-[#D4A574]/30 rounded-lg">
          <h3 className="text-3xl font-bold text-white mb-4">Ready for an Unforgettable Adventure?</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Experience the magic of Sri Lanka's nocturnal wildlife with our expert guides and private safari jeeps.
          </p>
          <button className="px-10 py-4 bg-[#D4A574] text-black font-bold rounded-lg hover:bg-[#D4A574]/90 transition-colors text-lg shadow-lg">
            Book Your Night Safari Now
          </button>
        </div>
      </div>
    </div>
  )
}
