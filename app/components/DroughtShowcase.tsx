"use client";
import { motion } from "framer-motion";

const plants = [
  { name: "Agave Blue Glow", type: "Succulent", water: "Very Low", region: "Southwest", emoji: "🌵", desc: "Architectural accent with blue-green leaves and golden margins. Virtually no supplemental water needed once established." },
  { name: "California Poppy", type: "Annual/Perennial", water: "Low", region: "West Coast", emoji: "🌼", desc: "Cheerful orange wildflower that self-seeds freely. Thrives on rainfall alone and requires zero irrigation after establishment." },
  { name: "Russian Sage", type: "Perennial", water: "Low", region: "Most regions", emoji: "💜", desc: "Cloud of lavender-blue flowers from summer to fall. Deer-resistant, heat-tolerant, and incredibly drought-hardy." },
  { name: "Mediterranean Fan Palm", type: "Tree", water: "Low", region: "USDA 8–11", emoji: "🌴", desc: "Elegant cold-hardy palm that establishes with minimal irrigation. Provides tropical structure with Mediterranean utility." },
  { name: "Salvia 'Amistad'", type: "Perennial", water: "Low", region: "Zones 8–11", emoji: "🌿", desc: "Deep purple blooms on tall stems that pollinators love. Blooms spring through fall with minimal care and water." },
  { name: "Ornamental Grasses", type: "Grass", water: "Very Low", region: "Most regions", emoji: "🍃", desc: "Feather Reed, Blue Oat, and Muhly grass provide movement and texture with near-zero water requirements." },
];

const stats = [
  { num: "60%", label: "Less water used vs. traditional lawn" },
  { num: "Zero", label: "Pesticide use in native plant zones" },
  { num: "3x", label: "More pollinators attracted" },
  { num: "$800+", label: "Average annual water bill savings" },
];

export default function DroughtShowcase() {
  return (
    <section id="drought" className="py-24 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#365314] font-lato font-700 text-sm uppercase tracking-widest mb-3 block">
              Sustainable Design
            </span>
            <h2 className="font-playfair font-700 text-4xl sm:text-5xl text-[#365314] mb-6">
              Beautiful Gardens That
              <span className="italic"> Sip, Not Guzzle</span>
            </h2>
            <p className="font-lato text-gray-600 text-lg leading-relaxed mb-6">
              In an era of water scarcity, we specialize in drought-resistant landscape design that is 
              breathtakingly beautiful, ecologically responsible, and far less work to maintain.
            </p>
            <p className="font-lato text-gray-600 leading-relaxed mb-8">
              We combine deep knowledge of native and adaptive plants with smart irrigation technology 
              and design principles that work with your local climate — not against it.
            </p>
            <a href="#contact" className="inline-block bg-[#365314] hover:bg-[#4a7c1f] text-white px-8 py-4 rounded-full font-lato font-700 text-base transition-all duration-200 hover:shadow-lg">
              Design a Water-Wise Garden
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-6 shadow-md text-center">
                <div className="font-playfair font-800 text-4xl text-[#365314] mb-2">{stat.num}</div>
                <div className="font-lato text-gray-600 text-sm leading-tight">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Plants */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <h3 className="font-playfair font-700 text-2xl text-[#365314] mb-8 text-center">
            Featured Drought-Resistant Plants
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map((plant, i) => (
            <motion.div
              key={plant.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-[#365314]/10 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 group-hover:bg-[#365314]/20 transition-colors duration-300">
                  {plant.emoji}
                </div>
                <div>
                  <h4 className="font-playfair font-700 text-[#365314] text-base">{plant.name}</h4>
                  <p className="font-lato text-gray-500 text-xs">{plant.type} · {plant.region}</p>
                </div>
              </div>
              <p className="font-lato text-gray-600 text-sm leading-relaxed mb-4">{plant.desc}</p>
              <div className="flex items-center gap-2">
                <span className="text-[#365314] text-xs font-lato font-700">Water Need:</span>
                <div className="flex gap-1">
                  {["Very Low", "Low", "Moderate", "High"].slice(0, ["Very Low", "Low", "Moderate", "High"].indexOf(plant.water) + 1).map((_, j) => (
                    <div key={j} className="w-4 h-2 bg-[#365314] rounded-full"></div>
                  ))}
                  {["Very Low", "Low", "Moderate", "High"].slice(["Very Low", "Low", "Moderate", "High"].indexOf(plant.water) + 1).map((_, j) => (
                    <div key={j} className="w-4 h-2 bg-[#D4C5A9] rounded-full"></div>
                  ))}
                </div>
                <span className="text-gray-500 text-xs font-lato">{plant.water}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
