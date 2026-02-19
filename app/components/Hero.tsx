"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background — lush garden/pool atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a2f0a] via-[#2d4a10] to-[#1f3a0d]">
        {/* Leaf pattern overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 70%, #6bae3a 0%, transparent 50%),
              radial-gradient(circle at 70% 30%, #4a7c1f 0%, transparent 50%)`,
          }}
        />
        {/* Bokeh lights effect */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/5"
              style={{
                width: `${20 + (i * 17) % 60}px`,
                height: `${20 + (i * 17) % 60}px`,
                top: `${(i * 31) % 90}%`,
                left: `${(i * 23) % 95}%`,
                filter: "blur(8px)",
              }}
            />
          ))}
        </div>
        {/* Bottom gradient for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a2f0a]/90 via-transparent to-transparent" />
      </div>

      {/* Decorative plant silhouettes */}
      <div className="absolute bottom-0 left-0 right-0 h-64 opacity-20 pointer-events-none">
        <svg viewBox="0 0 1440 250" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,250 L0,180 Q50,100 100,180 Q150,260 200,150 Q250,40 300,150 Q350,260 400,160 Q450,60 500,160 Q550,260 600,150 Q650,40 700,160 Q750,260 800,150 Q850,40 900,160 Q950,260 1000,150 Q1050,40 1100,160 Q1150,260 1200,150 Q1250,40 1300,160 Q1350,260 1400,150 L1440,180 L1440,250 Z" fill="#365314"/>
          <path d="M0,250 L0,200 Q60,150 120,200 Q180,250 240,180 Q300,110 360,180 Q420,250 480,190 Q540,130 600,190 Q660,250 720,180 Q780,110 840,190 Q900,250 960,180 Q1020,110 1080,190 Q1140,250 1200,180 Q1260,110 1320,190 Q1380,250 1440,200 L1440,250 Z" fill="#4a7c1f" opacity="0.7"/>
        </svg>
      </div>

      {/* Award badge */}
      <div className="absolute top-28 right-8 hidden lg:block">
        <motion.div
          initial={{ scale: 0, rotate: 15 }}
          animate={{ scale: 1, rotate: 15 }}
          transition={{ delay: 1, type: "spring", stiffness: 200 }}
          className="bg-[#D4C5A9] text-[#365314] rounded-full w-32 h-32 flex flex-col items-center justify-center text-center shadow-2xl"
        >
          <span className="text-2xl">🏆</span>
          <span className="font-playfair font-700 text-xs leading-tight px-2 mt-1">ASLA Award Winner</span>
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-3xl">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#D4C5A9]/20 border border-[#D4C5A9]/40 text-[#D4C5A9] px-4 py-2 rounded-full text-sm font-lato mb-6"
          >
            <span className="w-2 h-2 bg-[#6bae3a] rounded-full"></span>
            Award-Winning Landscape Architecture
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-playfair font-800 text-5xl sm:text-6xl lg:text-7xl text-white leading-tight mb-6"
          >
            Outdoor Living,
            <span className="block italic text-[#D4C5A9]">Reimagined</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-lato text-lg sm:text-xl text-white/80 mb-10 max-w-xl leading-relaxed"
          >
            We transform ordinary yards into extraordinary living spaces — 
            seamlessly blending architecture, nature, and art.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-14"
          >
            <a
              href="#contact"
              className="bg-[#365314] hover:bg-[#4a7c1f] text-white px-8 py-4 rounded-full font-lato font-700 text-lg tracking-wide transition-all duration-200 text-center shadow-xl hover:shadow-green-900/50 hover:scale-105"
            >
              🌿 Book a Free Consultation
            </a>
            <a
              href="#portfolio"
              className="border-2 border-[#D4C5A9]/60 hover:border-[#D4C5A9] text-white px-8 py-4 rounded-full font-lato font-400 text-lg transition-all duration-200 text-center hover:bg-white/10"
            >
              View Our Work →
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-wrap gap-10"
          >
            {[
              { num: "300+", label: "Gardens Created" },
              { num: "18 Yr", label: "Experience" },
              { num: "12", label: "Design Awards" },
              { num: "100%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-playfair font-700 text-3xl text-[#D4C5A9]">{stat.num}</div>
                <div className="font-lato text-xs text-white/60 uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs font-lato tracking-widest uppercase">Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
