"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  { id: 1, title: "Tuscan Courtyard Retreat", style: "Mediterranean", type: "Residential", service: "Design", size: "large", color: "from-amber-700 to-amber-900", emoji: "🏛️", desc: "Stone courtyard with fountain, olive trees, and terracotta planters" },
  { id: 2, title: "Modern Pool Garden", style: "Contemporary", type: "Residential", service: "Pool Surrounds", size: "small", color: "from-blue-700 to-blue-900", emoji: "🏊", desc: "Minimalist pool deck with linear plantings and LED lighting" },
  { id: 3, title: "Japanese Zen Garden", style: "Asian", type: "Residential", service: "Design", size: "medium", color: "from-green-700 to-green-900", emoji: "⛩️", desc: "Raked gravel, stepping stones, bamboo, and water feature" },
  { id: 4, title: "Corporate Campus", style: "Modern", type: "Commercial", service: "Hardscaping", size: "large", color: "from-slate-600 to-slate-800", emoji: "🏢", desc: "Multi-zone outdoor seating, native plantings, sustainable design" },
  { id: 5, title: "Backyard Oasis", style: "Tropical", type: "Residential", service: "Full Service", size: "medium", color: "from-teal-700 to-teal-900", emoji: "🌴", desc: "Palm garden, outdoor kitchen, fire pit, and lush plantings" },
  { id: 6, title: "English Cottage Garden", style: "Traditional", type: "Residential", service: "Planting", size: "small", color: "from-rose-700 to-rose-900", emoji: "🌹", desc: "Heritage roses, perennial borders, stone paths, and hedgerows" },
  { id: 7, title: "Drought-Resistant Showcase", style: "Modern", type: "Residential", service: "Irrigation", size: "medium", color: "from-orange-700 to-orange-900", emoji: "🌵", desc: "California native plantings with 60% water reduction" },
  { id: 8, title: "Rooftop Terrace", style: "Urban", type: "Commercial", service: "Design", size: "small", color: "from-purple-700 to-purple-900", emoji: "🌆", desc: "Elevated outdoor lounge with container gardens and city views" },
  { id: 9, title: "Estate Formal Gardens", style: "Classic", type: "Residential", service: "Full Service", size: "large", color: "from-emerald-700 to-emerald-900", emoji: "🏰", desc: "Topiary, formal parterre, fountain, and woodland walks" },
];

const filters = ["All", "Residential", "Commercial"];
const serviceFilters = ["All Services", "Design", "Hardscaping", "Planting", "Pool Surrounds", "Irrigation", "Full Service"];

export default function Portfolio() {
  const [typeFilter, setTypeFilter] = useState("All");
  const [serviceFilter, setServiceFilter] = useState("All Services");

  const filtered = projects.filter((p) => {
    const typeMatch = typeFilter === "All" || p.type === typeFilter;
    const serviceMatch = serviceFilter === "All Services" || p.service === serviceFilter;
    return typeMatch && serviceMatch;
  });

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#365314] font-lato font-700 text-sm uppercase tracking-widest mb-3 block">
            Our Portfolio
          </span>
          <h2 className="font-playfair font-700 text-4xl sm:text-5xl text-[#365314] mb-4">
            Gardens We&apos;ve Brought to Life
          </h2>
          <div className="w-16 h-0.5 bg-[#D4C5A9] mx-auto mb-4"></div>
          <p className="font-lato text-gray-600 text-lg max-w-2xl mx-auto">
            Each project is a unique collaboration between our design team and the landscape itself.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col items-center gap-4 mb-10">
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setTypeFilter(f)}
                className={`px-5 py-2 rounded-full font-lato font-700 text-sm transition-all duration-200 ${
                  typeFilter === f
                    ? "bg-[#365314] text-white shadow-md"
                    : "bg-[#faf8f4] text-gray-600 hover:bg-[#D4C5A9]/30 border border-[#D4C5A9]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {serviceFilters.map((f) => (
              <button
                key={f}
                onClick={() => setServiceFilter(f)}
                className={`px-4 py-1.5 rounded-full font-lato text-xs transition-all duration-200 ${
                  serviceFilter === f
                    ? "bg-[#D4C5A9] text-[#365314] font-700 shadow-sm"
                    : "bg-white text-gray-500 hover:bg-[#D4C5A9]/20 border border-gray-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style grid */}
        <AnimatePresence>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="break-inside-avoid group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                style={{ marginBottom: "1.5rem" }}
              >
                {/* Image placeholder */}
                <div
                  className={`bg-gradient-to-br ${project.color} flex items-center justify-center relative ${
                    project.size === "large" ? "h-72" : project.size === "medium" ? "h-56" : "h-44"
                  }`}
                >
                  <span className="text-7xl opacity-70 group-hover:scale-110 transition-transform duration-300">{project.emoji}</span>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#365314]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                    <p className="text-white font-lato text-sm leading-relaxed mb-3">{project.desc}</p>
                    <span className="border border-white text-white text-xs font-lato font-700 px-4 py-1.5 rounded-full">View Project</span>
                  </div>
                  {/* Service badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#365314]/80 backdrop-blur-sm text-white text-xs font-lato font-700 px-2.5 py-1 rounded-full">
                      {project.service}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="bg-[#D4C5A9]/80 backdrop-blur-sm text-[#365314] text-xs font-lato font-700 px-2.5 py-1 rounded-full">
                      {project.style}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-white">
                  <h3 className="font-playfair font-600 text-[#365314] text-base">{project.title}</h3>
                  <p className="font-lato text-gray-500 text-xs mt-0.5">{project.type}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <span className="text-4xl">🌿</span>
            <p className="font-lato text-gray-500 mt-3">No projects match those filters. Try a different combination.</p>
          </div>
        )}
      </div>
    </section>
  );
}
