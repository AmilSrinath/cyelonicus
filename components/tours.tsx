"use client"

import { useState } from "react"
import { ChevronDown, MapPin, Calendar } from "lucide-react"

const tours = [
  {
    id: 1,
    title: "Endemic Birding Tour",
    duration: "8 Days",
    image: "/endemic-birds-sri-lanka.jpg",
    description:
      "Spot rare endemic birds in their natural habitat with expert guides across multiple biodiversity hotspots.",
    itinerary: [
      { day: "Day 01", location: "Airport / Sinharaja", activity: "Arrival and transfer", hotel: "Sinharaja" },
      { day: "Day 02", location: "Sinharaja", activity: "Sinharaja Birding", hotel: "Sinharaja" },
      { day: "Day 03", location: "Sinharaja", activity: "Sinharaja Birding", hotel: "Sinharaja" },
      { day: "Day 04", location: "Sinharaja / Udawalawe", activity: "Morning Sinharaja Birding", hotel: "Udawalawe" },
      {
        day: "Day 05",
        location: "Udawalawe / Nuwara Eliya",
        activity: "Udawalawe National Park",
        hotel: "Nuwara Eliya",
      },
      { day: "Day 06", location: "Nuwara Eliya", activity: "Horton Plains", hotel: "Nuwara Eliya" },
      { day: "Day 07", location: "Nuwara Eliya / Kitulgala", activity: "Victoria Park", hotel: "Kitulgala" },
      { day: "Day 08", location: "Kitulgala / Airport", activity: "Makandawa Forest", hotel: "Departure" },
    ],
    highlights: [
      "Sinharaja Rainforest - 36,000 hectares of primary tropical rainforest",
      "Udawalawe National Park - 32,315 hectares with diverse wildlife",
      "Horton Plains - Cloud forest at 2,100-2,300m altitude",
      "Kitulgala Forest Reserve - Secondary lowland rainforest",
    ],
    endemicSpecies: [
      "Red-faced Malkoha",
      "Sri Lanka Drongo",
      "Sri Lanka Thrush",
      "Sri Lanka Spurfowl",
      "Black-capped Bulbul",
      "Sri Lanka Scimitar Babbler",
      "Crimson-fronted Barbet",
      "Sri Lanka Gray Hornbill",
    ],
  },
  {
    id: 2,
    title: "Owls and Owlets Tour",
    duration: "3 Days",
    image: "/owl-night-wildlife-sri-lanka.jpg",
    description: "Nocturnal adventure to encounter various owl species in their natural habitat.",
    itinerary: [
      { day: "Day 01", location: "Colombo / Sinharaja", activity: "Arrival and transfer", hotel: "Sinharaja" },
      { day: "Day 02", location: "Sinharaja", activity: "Night Owl Watching", hotel: "Sinharaja" },
      { day: "Day 03", location: "Sinharaja / Colombo", activity: "Morning birding and departure", hotel: "Departure" },
    ],
    highlights: [
      "Serendib Scops Owl - Endemic species",
      "Chestnut-backed Owlet - Rare nocturnal species",
      "Night forest exploration with expert guides",
      "Authentic rainforest experience",
    ],
    endemicSpecies: [
      "Serendib Scops Owl",
      "Chestnut-backed Owlet",
      "Sri Lanka Jungle Fowl",
      "Sri Lanka Hanging Parrot",
    ],
  },
  {
    id: 3,
    title: "Elephant Safari Adventure",
    duration: "6 Days",
    image: "/elephant-safari-sri-lanka.jpg",
    description: "Immersive experience with wild elephants and nature across multiple national parks.",
    itinerary: [
      { day: "Day 01", location: "Colombo / Udawalawe", activity: "Arrival and transfer", hotel: "Udawalawe" },
      { day: "Day 02", location: "Udawalawe", activity: "Elephant Safari", hotel: "Udawalawe" },
      { day: "Day 03", location: "Udawalawe / Minneriya", activity: "Game drive", hotel: "Minneriya" },
      { day: "Day 04", location: "Minneriya", activity: "Elephant gathering observation", hotel: "Minneriya" },
      { day: "Day 05", location: "Minneriya / Kaudulla", activity: "Wildlife exploration", hotel: "Kaudulla" },
      { day: "Day 06", location: "Kaudulla / Colombo", activity: "Departure", hotel: "Departure" },
    ],
    highlights: [
      "Udawalawe National Park - 32,315 hectares",
      "Minneriya National Park - Elephant gathering",
      "Kaudulla National Park - Diverse wildlife",
      "Expert wildlife photographers and guides",
    ],
    endemicSpecies: ["Asian Elephant", "Sri Lanka Leopard", "Sambar Deer", "Wild Boar", "Sloth Bear"],
  },
  {
    id: 4,
    title: "Sinharaja Rainforest Tour",
    duration: "4 Days",
    image: "/sinharaja-rainforest-unesco.jpg",
    description: "Explore the UNESCO World Heritage rainforest with its incredible biodiversity.",
    itinerary: [
      { day: "Day 01", location: "Colombo / Sinharaja", activity: "Arrival and transfer", hotel: "Sinharaja" },
      { day: "Day 02", location: "Sinharaja", activity: "Rainforest birding", hotel: "Sinharaja" },
      { day: "Day 03", location: "Sinharaja", activity: "Forest exploration and wildlife", hotel: "Sinharaja" },
      { day: "Day 04", location: "Sinharaja / Colombo", activity: "Departure", hotel: "Departure" },
    ],
    highlights: [
      "UNESCO World Heritage Site",
      "36,000 hectares of primary tropical rainforest",
      "Highest biodiversity concentration",
      "Endemic flora and fauna",
    ],
    endemicSpecies: [
      "Sri Lanka Drongo",
      "Sri Lanka Thrush",
      "Red-faced Malkoha",
      "Sri Lanka Jungle Fowl",
      "Black-capped Bulbul",
    ],
  },
  {
    id: 5,
    title: "Complete Wildlife Package",
    duration: "10 Days",
    image: "/complete-wildlife-tour-sri-lanka.jpg",
    description: "All-inclusive tour covering all major wildlife experiences and national parks.",
    itinerary: [
      { day: "Day 01", location: "Colombo / Sinharaja", activity: "Arrival", hotel: "Sinharaja" },
      { day: "Day 02-03", location: "Sinharaja", activity: "Rainforest birding", hotel: "Sinharaja" },
      { day: "Day 04-05", location: "Udawalawe", activity: "Elephant safari", hotel: "Udawalawe" },
      { day: "Day 06-07", location: "Nuwara Eliya", activity: "Horton Plains & birding", hotel: "Nuwara Eliya" },
      { day: "Day 08-09", location: "Minneriya", activity: "Elephant gathering", hotel: "Minneriya" },
      { day: "Day 10", location: "Colombo", activity: "Departure", hotel: "Departure" },
    ],
    highlights: [
      "All major national parks",
      "Rainforest and grassland habitats",
      "Elephant and leopard sightings",
      "Endemic bird species",
      "Expert naturalist guides",
    ],
    endemicSpecies: [
      "Sri Lanka Leopard",
      "Asian Elephant",
      "Sri Lanka Drongo",
      "Red-faced Malkoha",
      "Crimson-fronted Barbet",
    ],
  },
  {
    id: 6,
    title: "Cultural & Nature Blend",
    duration: "5 Days",
    image: "/cultural-nature-village-sri-lanka.jpg",
    description: "Combine wildlife adventures with authentic cultural experiences and village life.",
    itinerary: [
      { day: "Day 01", location: "Colombo / Kandy", activity: "Cultural triangle", hotel: "Kandy" },
      { day: "Day 02", location: "Kandy", activity: "Temple visits and culture", hotel: "Kandy" },
      { day: "Day 03", location: "Kandy / Udawalawe", activity: "Transfer and safari", hotel: "Udawalawe" },
      { day: "Day 04", location: "Udawalawe", activity: "Wildlife and village tour", hotel: "Udawalawe" },
      { day: "Day 05", location: "Udawalawe / Colombo", activity: "Departure", hotel: "Departure" },
    ],
    highlights: [
      "Ancient temples and cultural sites",
      "Village cycling and local interactions",
      "Wildlife safari experiences",
      "Traditional Sri Lankan cuisine",
      "Authentic cultural immersion",
    ],
    endemicSpecies: [
      "Asian Elephant",
      "Sri Lanka Leopard",
      "Sambar Deer",
      "Sri Lanka Junglefowl",
      "Various endemic birds",
    ],
  },
]

