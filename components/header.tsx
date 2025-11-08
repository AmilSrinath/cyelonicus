"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

interface HeaderProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About Us", id: "about" },
    { label: "Activities", id: "activities" },
    { label: "Tours", id: "tours" },
    { label: "Gallery", id: "gallery" },
    { label: "Contact Us", id: "contact" },
  ]

  const handleNavClick = (id: string) => {
    setActiveSection(id)
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick("home")}>
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-lg">🦁</span>
            </div>
            <span className="text-white font-bold text-xl hidden sm:inline">Wild Tours</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-medium transition-colors ${
                  activeSection === item.id ? "text-accent" : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <button
            onClick={() => handleNavClick("plan-tour")}
            className="hidden md:block px-6 py-2 bg-accent text-black font-semibold rounded-full hover:bg-accent/90 transition-colors"
          >
            Plan Your Tour
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-2 rounded transition-colors ${
                  activeSection === item.id ? "bg-accent text-black font-semibold" : "text-white/70 hover:bg-white/10"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("plan-tour")}
              className="block w-full text-left px-4 py-2 rounded bg-accent text-black font-semibold mt-2"
            >
              Plan Your Tour
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
