"use client";
import { motion } from "framer-motion";

const phases = [
  {
    num: "01",
    phase: "Discovery",
    title: "Listen & Explore",
    desc: "We begin with a comprehensive site visit and in-depth consultation to understand your vision, lifestyle needs, budget, and the unique characteristics of your property — soil, sun, drainage, and microclimate.",
    details: ["Site analysis & survey", "Client lifestyle interview", "Budget framework", "Initial concept ideas"],
    duration: "1–2 weeks",
    icon: "🔭",
    color: "bg-[#365314]",
  },
  {
    num: "02",
    phase: "Design",
    title: "Concept & Craft",
    desc: "Our design team develops detailed plans, 3D visualizations, and plant palettes. You'll see your landscape come to life before a single shovel is turned — and we iterate until it's perfect.",
    details: ["Master plan drawings", "3D renderings & walkthroughs", "Plant selection guide", "Material specifications"],
    duration: "2–4 weeks",
    icon: "✏️",
    color: "bg-[#4a7c1f]",
  },
  {
    num: "03",
    phase: "Build",
    title: "Bring to Life",
    desc: "Our expert installation crews execute the plan with precision and care. Regular progress updates keep you informed, and our site supervisor ensures every detail meets our quality standards.",
    details: ["Site preparation", "Hardscape installation", "Irrigation & lighting", "Planting & mulching"],
    duration: "2–8 weeks",
    icon: "🔨",
    color: "bg-[#6bae3a]",
  },
  {
    num: "04",
    phase: "Care",
    title: "Nurture & Grow",
    desc: "Your landscape is a living work of art that grows and evolves. Our ongoing care programs ensure it reaches its full potential with expert maintenance, seasonal adjustments, and plant health monitoring.",
    details: ["Seasonal maintenance", "Plant health monitoring", "Irrigation adjustments", "Annual design refresh"],
    duration: "Ongoing",
    icon: "🌱",
    color: "bg-[#D4C5A9]",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#365314] font-lato font-700 text-sm uppercase tracking-widest mb-3 block">
            Our Approach
          </span>
          <h2 className="font-playfair font-700 text-4xl sm:text-5xl text-[#365314] mb-4">
            The GreenScape Design Process
          </h2>
          <div className="w-16 h-0.5 bg-[#D4C5A9] mx-auto mb-4"></div>
          <p className="font-lato text-gray-600 text-lg max-w-2xl mx-auto">
            A thoughtful, proven 4-phase process that transforms your outdoor vision into a thriving reality.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-[#365314] via-[#6bae3a] to-[#D4C5A9] z-0"></div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {phases.map((phase, i) => (
              <motion.div
                key={phase.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative"
              >
                {/* Number circle */}
                <div className="flex justify-center lg:justify-start mb-6 relative z-10">
                  <div className={`${phase.color} w-14 h-14 rounded-full flex items-center justify-center shadow-lg`}>
                    <span className="text-2xl">{phase.icon}</span>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-lato font-700 text-[#365314] text-xs uppercase tracking-widest">{phase.num}</span>
                    <span className="text-[#D4C5A9]">·</span>
                    <span className="font-lato text-gray-400 text-xs uppercase tracking-wider">{phase.phase}</span>
                  </div>
                  <h3 className="font-playfair font-700 text-xl text-[#365314] mb-3">{phase.title}</h3>
                  <p className="font-lato text-gray-600 text-sm leading-relaxed mb-5">{phase.desc}</p>
                  
                  <ul className="space-y-1.5 mb-4">
                    {phase.details.map((d) => (
                      <li key={d} className="flex items-center gap-2 font-lato text-sm text-gray-600">
                        <span className="text-[#365314] text-xs">✓</span>
                        {d}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-[#D4C5A9]/30">
                    <span className="font-lato text-xs text-gray-400 uppercase tracking-wider">Timeline: </span>
                    <span className="font-lato font-700 text-[#365314] text-xs">{phase.duration}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
