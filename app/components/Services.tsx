"use client";
import { motion } from "framer-motion";

const services = [
  {
    icon: "✏️",
    title: "Landscape Design",
    desc: "Custom master plans that integrate architecture, plants, and hardscape into a cohesive, beautiful outdoor environment tailored to your lifestyle.",
    tags: ["Master Plans", "3D Renderings", "Plant Palettes"],
    color: "border-t-[#365314]",
  },
  {
    icon: "🧱",
    title: "Hardscaping",
    desc: "Patios, walkways, retaining walls, pergolas, and outdoor kitchens built with premium materials for lasting beauty and structural integrity.",
    tags: ["Patios & Paths", "Retaining Walls", "Pergolas"],
    color: "border-t-[#6bae3a]",
  },
  {
    icon: "🌸",
    title: "Planting Design",
    desc: "Curated plant selections that provide year-round color, texture, and ecological value — adapted to your local climate and soil conditions.",
    tags: ["Seasonal Color", "Native Plants", "Edible Gardens"],
    color: "border-t-[#D4C5A9]",
  },
  {
    icon: "💧",
    title: "Irrigation Systems",
    desc: "Smart drip and spray irrigation systems that deliver water precisely where plants need it, reducing usage by up to 50% versus conventional systems.",
    tags: ["Smart Controllers", "Drip Systems", "Water Savings"],
    color: "border-t-[#365314]",
  },
  {
    icon: "✨",
    title: "Outdoor Lighting",
    desc: "Architectural and accent lighting that transforms your landscape at night — creating ambiance, improving safety, and highlighting focal points.",
    tags: ["LED Systems", "Path Lighting", "Feature Uplighting"],
    color: "border-t-[#6bae3a]",
  },
  {
    icon: "🏊",
    title: "Pool Surrounds",
    desc: "Complete pool deck and surround design including decking, coping, shade structures, planting, and outdoor entertainment areas.",
    tags: ["Pool Decks", "Coping & Tile", "Shade Structures"],
    color: "border-t-[#D4C5A9]",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#365314] font-lato font-700 text-sm uppercase tracking-widest mb-3 block">
            What We Create
          </span>
          <h2 className="font-playfair font-700 text-4xl sm:text-5xl text-[#365314] mb-4">
            Full-Service Landscape Design
          </h2>
          <div className="w-16 h-0.5 bg-[#D4C5A9] mx-auto mb-4"></div>
          <p className="font-lato text-gray-600 text-lg max-w-2xl mx-auto">
            From conceptual design through installation and ongoing care, we handle every aspect 
            of creating your perfect outdoor environment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 ${service.color} group`}
            >
              <div className="text-4xl mb-5">{service.icon}</div>
              <h3 className="font-playfair font-700 text-xl text-[#365314] mb-3">{service.title}</h3>
              <p className="font-lato text-gray-600 text-sm leading-relaxed mb-5">{service.desc}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span key={tag} className="bg-[#faf8f4] text-[#365314] text-xs font-lato font-700 px-3 py-1 rounded-full border border-[#D4C5A9]/50">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
