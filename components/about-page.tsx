import { Users, Camera, Utensils } from "lucide-react"

export default function AboutPage() {
		const services = [
				{
						icon: Users,
						title: "Guided Services",
						description: "Ask anything and find out everything you ever wanted to know!",
				},
				{
						icon: Camera,
						title: "Photos with Animals",
						description: "Capture amazing photos with animals to cherish lifelong memories of them",
				},
				{
						icon: Utensils,
						title: "Food & Beverages",
						description: "Enjoy fast food and beverages while exploring the visiting animals",
				},
		]

		const teamMembers = [
				{
						name: "Sujith Jayathunga",
						role: "Travel Designer Wildlife and Culture / Wildlife Photographer",
						bio: "Sujith is an experienced Tour Designer who has been working as a Tourist Chauffeur since 2010. His extensive travel experience has shaped him into a top-tier culture, adventure, and nature tour designer. He possesses comprehensive knowledge of birdwatching, mammals, and butterflies.",
						image: "/wildlife-guide-sujith.jpg",
				},
				{
						name: "Kasun Gonagala",
						role: "Birder / Naturalist / Wildlife Photographer",
						bio: "Kasun Gonagala, a fanatical birder and overall naturalist, discovered his interest in these subjects during childhood. His expertise spans beyond birding to encompass a profound understanding of butterflies, amphibians, and reptiles.",
						image: "/wildlife-expert-kasun.jpg",
				},
				{
						name: "Nissanka Sanjeewa",
						role: "Wildlife Photographer",
						bio: "Nissanka Sanjeewa has been a wildlife photographer since 2015, mainly focusing on leopards, birds, butterflies, reptiles, and amphibians. He has extensive experience in the field and works as a tourist chauffeur.",
						image: "/wildlife-photographer-nissanka.jpg",
				},
				{
						name: "KD Warnarathna Ranjith",
						role: "Birder",
						bio: "KD Warnanath is a wildlife tour guide based in Sinharaja Rainforest. He has a special talent for spotting endemic birds in Sinharaja and also works on research programs about Sinharaja with over 15 years of experience.",
						image: "/birder-guide-kd.jpg",
				},
				{
						name: "Ravisara Jayamanna",
						role: "Wildlife Photographer / Naturalist",
						bio: "Ravisara Jayamanna is a 24-year-old wildlife tour guide and an award-winning photographer based in Sri Lanka. He primarily focuses on leopards, birds, reptiles, and amphibians with 5 years of field experience.",
						image: "/wildlife-photographer-ravisara.jpg",
				},
		]

		return (
				<section className="bg-background">
						{/* Hero Section */}
						<div className="relative h-96 bg-black overflow-hidden">
								<img src="/wildlife-about-hero.jpg" alt="Wildlife" className="w-full h-full object-cover opacity-60" />
								<div className="absolute inset-0 flex items-center justify-center">
										<h1 className="text-5xl font-bold text-white text-center">About Us</h1>
								</div>
						</div>

						{/* Welcome Section */}
						<div className="py-20 bg-background">
								<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
										<div className="text-center mb-12">
												<p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Welcome</p>
												<h2 className="text-4xl font-bold text-foreground mb-6">Welcome to Wild Tours Sri Lanka</h2>
										</div>
										<p className="text-foreground/70 text-lg mb-6 leading-relaxed text-center">
												Wildlife Tours Sri Lanka is one of the leading and groups of specialist travel agencies in Sri Lanka, but
												our professional and personalized service makes your wildlife experience an unforgettable. Wildlife Tours
												Sri Lanka provides comprehensive wildlife solutions. We offer exclusive, one-of-a-kind travel packages as
												well as tailor-made travel packages.
										</p>
										<p className="text-foreground/70 text-lg leading-relaxed text-center">
												Just leave your dream travel plan and let us be your host and guide to explore the nature and wildlife of
												Sri Lanka, the "Pearl of Indian Ocean"
										</p>
								</div>
						</div>

						{/* What We Do Section */}
						<div className="py-20 bg-black/50">
								<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
										<div className="text-center mb-16">
												<p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Our Services</p>
												<h2 className="text-4xl font-bold text-foreground mb-4">What We Do!</h2>
												<p className="text-foreground/70 text-lg">We Provide Special Service For Visitors.</p>
										</div>

										<div className="grid md:grid-cols-3 gap-8">
												{services.map((service, index) => {
														const Icon = service.icon
														return (
																<div key={index} className="bg-background rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
																		<div className="flex justify-center mb-4">
																				<div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
																						<Icon className="w-8 h-8 text-accent" />
																				</div>
																		</div>
																		<h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
																		<p className="text-foreground/70">{service.description}</p>
																</div>
														)
												})}
										</div>
								</div>
						</div>

						{/* Team Section */}
						{/*<div className="py-20 bg-background">*/}
						{/*		<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">*/}
						{/*				<div className="text-center mb-16">*/}
						{/*						<p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Our Team</p>*/}
						{/*						<h2 className="text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>*/}
						{/*						<p className="text-foreground/70 text-lg">Best Experience Team Members</p>*/}
						{/*				</div>*/}

						{/*				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">*/}
						{/*						{teamMembers.map((member, index) => (*/}
						{/*								<div key={index} className="bg-black/30 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">*/}
						{/*										<div className="relative h-64 overflow-hidden">*/}
						{/*												<img*/}
						{/*														src={member.image || "/placeholder.svg"}*/}
						{/*														alt={member.name}*/}
						{/*														className="w-full h-full object-cover"*/}
						{/*												/>*/}
						{/*										</div>*/}
						{/*										<div className="p-6">*/}
						{/*												<h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>*/}
						{/*												<p className="text-accent text-sm font-semibold mb-3">{member.role}</p>*/}
						{/*												<p className="text-foreground/70 text-sm leading-relaxed">{member.bio}</p>*/}
						{/*										</div>*/}
						{/*								</div>*/}
						{/*						))}*/}
						{/*				</div>*/}
						{/*		</div>*/}
						{/*</div>*/}
				</section>
		)
}
