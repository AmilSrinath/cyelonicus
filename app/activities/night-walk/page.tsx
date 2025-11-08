"use client"

import { useState } from "react"
import Link from "next/link"

export default function NightWalkPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const animals = [
    {
      name: "Slender Loris",
      description: "Tiny nocturnal primate with large eyes, perfectly adapted for night vision.",
      image: "/slender-loris-night.jpg",
    },
    {
      name: "Flying Lizard",
      description: "Gliding reptile that uses wing-like membranes to move through the forest canopy.",
      image: "/flying-lizard-night.jpg",
    },
    {
      name: "Sambar Deer",
      description: "Large deer species that becomes active during twilight and night hours.",
      image: "/sambar-deer-night.jpg",
    },
    {
      name: "Porcupine",
      description: "Spiky nocturnal mammal that forages on the forest floor at night.",
      image: "/porcupine-wildlife.jpg",
    },
    {
      name: "Fireflies",
      description: "Bioluminescent insects creating magical light displays in the darkness.",
      image: "/fireflies-night.jpg",
    },
    {
      name: "Frogs & Toads",
      description: "Amphibians with distinctive calls that fill the night with their chorus.",
      image: "/frogs-night-forest.jpg",
    },
  ]

  const highlights = [
    {
      title: "Guided Forest Exploration",
      description: "Expert guides lead you through pristine forests with specialized night vision equipment.",
      image: "/night-walk-guide.jpg",
    },
    {
      title: "Bioluminescent Wonders",
      description: "Witness the magical glow of fireflies and other luminescent creatures.",
      image: "/bioluminescent-forest.jpg",
    },
    {
      title: "Nocturnal Soundscape",
      description: "Experience the unique symphony of night sounds in the jungle.",
      image: "/forest-sounds-night.jpg",
    },
    {
      title: "Photography Opportunities",
      description: "Capture stunning images of rare nocturnal wildlife in their natural habitat.",
      image: "/night-photography-wildlife.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img src="/night-walk-hero.jpg" alt="Night Walk" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Night Walk Adventure</h1>
            <p className="text-xl text-gray-200">Explore the mystical world of nocturnal wildlife</p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl font-bold mb-6" style={{ color: "#D4A574" }}>
              About Night Walk
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Experience the enchanting world of nocturnal wildlife on our guided night walks through pristine Sri
              Lankan forests. As darkness falls, a completely different ecosystem comes alive with rare and fascinating
              creatures that only emerge after sunset.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Our expert naturalists use specialized equipment and techniques to safely observe these elusive animals in
              their natural habitat, providing insights into their behavior and adaptations to night life.
            </p>
          </div>
          <img src="/night-walk-forest.jpg" alt="Night Walk Experience" className="rounded-lg shadow-2xl" />
        </div>
      </section>

      {/* Wildlife Gallery */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
            Nocturnal Wildlife You'll Encounter
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {animals.map((animal, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <img src={animal.image || "/placeholder.svg"} alt={animal.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2" style={{ color: "#D4A574" }}>
                    {animal.name}
                  </h3>
                  <p className="text-gray-300">{animal.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: "#D4A574" }}>
          Experience Highlights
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
            Ready for Your Night Walk?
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
              <p className="text-gray-300">Habarana, Sri Lanka</p>
            </div>
          </div>
          <div className="text-center">
            <Link href="/#contact">
              <button
                className="px-8 py-3 rounded-lg font-bold text-black transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: "#D4A574" }}
              >
                Book Your Night Walk
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
