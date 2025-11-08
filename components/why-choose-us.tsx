import { CheckCircle, Users, MapPin, Award } from "lucide-react"

const reasons = [
		{
				icon: CheckCircle,
				title: "Expert Guides",
				description: "Professional wildlife guides with years of experience and deep knowledge of Sri Lankan ecosystems.",
		},
		{
				icon: Users,
				title: "Personalized Service",
				description: "Tailor-made tour packages designed specifically for your preferences and interests.",
		},
		{
				icon: MapPin,
				title: "Best Locations",
				description: "Access to the most pristine and biodiverse wildlife hotspots across Sri Lanka.",
		},
		{
				icon: Award,
				title: "Award Winning",
				description: "Recognized as one of Sri Lanka's leading wildlife tour operators with excellent reviews.",
		},
]

export default function WhyChooseUs() {
		return (
				<section className="py-20 bg-background">
						<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
								<div className="text-center mb-16">
										<p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Why Choose Us</p>
										<h2 className="text-4xl font-bold text-foreground mb-4">What Makes Us Different</h2>
										<p className="text-foreground/60 text-lg max-w-2xl mx-auto">
												We're committed to providing unforgettable wildlife experiences with professionalism and passion
										</p>
								</div>

								<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
										{reasons.map((reason, idx) => {
												const Icon = reason.icon
												return (
														<div
																key={idx}
																className="bg-white/5 border border-accent/20 rounded-lg p-8 hover:border-accent/50 transition-all hover:bg-white/10"
														>
																<div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
																		<Icon className="w-6 h-6 text-accent" />
																</div>
																<h3 className="text-xl font-bold text-foreground mb-3">{reason.title}</h3>
																<p className="text-foreground/70 leading-relaxed">{reason.description}</p>
														</div>
												)
										})}
								</div>
						</div>
				</section>
		)
}
