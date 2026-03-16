"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Layers, Sun, Gem, Building2, ArrowRight } from "lucide-react";

const services = [
  {
    icon: <Gem size={28} />,
    title: "Interior Textures",
    description:
      "Transform flat surfaces into tactile experiences. From Venetian plaster to minimalist microcement, our interior finishes redefine luxury living.",
    features: ["Venetian Plaster", "Microcement", "Pearlescent Coats"],
  },
  {
    icon: <Sun size={28} />,
    title: "Exterior Fortification",
    description:
      "Weather-resistant architectural coatings that protect your investment while delivering unparalleled curb appeal and endurance.",
    features: ["Acrylic Textures", "Polymer Renders", "Roughcast"],
  },
  {
    icon: <Layers size={28} />,
    title: "Bespoke Artistry",
    description:
      "Commission unique wall sculptures and 3D relief patterns. Work directly with our master artisans to realize your exact creative vision.",
    features: ["3D Reliefs", "Custom Murals", "Brand Motifs"],
  },
  {
    icon: <Building2 size={28} />,
    title: "Commercial Scale",
    description:
      "High-volume, impeccable quality finishes for hospitality, retail, and corporate environments. Delivered on schedule, every time.",
    features: ["Hotels", "Corporate HQs", "High-End Retail"],
  },
];

export default function Services() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section id="services" ref={ref} className="py-32 px-6 bg-[#050505] relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `linear-gradient(#f5f5f5 1px, transparent 1px), linear-gradient(90deg, #f5f5f5 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          style={{ y: titleY, opacity }}
          className="flex flex-col md:flex-row justify-between items-end gap-8 mb-24 border-b border-white/10 pb-12"
        >
          <div className="max-w-xl">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#d4af37] font-semibold mb-6 block">
              Our Expertise
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-[#f5f5f5] font-light leading-none" style={{ fontFamily: "var(--font-heading)" }}>
              Curated <span className="font-bold italic text-[#d4af37]">Services</span>
            </h2>
          </div>
          <p className="text-[#a3a3a3] text-sm md:text-base font-light tracking-wide max-w-sm md:text-right">
            Comprehensive architectural finishing solutions tailored for visionary design professionals and private clients.
          </p>
        </motion.div>

        {/* Services Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: "easeOut" }}
              className="group relative h-full bg-[#0a0a0a] border border-white/5 p-8 hover-glow overflow-hidden flex flex-col"
            >
              {/* Animated Background Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-[#d4af37] scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
              
              <div className="w-16 h-16 rounded-full bg-[#141414] border border-[#d4af37]/20 flex items-center justify-center text-[#d4af37] mb-8 group-hover:-translate-y-2 transition-transform duration-500">
                {service.icon}
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-[#f5f5f5] mb-4 group-hover:text-[#d4af37] transition-colors duration-500" style={{ fontFamily: "var(--font-heading)" }}>
                {service.title}
              </h3>
              
              <p className="text-[#a3a3a3] text-sm font-light leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>

              <div className="flex flex-col gap-3 mt-auto">
                {service.features.map((f, idx) => (
                  <div key={f} className="flex items-center gap-3 text-xs tracking-widest uppercase text-[#f5f5f5]/60 font-medium">
                    <span className="w-1.5 h-1.5 bg-[#d4af37]/50 rounded-full" />
                    {f}
                  </div>
                ))}
              </div>

              {/* Hover Arrow Reveal */}
              <div className="absolute bottom-8 right-8 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-[#d4af37]">
                <ArrowRight size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
