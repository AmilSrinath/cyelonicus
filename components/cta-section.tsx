"use client"

interface CTASectionProps {
		setActiveSection: (section: string) => void
}

export default function CTASection({ setActiveSection }: CTASectionProps) {
		return (
				<section className="py-20 bg-accent">
						<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
								<h2 className="text-4xl md:text-5xl font-bold text-black mb-6 text-balance">
										Ready for Your Wildlife Adventure?
								</h2>
								<p className="text-lg text-black/80 mb-8 max-w-2xl mx-auto leading-relaxed">
										Join hundreds of travelers who have experienced the magic of Sri Lankan wildlife. Book your unforgettable
										adventure today!
								</p>
								<div className="flex flex-col sm:flex-row gap-4 justify-center">
										<button
												onClick={() => setActiveSection("tours")}
												className="px-8 py-4 bg-black text-accent font-bold rounded-full hover:bg-black/90 transition-colors text-lg"
										>
												Browse Tours
										</button>
										<button
												onClick={() => setActiveSection("contact")}
												className="px-8 py-4 border-2 border-black text-black font-bold rounded-full hover:bg-black/10 transition-colors text-lg"
										>
												Contact Us
										</button>
								</div>
						</div>
				</section>
		)
}
