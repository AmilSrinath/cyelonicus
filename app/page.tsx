"use client"

import { useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Activities from "@/components/activities"
import Tours from "@/components/tours"
import PlanTour from "@/components/plan-tour"
import Gallery from "@/components/gallery"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import WhyChooseUs from "@/components/why-choose-us"
import FeaturedTours from "@/components/featured-tours"
import Testimonials from "@/components/testimonials"
import Stats from "@/components/stats"
import CTASection from "@/components/cta-section"
import AboutPage from "@/components/about-page"

export default function Home() {
    const [activeSection, setActiveSection] = useState("home")

    return (
        <main className="min-h-screen bg-background">
            <Header activeSection={activeSection} setActiveSection={setActiveSection} />

            {activeSection === "home" && (
                <>
                    <Hero setActiveSection={setActiveSection} />
                    <About />
                    <WhyChooseUs />
                    <FeaturedTours />
                    <Activities />
                    <Stats />
                    <Testimonials />
                    <CTASection setActiveSection={setActiveSection} />
                </>
            )}
            {activeSection === "about" && <AboutPage />}
            {activeSection === "activities" && <Activities />}
            {activeSection === "tours" && <Tours />}
            {activeSection === "plan-tour" && <PlanTour />}
            {activeSection === "gallery" && <Gallery />}
            {activeSection === "contact" && <Contact />}

            <Footer setActiveSection={setActiveSection} />
        </main>
    )
}
