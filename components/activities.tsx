"use client"

import Link from "next/link"

const activities = [
  {
    id: 1,
    title: "Night Safari",
    description: "Experience the thrill of nocturnal wildlife encounters in their natural habitat.",
    icon: "🌙",
    image: "/night-safari-wildlife.jpg",
    link: "/activities/night-safari",
  },
  {
    id: 2,
    title: "Night Walk",
    description: "Guided night walks through pristine forests to spot rare nocturnal creatures.",
    icon: "🚶",
    image: "/forest-night-walk.jpg",
    link: "/activities/night-walk",
  },
  {
    id: 3,
    title: "Bird Watching",
    description: "Discover hundreds of endemic bird species in their natural environment.",
    icon: "🦅",
    image: "/bird-watching-nature.jpg",
    link: "/activities/bird-watching",
  },
  {
    id: 4,
    title: "Elephant Safari",
    description: "Get up close with majestic elephants in their natural habitat.",
    icon: "🐘",
    image: "/elephant-safari-wildlife.jpg",
    link: "/activities/elephant-safari",
  },
  {
    id: 5,
    title: "Village Cycling",
    description: "Explore local villages and experience authentic Sri Lankan culture.",
    icon: "🚴",
    image: "/village-cycling-landscape.jpg",
    link: "/activities/village-cycling",
  },
]

export default function Activities() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Our Experiences</p>
          <h2 className="text-4xl font-bold text-foreground mb-4">Amazing Activities</h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Choose from our diverse range of wildlife and adventure activities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={activity.image || "/placeholder.svg"}
                  alt={activity.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>
              <div className="p-6">
                <div className="text-4xl mb-3">{activity.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-2">{activity.title}</h3>
                <p className="text-foreground/60 mb-4">{activity.description}</p>
                <Link href={activity.link}>
                  <button className="text-accent font-semibold hover:text-accent/80 transition-colors">
                    Learn More →
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
