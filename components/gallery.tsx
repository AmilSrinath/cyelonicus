const galleryImages = [
  { id: 1, title: "Leopard in Nature", image: "/leopard-wildlife.jpg" },
  { id: 2, title: "Bird Species", image: "/colorful-bird-nature.jpg" },
  { id: 3, title: "Elephant Herd", image: "/elephant-family-wildlife.jpg" },
  { id: 4, title: "Forest Landscape", image: "/jungle-forest-landscape.jpg" },
  { id: 5, title: "Night Wildlife", image: "/night-safari-wildlife.jpg" },
  { id: 6, title: "Village Life", image: "/village-landscape-culture.jpg" },
  { id: 7, title: "Sunset Safari", image: "/placeholder.svg?height=300&width=400" },
  { id: 8, title: "Water Wildlife", image: "/placeholder.svg?height=300&width=400" },
]

export default function Gallery() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Visual Journey</p>
          <h2 className="text-4xl font-bold text-foreground mb-4">Gallery</h2>
          <p className="text-foreground/60 text-lg">Explore the beauty of Sri Lankan wildlife</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((item) => (
            <div key={item.id} className="relative h-64 rounded-lg overflow-hidden shadow-lg group cursor-pointer">
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end justify-start p-4">
                <h3 className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
