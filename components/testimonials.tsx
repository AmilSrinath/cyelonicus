import { Star } from "lucide-react"

const testimonials = [
		{
				id: 1,
				name: "Sarah Johnson",
				location: "USA",
				rating: 5,
				text: "An absolutely incredible experience! The guides were knowledgeable, professional, and passionate about wildlife. We saw leopards, elephants, and countless bird species. Highly recommended!",
				image: "/woman-profile.jpg",
		},
		{
				id: 2,
				name: "Michael Chen",
				location: "Singapore",
				rating: 5,
				text: "Wild Tours exceeded all our expectations. The tailor-made itinerary was perfect for our group. Every moment was magical, from the rainforests to the national parks.",
				image: "/man-profile.jpg",
		},
		{
				id: 3,
				name: "Emma Williams",
				location: "UK",
				rating: 5,
				text: "Best wildlife tour I've ever done! The attention to detail, the accommodations, and the wildlife encounters were all top-notch. Can't wait to return!",
				image: "/woman-profile-2.jpg",
		},
]

export default function Testimonials() {
		return (
				<section className="py-20 bg-background">
						<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
								<div className="text-center mb-16">
										<p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">What Our Guests Say</p>
										<h2 className="text-4xl font-bold text-foreground mb-4">Testimonials</h2>
										<p className="text-foreground/60 text-lg">Real experiences from our satisfied travelers</p>
								</div>

								<div className="grid md:grid-cols-3 gap-8">
										{testimonials.map((testimonial) => (
												<div
														key={testimonial.id}
														className="bg-white/5 border border-accent/20 rounded-lg p-8 hover:border-accent/50 transition-all"
												>
														{/* Rating */}
														<div className="flex gap-1 mb-4">
																{Array.from({ length: testimonial.rating }).map((_, i) => (
																		<Star key={i} className="w-5 h-5 fill-accent text-accent" />
																))}
														</div>

														{/* Text */}
														<p className="text-foreground/80 mb-6 leading-relaxed italic">"{testimonial.text}"</p>

														{/* Author */}
														<div className="flex items-center gap-4">
																<img
																		src={testimonial.image || "/placeholder.svg"}
																		alt={testimonial.name}
																		className="w-12 h-12 rounded-full object-cover"
																/>
																<div>
																		<p className="font-bold text-foreground">{testimonial.name}</p>
																		<p className="text-sm text-foreground/60">{testimonial.location}</p>
																</div>
														</div>
												</div>
										))}
								</div>
						</div>
				</section>
		)
}
