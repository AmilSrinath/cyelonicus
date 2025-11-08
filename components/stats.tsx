const stats = [
		{
				number: "500+",
				label: "Happy Travelers",
				description: "Satisfied guests from around the world",
		},
		{
				number: "15+",
				label: "Years Experience",
				description: "Decades of wildlife expertise",
		},
		{
				number: "50+",
				label: "Tour Packages",
				description: "Diverse wildlife experiences",
		},
		{
				number: "98%",
				label: "Satisfaction Rate",
				description: "Highly rated by our guests",
		},
]

export default function Stats() {
		return (
				<section className="py-20 bg-gradient-to-r from-black to-black/80">
						<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
								<div className="grid md:grid-cols-4 gap-8">
										{stats.map((stat, idx) => (
												<div key={idx} className="text-center">
														<div className="text-5xl font-bold text-accent mb-2">{stat.number}</div>
														<h3 className="text-xl font-bold text-white mb-2">{stat.label}</h3>
														<p className="text-white/60 text-sm">{stat.description}</p>
												</div>
										))}
								</div>
						</div>
				</section>
		)
}
