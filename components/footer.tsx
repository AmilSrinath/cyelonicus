"use client"

interface FooterProps {
  setActiveSection: (section: string) => void
}

export default function Footer({ setActiveSection }: FooterProps) {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <span className="text-black font-bold">🦁</span>
              </div>
              <span className="font-bold text-lg">Wild Tours</span>
            </div>
            <p className="text-white/60 text-sm">Your premier wildlife adventure specialist in Sri Lanka.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => setActiveSection("home")}
                  className="text-white/60 hover:text-accent transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection("about")}
                  className="text-white/60 hover:text-accent transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection("tours")}
                  className="text-white/60 hover:text-accent transition-colors"
                >
                  Tours
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection("gallery")}
                  className="text-white/60 hover:text-accent transition-colors"
                >
                  Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Activities */}
          <div>
            <h4 className="font-bold mb-4">Activities</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>Night Safari</li>
              <li>Bird Watching</li>
              <li>Elephant Safari</li>
              <li>Village Cycling</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>📞 +94 (0) 123 456 789</li>
              <li>📧 info@wildtours.lk</li>
              <li>📍 Colombo, Sri Lanka</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
            <p>&copy; 2025 Wild Tours Sri Lanka. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
