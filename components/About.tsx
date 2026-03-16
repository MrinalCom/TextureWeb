"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Sparkles, Award, Palette } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { label: "Bespoke Projects", value: 450, icon: <Palette size={20} /> },
  { label: "Elite Clients", value: 320, icon: <Award size={20} /> },
  { label: "Artisan Awards", value: 24, icon: <Sparkles size={20} /> },
  { label: "Years Mastery", value: 11, icon: <Shield size={20} /> },
];

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" ref={containerRef} className="pt-32 pb-48 px-6 bg-[#0a0a0a] relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#d4af37]/5 rounded-full blur-[120px] pointer-events-none transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-[100px] pointer-events-none transform -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-24 flex flex-col items-center"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#d4af37] font-semibold mb-6 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-[#d4af37]/50" />
            The Vision
            <span className="w-8 h-[1px] bg-[#d4af37]/50" />
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-[#f5f5f5] font-bold" style={{ fontFamily: "var(--font-heading)" }}>
            Where Walls Become <span className="italic font-light text-[#d4af37]">Masterpieces</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Left: Imagery */}
          <div className="lg:col-span-5 relative h-[600px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 w-full h-[90%] rounded-[2rem] overflow-hidden border border-white/10 z-10"
            >
              <motion.img
                style={{ y: imageY }}
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=85&auto=format&fit=crop"
                alt="Venetian Plaster Application"
                className="w-full h-[120%] object-cover object-center grayscale-[30%] -mt-[10%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
            </motion.div>

            {/* Floating Element */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -bottom-8 right-0 lg:-right-8 z-20 glass-panel p-8 rounded-2xl w-[90%] sm:w-80 shadow-2xl border border-white/10"
            >
              <p className="text-[#d4af37] text-sm md:text-base uppercase tracking-widest font-bold mb-3">Signature Finish</p>
              <div className="w-16 h-[2px] bg-[#d4af37] mb-5 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ delay: 1, duration: 2, ease: "easeInOut" }}
                  className="h-full bg-[#d4af37]"
                />
              </div>
              <p className="text-[#a3a3a3] text-xs leading-relaxed italic">"Perfection is not just our standard, it's our signature."</p>
            </motion.div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-6 lg:col-start-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="space-y-8"
            >
              <h3 className="text-2xl md:text-3xl text-[#f5f5f5] font-light leading-snug" style={{ fontFamily: "var(--font-heading)" }}>
                Elevating spaces through an alchemy of traditional craftsmanship and modern materiality.
              </h3>
              
              <div className="space-y-6 text-[#a3a3a3] text-sm md:text-base font-light leading-relaxed tracking-wide">
                <p>
                  Since our inception, Innovation Texture has collaborated with visionary architects and discerning homeowners to create interiors that command attention. We reject the mundane, treating every surface as an opportunity for artistic expression.
                </p>
                <p>
                  Using sustainably sourced European plasters, metallic glazes, and bespoke compounds, our artisans meticulously hand-craft textures ranging from brutalist concrete to ethereal pearlescent linens.
                </p>
              </div>

              {/* Minimalist Stats */}
              <div className="grid grid-cols-2 gap-8 pt-8 mt-8 border-t border-white/10">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.1), duration: 0.8 }}
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-3 text-[#d4af37]">
                      {stat.icon}
                      <AnimatedCounter target={stat.value} inView={true} duration={2.5} />
                    </div>
                    <p className="text-[#a3a3a3] text-[10px] uppercase tracking-[0.2em] font-medium pl-8">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