export default function Tours() {
  const [expandedTour, setExpandedTour] = useState<number | null>(null)

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Explore Our</p>
          <h2 className="text-4xl font-bold text-foreground mb-4">Tour Packages</h2>
          <p className="text-foreground/60 text-lg">Detailed itineraries and wildlife experiences</p>
        </div>

        <div className="space-y-6">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white/5 border border-accent/20 rounded-lg overflow-hidden hover:border-accent/50 transition-all"
            >
              {/* Tour Header */}
              <button
                onClick={() => setExpandedTour(expandedTour === tour.id ? null : tour.id)}
                className="w-full p-6 flex items-start gap-6 hover:bg-white/10 transition-colors"
              >
                <div className="relative h-32 w-48 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={tour.image || "/placeholder.svg"} alt={tour.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                <div className="flex-1 text-left">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">{tour.title}</h3>
                      <p className="text-foreground/70 mb-4">{tour.description}</p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-accent flex-shrink-0 transition-transform ${
                        expandedTour === tour.id ? "rotate-180" : ""
                      }`}
                    />
                  </div>

                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2 text-accent">
                      <Calendar className="w-4 h-4" />
                      <span className="font-semibold">{tour.duration}</span>
                    </div>
                  </div>
                </div>
              </button>

              {/* Expanded Details */}
              {expandedTour === tour.id && (
                <div className="border-t border-accent/20 p-6 bg-white/5 space-y-8">
                  {/* Itinerary */}
                  <div>
                    <h4 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Tour Itinerary
                    </h4>
                    <div className="space-y-3">
                      {tour.itinerary.map((day, idx) => (
                        <div key={idx} className="flex gap-4 p-3 bg-white/5 rounded-lg border border-accent/10">
                          <div className="font-bold text-accent min-w-fit">{day.day}</div>
                          <div className="flex-1">
                            <div className="font-semibold text-foreground">{day.location}</div>
                            <div className="text-sm text-foreground/70">{day.activity}</div>
                          </div>
                          <div className="text-sm text-accent font-semibold">{day.hotel}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h4 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      Tour Highlights
                    </h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {tour.highlights.map((highlight, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-accent/10"
                        >
                          <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                          <p className="text-foreground/80">{highlight}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Endemic Species */}
                  <div>
                    <h4 className="text-xl font-bold text-accent mb-4">Wildlife & Endemic Species</h4>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                      {tour.endemicSpecies.map((species, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-accent/10 border border-accent/30 rounded-lg text-center hover:bg-accent/20 transition-colors"
                        >
                          <p className="text-foreground font-semibold text-sm">{species}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full py-3 bg-accent text-black font-bold rounded-lg hover:bg-accent/90 transition-colors">
                    Book This Tour
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
