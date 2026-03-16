"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Eleanor Vance",
    role: "Architectural Director",
    location: "London",
    rating: 5,
    text: "Innovation Texture brought an unprecedented level of sophistication to our flagship boutique. The metallic venetian plaster perfectly captured the brand's luxury ethos. Flawless execution.",
  },
  {
    name: "Marcus Thorne",
    role: "Hotelier",
    location: "Dubai",
    rating: 5,
    text: "We commissioned 120 suites. The consistency and sheer quality of the finish across such a massive scale was astonishing. It has fundamentally elevated the guest experience.",
  },
  {
    name: "Sophia Chen",
    role: "Private Residence",
    location: "New York",
    rating: 5,
    text: "The custom 3D relief they designed for my living space is nothing short of structural poetry. It catches the morning light beautifully. True master artisans.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" className="py-32 px-6 bg-[#050505] relative overflow-hidden border-t border-white/5">
      
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-[1px] bg-gradient-to-l from-[#d4af37] to-transparent opacity-50" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#d4af37] font-semibold mb-6 block">
            Endorsements
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-[#f5f5f5] font-light" style={{ fontFamily: "var(--font-heading)" }}>
            Words of <span className="italic font-bold text-[#d4af37]">Acclaim</span>
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(10px)", y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#0a0a0a] border border-white/10 p-10 md:p-16 relative hover-glow"
            >
              <Quote className="absolute top-8 left-8 text-[#d4af37]/10" size={80} strokeWidth={1} />
              
              <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center md:items-start text-center md:text-left">
                
                {/* Text Content */}
                <div className="flex-1">
                  <div className="flex justify-center md:justify-start gap-1 mb-8">
                    {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                      <Star key={i} size={16} fill="#d4af37" color="#d4af37" />
                    ))}
                  </div>

                  <blockquote className="text-[#f5f5f5] text-xl md:text-3xl leading-relaxed mb-10 font-light" style={{ fontFamily: "var(--font-heading)" }}>
                    "{testimonials[current].text}"
                  </blockquote>

                  <div>
                    <p className="font-bold text-[#d4af37] text-lg uppercase tracking-widest text-[10px]">
                      {testimonials[current].name}
                    </p>
                    <p className="text-[#a3a3a3] text-xs uppercase tracking-[0.2em] mt-2">
                      {testimonials[current].role} <span className="text-white/20 mx-2">|</span> {testimonials[current].location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Minimalist Controls */}
          <div className="flex items-center justify-center gap-8 mt-16">
            <button
              onClick={prev}
              className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-[#a3a3a3] hover:text-[#d4af37] transition-colors"
            >
              <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Prev
            </button>
            
            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-[1px] transition-all duration-500 ${i === current ? 'w-12 bg-[#d4af37]' : 'w-6 bg-white/20 hover:bg-white/50'}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-[#a3a3a3] hover:text-[#d4af37] transition-colors"
            >
              Next
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
