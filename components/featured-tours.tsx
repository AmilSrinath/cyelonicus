interface FeaturedTour {
		id: number
		title: string
		duration: string
		image: string
		highlights: string[]
}

const featuredTours: FeaturedTour[] = [
		{
				id: 1,
				title: "Birding & Leopards Tour",
				duration: "8 Days",
				image: "/leopard-wildlife.jpg",
				highlights: ["Sinharaja Rainforest", "Endemic Birds", "Leopard Spotting"],
		},
		{
				id: 2,
				title: "Elephant Safari Adventure",
				duration: "6 Days",
				image: "/elephant-safari-sri-lanka.jpg",
				highlights: ["Udawalawe Park", "Elephant Gathering", "Wildlife Photography"],
		},
		{
				id: 3,
				title: "Complete Wildlife Package",
				duration: "10 Days",
				image: "/complete-wildlife-tour-sri-lanka.jpg",
				highlights: ["All Major Parks", "Expert Guides", "Full Experience"],
		},
]

export default function FeaturedTours() {
		return (
				<section className="py-20 bg-muted">
						<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
								<div className="text-center mb-16">
										<p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Take A Look At</p>
										<h2 className="text-4xl font-bold text-foreground mb-4">Featured Tours</h2>
										<p className="text-foreground/60 text-lg">Our most popular wildlife tour packages</p>
								</div>

								<div className="grid md:grid-cols-3 gap-8">
										{featuredTours.map((tour) => (
												<div
														key={tour.id}
														className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
												>
														{/* Image */}
														<div className="relative h-64 overflow-hidden">
																<img
																		src={tour.image || "/placeholder.svg"}
																		alt={tour.title}
																		className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
																/>
																{/*<div className="absolute top-4 right-4 bg-accent text-black px-4 py-2 rounded-full font-bold">*/}
																{/*		{tour.price}*/}
																{/*</div>*/}
														</div>

														{/* Content */}
														<div className="p-6">
																<div className="flex items-center justify-between mb-3">
																		<h3 className="text-xl font-bold text-foreground">{tour.title}</h3>
																</div>
																<p className="text-accent font-semibold text-sm mb-4">{tour.duration}</p>

																{/* Highlights */}
																<div className="space-y-2 mb-6">
																		{tour.highlights.map((highlight, idx) => (
																				<div key={idx} className="flex items-center gap-2 text-sm text-foreground/70">
																						<div className="w-1.5 h-1.5 rounded-full bg-accent" />
																						{highlight}
																				</div>
																		))}
																</div>

																{/* CTA */}
																<button className="w-full py-3 bg-accent text-black font-bold rounded-lg hover:bg-accent/90 transition-colors">
																		Learn More
																</button>
														</div>
												</div>
										))}
								</div>

								<div className="text-center mt-12">
										<button className="px-8 py-4 border-2 border-accent text-accent font-bold rounded-full hover:bg-accent/10 transition-colors text-lg">
												View All Tours
										</button>
								</div>
						</div>
				</section>
		)
}
