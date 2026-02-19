"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Essential",
    price: "$149",
    period: "/month",
    desc: "Core maintenance to keep your landscape healthy and tidy.",
    color: "border-[#D4C5A9]",
    btnColor: "bg-[#365314]",
    popular: false,
    visits: "Bi-weekly visits",
    includes: [
      "Lawn mowing & edging",
      "Seasonal pruning",
      "Debris cleanup",
      "Basic fertilization",
      "Weed control",
    ],
    seasons: ["Spring", "Summer", "Fall", "Winter"],
  },
  {
    name: "Premium",
    price: "$299",
    period: "/month",
    desc: "Comprehensive care that keeps your garden thriving in every season.",
    color: "border-[#365314]",
    btnColor: "bg-[#365314]",
    popular: true,
    visits: "Weekly visits",
    includes: [
      "All Essential services",
      "Seasonal color rotations",
      "Mulch refresh (2x/yr)",
      "Irrigation monitoring",
      "Pest & disease control",
      "Priority scheduling",
    ],
    seasons: ["Spring", "Summer", "Fall", "Winter"],
  },
  {
    name: "Estate",
    price: "$599",
    period: "/month",
    desc: "White-glove maintenance for our most elaborate gardens.",
    color: "border-[#6bae3a]",
    btnColor: "bg-[#365314]",
    popular: false,
    visits: "Twice-weekly visits",
    includes: [
      "All Premium services",
      "Annual design refresh consultation",
      "Tree care & deep root feeding",
      "Holiday lighting setup",
      "Storm cleanup included",
      "Dedicated garden manager",
    ],
    seasons: ["Spring", "Summer", "Fall", "Winter"],
  },
];

const seasonalWork = {
  Spring: {
    emoji: "🌸",
    color: "bg-pink-50 border-pink-200",
    tasks: ["Soil amendment & fertilization", "New annual planting", "Irrigation startup & inspection", "Mulch application", "Pest prevention treatment"],
  },
  Summer: {
    emoji: "☀️",
    color: "bg-yellow-50 border-yellow-200",
    tasks: ["Deep watering & drought management", "Deadheading & pruning", "Lawn aeration", "Pest & disease monitoring", "Container planting refresh"],
  },
  Fall: {
    emoji: "🍂",
    color: "bg-orange-50 border-orange-200",
    tasks: ["Leaf removal", "Bulb planting", "Perennial cutback", "Irrigation winterization", "Soil amendment for spring"],
  },
  Winter: {
    emoji: "❄️",
    color: "bg-blue-50 border-blue-200",
    tasks: ["Hardscape inspection & sealing", "Evergreen wrapping", "Holiday decorating (Estate)", "Garden planning for spring", "Tool & equipment servicing"],
  },
};

type Season = keyof typeof seasonalWork;

export default function Seasonal() {
  const [activeSeason, setActiveSeason] = useState<Season>("Spring");

  return (
    <section id="seasonal" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#365314] font-lato font-700 text-sm uppercase tracking-widest mb-3 block">
            Ongoing Care
          </span>
          <h2 className="font-playfair font-700 text-4xl sm:text-5xl text-[#365314] mb-4">
            Seasonal Maintenance Plans
          </h2>
          <div className="w-16 h-0.5 bg-[#D4C5A9] mx-auto mb-4"></div>
          <p className="font-lato text-gray-600 text-lg max-w-2xl mx-auto">
            Your garden deserves year-round attention. Our plans keep it looking its absolute best in every season.
          </p>
        </motion.div>

        {/* Season tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {(Object.keys(seasonalWork) as Season[]).map((season) => (
            <button
              key={season}
              onClick={() => setActiveSeason(season)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-lato font-700 text-sm transition-all duration-200 border ${
                activeSeason === season
                  ? "bg-[#365314] text-white border-[#365314] shadow-md"
                  : "bg-white text-gray-600 border-[#D4C5A9] hover:border-[#365314]"
              }`}
            >
              <span>{seasonalWork[season].emoji}</span>
              {season}
            </button>
          ))}
        </div>

        {/* Season details */}
        <motion.div
          key={activeSeason}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`${seasonalWork[activeSeason].color} border rounded-2xl p-8 mb-16`}
        >
          <h3 className="font-playfair font-700 text-2xl text-[#365314] mb-4">
            {seasonalWork[activeSeason].emoji} {activeSeason} Work Includes:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {seasonalWork[activeSeason].tasks.map((task) => (
              <div key={task} className="flex items-center gap-3 font-lato text-gray-700 text-sm">
                <span className="w-6 h-6 bg-[#365314]/10 text-[#365314] rounded-full flex items-center justify-center text-xs flex-shrink-0">✓</span>
                {task}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 bg-[#faf8f4] border-2 ${plan.color} ${plan.popular ? "shadow-xl scale-105" : "shadow-md"} transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#365314] text-white text-xs font-lato font-700 px-5 py-1.5 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="font-playfair font-700 text-xl text-[#365314] mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="font-playfair font-700 text-4xl text-[#365314]">{plan.price}</span>
                  <span className="font-lato text-gray-500 text-sm">{plan.period}</span>
                </div>
                <p className="font-lato text-gray-600 text-sm mt-2">{plan.desc}</p>
              </div>
              <div className="mb-2">
                <span className="inline-block bg-[#D4C5A9]/40 text-[#365314] text-xs font-lato font-700 px-3 py-1 rounded-full mb-4">
                  {plan.visits}
                </span>
              </div>
              <ul className="space-y-2.5 mb-8">
                {plan.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-lato text-sm text-gray-700">
                    <span className="text-[#365314] mt-0.5">🌿</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="block text-center py-3 px-6 bg-[#365314] hover:bg-[#4a7c1f] text-white rounded-full font-lato font-700 text-sm transition-colors duration-200"
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
