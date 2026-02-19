"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Catherine & Mark Harrington",
    location: "Marin County, CA",
    project: "Backyard Garden Transformation",
    text: "GreenScape turned our neglected half-acre into a sanctuary. The design team listened to every detail of our vision and delivered something far beyond what we imagined. The planting design alone has won three neighborhood comments this week!",
    stars: 5,
    emoji: "🏡",
    style: "Mediterranean Garden",
  },
  {
    name: "James Wellington",
    location: "Austin, TX",
    project: "Drought-Resistant Redesign",
    text: "After years of watching our lawn die every summer, we called GreenScape. They replaced it with native Texas plants that look stunning and reduced our water bill by $1,200 this year alone. Best investment we've made in this house.",
    stars: 5,
    emoji: "🌵",
    style: "Texas Native Garden",
  },
  {
    name: "Priya & Arjun Sharma",
    location: "Scottsdale, AZ",
    project: "Pool Surround Design",
    text: "The pool area GreenScape designed has completely changed how we use our home. We now host friends every weekend in what feels like a luxury resort. The lighting design is particularly magical — I never tire of it at night.",
    stars: 5,
    emoji: "🏊",
    style: "Desert Pool Garden",
  },
  {
    name: "Robert Chen",
    location: "Seattle, WA",
    project: "Japanese Garden",
    text: "The attention to detail in our Japanese garden is extraordinary. Every stone placement, every sight line was considered. The team clearly understood the philosophy behind this style, not just the aesthetics. Truly transformative.",
    stars: 5,
    emoji: "⛩️",
    style: "Japanese Zen Garden",
  },
  {
    name: "Emma & Thomas Laurent",
    location: "Napa, CA",
    project: "Vineyard Landscape",
    text: "Working with GreenScape on our estate landscape was an absolute pleasure. Their plant knowledge is encyclopedic, and the project management was flawless. Worth every penny — and we consider ourselves extremely discerning clients.",
    stars: 5,
    emoji: "🍇",
    style: "Wine Country Estate",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 text-yellow-400">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const t = testimonials[active];

  return (
    <section id="testimonials" className="py-24 bg-[#365314] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#D4C5A9] font-lato font-700 text-sm uppercase tracking-widest mb-3 block">
            Client Stories
          </span>
          <h2 className="font-playfair font-700 text-4xl sm:text-5xl text-white mb-4">
            Gardens That Changed Lives
          </h2>
          <div className="w-16 h-0.5 bg-[#D4C5A9]/50 mx-auto"></div>
        </motion.div>

        {/* Featured testimonial */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="text-center mb-10"
            >
              <div className="text-7xl mb-6">{t.emoji}</div>
              <Stars count={t.stars} />
              <blockquote className="font-playfair text-xl sm:text-2xl text-white/90 italic leading-relaxed mt-6 mb-8">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <div>
                <div className="font-lato font-700 text-white text-lg">{t.name}</div>
                <div className="font-lato text-[#D4C5A9] text-sm">{t.location}</div>
                <div className="inline-block bg-white/10 border border-[#D4C5A9]/30 text-[#D4C5A9] text-xs font-lato px-4 py-1.5 rounded-full mt-2">
                  {t.style}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mb-12">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-[#D4C5A9]/40 hover:border-[#D4C5A9] text-white flex items-center justify-center transition-colors duration-200 hover:bg-white/10"
            >
              ←
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-200 ${
                    i === active ? "w-6 h-2 bg-[#D4C5A9]" : "w-2 h-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-[#D4C5A9]/40 hover:border-[#D4C5A9] text-white flex items-center justify-center transition-colors duration-200 hover:bg-white/10"
            >
              →
            </button>
          </div>

          {/* Mini cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {testimonials.map((t2, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`p-4 rounded-xl text-center transition-all duration-200 ${
                  i === active
                    ? "bg-white/15 border border-[#D4C5A9]/40"
                    : "bg-white/5 hover:bg-white/10 border border-white/10"
                }`}
              >
                <div className="text-2xl mb-2">{t2.emoji}</div>
                <div className="font-lato text-white text-xs leading-tight">{t2.name.split(" ")[0]}</div>
                <div className="font-lato text-[#D4C5A9]/60 text-xs">{t2.location.split(",")[1]?.trim() || t2.location}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
