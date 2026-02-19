"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    size: "",
    services: [] as string[],
    timeline: "",
    budget: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleService = (service: string) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(service)
        ? f.services.filter((s) => s !== service)
        : [...f.services, service],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const serviceOptions = [
    "Landscape Design", "Hardscaping", "Planting Design",
    "Irrigation", "Outdoor Lighting", "Pool Surround",
    "Maintenance Plan", "Drought-Resistant Design",
  ];

  return (
    <section id="contact" className="py-24 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#365314] font-lato font-700 text-sm uppercase tracking-widest mb-3 block">
              Get in Touch
            </span>
            <h2 className="font-playfair font-700 text-4xl sm:text-5xl text-[#365314] mb-6">
              Begin Your Garden Journey
            </h2>
            <div className="w-16 h-0.5 bg-[#D4C5A9] mb-8"></div>
            <p className="font-lato text-gray-600 text-lg leading-relaxed mb-8">
              Every great garden begins with a conversation. Share your vision with us and we&apos;ll 
              show you what&apos;s possible — completely free, with no obligation.
            </p>

            {/* What to expect */}
            <div className="space-y-5 mb-10">
              {[
                { icon: "☎️", title: "Initial Call (15 min)", desc: "Quick conversation to understand your project and confirm it's a good fit." },
                { icon: "🏡", title: "Site Visit (60 min)", desc: "We visit your property, assess the space, and discuss your vision in detail." },
                { icon: "✏️", title: "Design Proposal", desc: "We present a custom design proposal with scope, timeline, and investment." },
              ].map((step) => (
                <div key={step.title} className="flex gap-4">
                  <div className="w-12 h-12 bg-[#365314]/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <div className="font-playfair font-700 text-[#365314]">{step.title}</div>
                    <div className="font-lato text-gray-500 text-sm">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact details */}
            <div className="bg-[#365314] rounded-2xl p-6 text-white">
              <h4 className="font-playfair font-700 text-xl mb-5">Contact Us Directly</h4>
              <div className="space-y-3">
                <a href="tel:+15550005678" className="flex items-center gap-3 hover:text-[#D4C5A9] transition-colors duration-200">
                  <span>📞</span>
                  <span className="font-lato">(555) 000-5678</span>
                </a>
                <div className="flex items-center gap-3 text-white/70 font-lato text-sm">
                  <span>🕐</span>
                  <span>Mon–Fri: 8am–6pm · Sat: 9am–4pm</span>
                </div>
                <div className="flex items-center gap-3 text-white/70 font-lato text-sm">
                  <span>📧</span>
                  <span>hello@greenscapedesign.com</span>
                </div>
                <div className="flex items-center gap-3 text-white/70 font-lato text-sm">
                  <span>📍</span>
                  <span>Serving Greater Bay Area & Beyond</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center p-12 bg-white rounded-2xl shadow-lg border border-[#D4C5A9]/40">
                  <div className="text-6xl mb-4">🌿</div>
                  <h3 className="font-playfair font-700 text-2xl text-[#365314] mb-3">
                    Thank You!
                  </h3>
                  <p className="font-lato text-gray-600 leading-relaxed">
                    We&apos;ve received your consultation request. One of our designers will 
                    contact you within 24 hours to schedule your free site visit.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg border border-[#D4C5A9]/30">
                <h3 className="font-playfair font-700 text-2xl text-[#365314] mb-6">
                  Free Design Consultation
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="font-lato text-sm font-700 text-gray-700 block mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-xl border border-[#D4C5A9]/60 font-lato text-sm focus:outline-none focus:ring-2 focus:ring-[#365314] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="font-lato text-sm font-700 text-gray-700 block mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl border border-[#D4C5A9]/60 font-lato text-sm focus:outline-none focus:ring-2 focus:ring-[#365314] focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="font-lato text-sm font-700 text-gray-700 block mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#D4C5A9]/60 font-lato text-sm focus:outline-none focus:ring-2 focus:ring-[#365314] focus:border-transparent"
                  />
                </div>

                <div className="mb-4">
                  <label className="font-lato text-sm font-700 text-gray-700 block mb-1.5">Property Address</label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="123 Garden Lane, City, State"
                    className="w-full px-4 py-3 rounded-xl border border-[#D4C5A9]/60 font-lato text-sm focus:outline-none focus:ring-2 focus:ring-[#365314] focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="font-lato text-sm font-700 text-gray-700 block mb-1.5">Garden Size</label>
                    <select
                      name="size"
                      value={form.size}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-[#D4C5A9]/60 font-lato text-sm focus:outline-none focus:ring-2 focus:ring-[#365314] focus:border-transparent"
                    >
                      <option value="">Select size</option>
                      <option>Small (under 500 sq ft)</option>
                      <option>Medium (500–2,000 sq ft)</option>
                      <option>Large (2,000–5,000 sq ft)</option>
                      <option>Estate (5,000+ sq ft)</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-lato text-sm font-700 text-gray-700 block mb-1.5">Timeline</label>
                    <select
                      name="timeline"
                      value={form.timeline}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-[#D4C5A9]/60 font-lato text-sm focus:outline-none focus:ring-2 focus:ring-[#365314] focus:border-transparent"
                    >
                      <option value="">When to start?</option>
                      <option>ASAP</option>
                      <option>1–3 months</option>
                      <option>3–6 months</option>
                      <option>Planning ahead (6+ months)</option>
                    </select>
                  </div>
                </div>

                {/* Services checkboxes */}
                <div className="mb-4">
                  <label className="font-lato text-sm font-700 text-gray-700 block mb-2">Interested In (select all that apply)</label>
                  <div className="grid grid-cols-2 gap-2">
                    {serviceOptions.map((service) => (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        className={`text-left px-3 py-2 rounded-lg text-xs font-lato border transition-all duration-200 ${
                          form.services.includes(service)
                            ? "bg-[#365314] text-white border-[#365314]"
                            : "bg-[#faf8f4] text-gray-600 border-[#D4C5A9]/50 hover:border-[#365314]"
                        }`}
                      >
                        {form.services.includes(service) ? "✓ " : ""}
                        {service}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="font-lato text-sm font-700 text-gray-700 block mb-1.5">Tell Us About Your Vision</label>
                  <textarea
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your dream garden, any specific features you want, style preferences..."
                    className="w-full px-4 py-3 rounded-xl border border-[#D4C5A9]/60 font-lato text-sm focus:outline-none focus:ring-2 focus:ring-[#365314] focus:border-transparent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#365314] hover:bg-[#4a7c1f] text-white py-4 rounded-full font-lato font-700 text-base tracking-wide transition-all duration-200 hover:scale-[1.02] shadow-lg"
                >
                  🌿 Book My Free Consultation
                </button>
                <p className="font-lato text-gray-400 text-xs text-center mt-3">
                  We respond within 24 hours · No pressure, no obligation
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
