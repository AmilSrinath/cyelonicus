"use client"

import type React from "react"

import { useState } from "react"
import {
  Calendar,
  Users,
  MapPin,
  ArrowRight,
  Binary as Binoculars,
  Play as Paw,
  Leaf,
  Waves,
  Compass,
} from "lucide-react"

export default function PlanTour() {
  const [formData, setFormData] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    groupSize: "1",
    interests: [] as string[],
    hotspots: [] as string[],
  })

  const destinations = [
    { id: "yala", name: "Yala National Park - Leopard Safari" },
    { id: "wilpattu", name: "Wilpattu National Park - Wildlife" },
    { id: "sinharaja", name: "Sinharaja Forest - Birding" },
    { id: "horton", name: "Horton Plains - Hiking" },
    { id: "nuwara", name: "Nuwara Eliya - Hill Country" },
  ]

  const interestOptions = [
    { id: "birding", label: "Birding", icon: Binoculars, description: "Spot exotic bird species" },
    { id: "leopards", label: "Leopards", icon: Paw, description: "Encounter majestic leopards" },
    { id: "elephants", label: "Elephants", icon: Paw, description: "Meet gentle giants" },
    { id: "whales", label: "Whales Watching", icon: Waves, description: "Marine wildlife adventure" },
    { id: "butterflies", label: "Butterflies", icon: Leaf, description: "Colorful butterfly gardens" },
    { id: "diving", label: "Diving", icon: Waves, description: "Underwater exploration" },
    { id: "snorkeling", label: "Snorkeling", icon: Waves, description: "Coral reef discovery" },
    { id: "gamedrive", label: "Game Drive", icon: Compass, description: "Safari adventure" },
    { id: "nightsafari", label: "Night Safari", icon: Binoculars, description: "Nocturnal wildlife" },
    { id: "nightwalk", label: "Night Walk", icon: Compass, description: "Forest night exploration" },
  ]

  const hotspotOptions = [
    { id: "wilpattu", label: "Wilpattu National Park", category: "National Park" },
    { id: "yala", label: "Yala National Park", category: "National Park" },
    { id: "kumana", label: "Kumana National Park", category: "National Park" },
    { id: "horton", label: "Horton Plains National Park", category: "National Park" },
    { id: "minneriya", label: "Minneriya National Park", category: "National Park" },
    { id: "kaudulla", label: "Kaudulla National Park", category: "National Park" },
    { id: "maduruoya", label: "Maduru Oya National Park", category: "National Park" },
    { id: "galoya", label: "Gal Oya National Park", category: "National Park" },
    { id: "bundala", label: "Bundala National Park", category: "National Park" },
    { id: "udawalawe", label: "Udawalawe National Park", category: "National Park" },
    { id: "pigeonisland", label: "Pigeon Island National Park", category: "Marine Park" },
    { id: "sinharaja", label: "Sinharaja Rain Forest", category: "Forest Reserve" },
    { id: "makandawa", label: "Makandawa Forest", category: "Forest Reserve" },
    { id: "kalamatiya", label: "Kalamatiya Bird Sanctuary", category: "Sanctuary" },
    { id: "anawilundawa", label: "Anawilundawa Bird Sanctuary", category: "Sanctuary" },
    { id: "thalangama", label: "Thalangama Lake", category: "Wetland" },
    { id: "victoriapark", label: "Victoria Park Nuwara Eliya", category: "Park" },
    { id: "galwayforest", label: "Galway Forest Nuwara Eliya", category: "Forest Reserve" },
    { id: "kalawewa", label: "Kalawewa National Park", category: "National Park" },
    { id: "jaffna", label: "Jaffna", category: "Region" },
    { id: "mannar", label: "Mannar", category: "Region" },
    { id: "nilgala", label: "Nilgala", category: "Region" },
  ]

  const handleInterestToggle = (interestId: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter((id) => id !== interestId)
        : [...prev.interests, interestId],
    }))
  }

  const handleHotspotToggle = (hotspotId: string) => {
    setFormData((prev) => ({
      ...prev,
      hotspots: prev.hotspots.includes(hotspotId)
        ? prev.hotspots.filter((id) => id !== hotspotId)
        : [...prev.hotspots, hotspotId],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Tour Plan Submitted:", formData)
    alert("Thank you! We'll contact you soon with your customized tour plan.")
  }

  return (
    <section className="min-h-screen bg-black py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 text-balance">
            Plan Your <span className="text-[#D4A574]">Perfect Tour</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto text-balance">
            Customize your wildlife adventure with our interactive tour planner. Choose your destination, activities,
            and dates to create your dream experience.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-black/40 backdrop-blur-md border border-[#D4A574]/30 rounded-2xl p-8 md:p-12"
        >
          {/* Section 1: Basic Details */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <MapPin size={24} className="text-[#D4A574]" />
              Tour Basics
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Destination */}
              <div>
                <label className="block text-white font-semibold mb-3">Select Destination</label>
                <select
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                  className="w-full bg-white/5 border border-[#D4A574]/30 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-[#D4A574] transition-colors"
                  required
                >
                  <option value="">Choose a destination...</option>
                  {destinations.map((dest) => (
                    <option key={dest.id} value={dest.id} className="bg-black text-white">
                      {dest.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Group Size */}
              <div>
                <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                  <Users size={20} className="text-[#D4A574]" />
                  Group Size
                </label>
                <select
                  value={formData.groupSize}
                  onChange={(e) => setFormData({ ...formData, groupSize: e.target.value })}
                  className="w-full bg-white/5 border border-[#D4A574]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4A574] transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "10+"].map((size) => (
                    <option key={size} value={size} className="bg-black text-white">
                      {size} {size === 1 ? "Person" : "People"}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dates */}
              <div>
                <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                  <Calendar size={20} className="text-[#D4A574]" />
                  Start Date
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full bg-white/5 border border-[#D4A574]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4A574] transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                  <Calendar size={20} className="text-[#D4A574]" />
                  End Date
                </label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="w-full bg-white/5 border border-[#D4A574]/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4A574] transition-colors"
                  required
                />
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-8">Select Your Interests</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
              {interestOptions.map((interest) => {
                const IconComponent = interest.icon
                const isSelected = formData.interests.includes(interest.id)
                return (
                  <button
                    key={interest.id}
                    type="button"
                    onClick={() => handleInterestToggle(interest.id)}
                    className={`p-6 rounded-xl border-2 transition-all duration-300 flex flex-col items-center text-center gap-3 ${
                      isSelected
                        ? "bg-[#D4A574]/20 border-[#D4A574] shadow-lg shadow-[#D4A574]/30"
                        : "bg-white/5 border-[#D4A574]/20 hover:border-[#D4A574]/50 hover:bg-white/10"
                    }`}
                  >
                    <IconComponent
                      size={32}
                      className={isSelected ? "text-[#D4A574]" : "text-white/70 group-hover:text-[#D4A574]"}
                    />
                    <div>
                      <p className="text-white font-semibold text-sm">{interest.label}</p>
                      <p className="text-white/50 text-xs mt-1">{interest.description}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-8">Wildlife Hotspots</h2>

            {/* Group hotspots by category */}
            {["National Park", "Marine Park", "Forest Reserve", "Sanctuary", "Wetland", "Park", "Region"].map(
              (category) => {
                const categoryHotspots = hotspotOptions.filter((h) => h.category === category)
                if (categoryHotspots.length === 0) return null

                return (
                  <div key={category} className="mb-8">
                    <h3 className="text-lg font-semibold text-[#D4A574] mb-4 uppercase tracking-wide text-sm">
                      {category}
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {categoryHotspots.map((hotspot) => {
                        const isSelected = formData.hotspots.includes(hotspot.id)
                        return (
                          <button
                            key={hotspot.id}
                            type="button"
                            onClick={() => handleHotspotToggle(hotspot.id)}
                            className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                              isSelected
                                ? "bg-[#D4A574]/20 border-[#D4A574] shadow-md shadow-[#D4A574]/20"
                                : "bg-white/5 border-[#D4A574]/20 hover:border-[#D4A574]/50 hover:bg-white/10"
                            }`}
                          >
                            <p className={`font-semibold ${isSelected ? "text-[#D4A574]" : "text-white"}`}>
                              {hotspot.label}
                            </p>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              },
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#D4A574] hover:bg-[#D4A574]/90 text-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105"
          >
            Get Your Custom Tour Plan
            <ArrowRight size={20} />
          </button>

          {/* Info Text */}
          <div className="mt-8 p-4 bg-[#D4A574]/10 border border-[#D4A574]/30 rounded-lg">
            <p className="text-white/80 text-sm">
              ✓ Our expert guides will review your preferences and create a personalized itinerary
              <br />✓ We'll contact you within 24 hours with detailed tour options and pricing
              <br />✓ All tours are fully customizable to match your interests and schedule
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
