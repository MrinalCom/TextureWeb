"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Curation",
    description: "An intensive consultation where we dissect your aesthetic vision. We analyze the architecture, lighting, and materiality of your space to propose bespoke texture directions.",
  },
  {
    number: "02",
    title: "Sensory Prototyping",
    description: "We don't just show; we touch. Physical motif boards and custom 3D renderings are presented for approval, ensuring the tactile experience matches the visual promise.",
  },
  {
    number: "03",
    title: "Artisanal Execution",
    description: "Master craftsmen commence the installation. Using centuries-old techniques fused with modern polymers, the application is rigorous, clean, and meticulously detailed.",
  },
  {
    number: "04",
    title: "The Unveiling",
    description: "A final walkthrough of the transformed space. Every millimeter is inspected for perfection. The project is handed over alongside a comprehensive care guide and a 5-year guarantee.",
  },
];

export default function Process() {
  const containerRef = useRef(null);
  
  // Track scroll progress through the entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section id="process" ref={containerRef} className="py-32 px-6 bg-[#0a0a0a] relative">
      
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#d4af37] font-semibold mb-6 block">
            The Methodology
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-[#f5f5f5] font-light" style={{ fontFamily: "var(--font-heading)" }}>
            Our <span className="italic font-bold text-[#d4af37]">Process</span>
          </h2>
          <div className="w-16 h-[1px] bg-[#d4af37]/50 mx-auto mt-8" />
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Static Background Line */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 md:-translate-x-1/2" />
          
          {/* Animated Scroll Line */}
          <motion.div 
            className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[1px] bg-[#d4af37] md:-translate-x-1/2 origin-top" 
            style={{ scaleY: scrollYProgress }}
          />

          <div className="flex flex-col gap-16 md:gap-24 relative z-10">
            {steps.map((step, i) => (
              <ProcessStep key={step.number} index={i} step={step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Sub-component for individual steps to handle intersection logic cleanly
function ProcessStep({ step, index }: { step: any, index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "center center"]
  });

  // Scale the knot as the user scrolls past it
  const scale = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className={`relative flex items-center md:justify-between w-full`}>
      
      {/* Mobile Layout (Left Aligned) vs Desktop Layout (Alternating) */}
      
      {/* Container for content - responsive positioning */}
      <div className={`w-full md:w-[45%] pl-24 md:pl-0 ${isEven ? 'md:text-right' : 'md:text-left md:ml-auto'}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          className="group"
        >
          <span className="text-[#d4af37] text-5xl md:text-7xl font-bold opacity-20 block mb-2 transition-opacity duration-300 group-hover:opacity-40" style={{ fontFamily: "var(--font-heading)" }}>
            {step.number}
          </span>
          <h3 className="text-xl md:text-2xl text-[#f5f5f5] mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            {step.title}
          </h3>
          <p className="text-[#a3a3a3] text-sm md:text-base font-light leading-relaxed tracking-wide">
            {step.description}
          </p>
        </motion.div>
      </div>

      {/* Center Animated Node */}
      <motion.div 
        style={{ scale, opacity }}
        className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-[#0a0a0a] border-2 border-[#d4af37] flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.3)] z-20"
      >
        <div className="w-3 h-3 rounded-full bg-[#d4af37]" />
      </motion.div>
    </div>
  );
}
