import React from "react";

export default function Footer() {
  const services = [
    "Landscape Design",
    "Hardscaping",
    "Planting Design",
    "Irrigation Systems",
    "Outdoor Lighting",
    "Pool Surrounds",
  ];

  const resources = [
    "Design Process",
    "Seasonal Care Guide",
    "Drought-Resistant Plants",
    "Maintenance Plans",
    "Portfolio",
    "Client Stories",
  ];

  return (
    <footer className="bg-[#1f2f0e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#365314] rounded-full flex items-center justify-center">
                <span className="text-xl">🌿</span>
              </div>
              <div>
                <div className="font-playfair font-700 text-xl text-white">GreenScape</div>
                <div className="text-[#D4C5A9] text-xs tracking-widest uppercase font-lato">Design</div>
              </div>
            </div>
            <p className="font-lato text-white/60 text-sm leading-relaxed mb-6">
              Award-winning landscape architecture firm dedicated to creating extraordinary 
              outdoor living environments since 2006.
            </p>
            <div className="space-y-2">
              <a href="tel:+15550005678" className="flex items-center gap-2 text-white/70 hover:text-white font-lato text-sm transition-colors duration-200">
                <span>📞</span> (555) 000-5678
              </a>
              <div className="flex items-center gap-2 text-white/50 font-lato text-sm">
                <span>📧</span> hello@greenscapedesign.com
              </div>
              <div className="flex items-center gap-2 text-white/50 font-lato text-sm">
                <span>📍</span> Serving Greater Bay Area
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair font-700 text-lg text-white mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="font-lato text-white/60 hover:text-[#D4C5A9] text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="text-[#D4C5A9]/50 text-xs">→</span>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-playfair font-700 text-lg text-white mb-5">Resources</h4>
            <ul className="space-y-3">
              {resources.map((r) => (
                <li key={r}>
                  <a href="#" className="font-lato text-white/60 hover:text-[#D4C5A9] text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="text-[#D4C5A9]/50 text-xs">→</span>
                    {r}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Awards / Trust */}
          <div>
            <h4 className="font-playfair font-700 text-lg text-white mb-5">Recognition</h4>
            <div className="space-y-3">
              {[
                "🏆 ASLA Award of Excellence 2023",
                "🌟 Houzz Best of Design 2022–24",
                "🌿 Certified Sustainable Landscaper",
                "🔖 ISA Certified Arborists on Staff",
                "✅ Licensed Contractor #C-27",
                "💧 Water Efficiency Certified",
              ].map((a) => (
                <div key={a} className="font-lato text-white/60 text-sm">{a}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-lato text-white/40 text-sm">
            © {new Date().getFullYear()} GreenScape Design. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((link) => (
              <a key={link} href="#" className="font-lato text-white/40 hover:text-white/80 text-sm transition-colors duration-200">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
