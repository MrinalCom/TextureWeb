"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { TextureItem } from "@/lib/textures";

interface Props {
  item: TextureItem;
  onClose: () => void;
}

export default function GalleryModal({ item, onClose }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-[#0a0a0a] border border-white/10 w-full max-w-5xl max-h-[90vh] overflow-y-auto overflow-x-hidden relative flex flex-col md:flex-row group"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#0a0a0a]/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-[#f5f5f5] hover:text-[#d4af37] hover:border-[#d4af37] transition-all"
        >
          <X size={20} />
        </button>

        {/* Image Section */}
        <div className="md:w-3/5 h-[40vh] md:h-auto relative">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0a0a0a] to-transparent md:bg-none" />
          <div className="hidden md:block absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#0a0a0a] to-transparent" />
        </div>

        {/* Content Section */}
        <div className="md:w-2/5 p-8 md:p-12 flex flex-col justify-center relative -mt-8 md:mt-0 z-10">
          <span className="text-[10px] tracking-[0.3em] font-bold uppercase text-[#d4af37] mb-4">
            {item.category}
          </span>
          <h3 className="text-3xl md:text-4xl text-[#f5f5f5] mb-6 font-light" style={{ fontFamily: "var(--font-heading)" }}>
            {item.name}
          </h3>
          <p className="text-[#a3a3a3] text-sm leading-relaxed mb-10 font-light">
            {item.description}
          </p>

          <div>
            <h4 className="text-[10px] tracking-[0.2em] font-bold uppercase text-[#f5f5f5] mb-4">
              Recommended Applications
            </h4>
            <div className="flex flex-wrap gap-2">
              {item.useCases.map((use: string, i: number) => (
                <span
                  key={i}
                  className="px-4 py-1.5 border border-white/10 text-[10px] uppercase tracking-widest text-[#a3a3a3]"
                >
                  {use}
                </span>
              ))}
            </div>
          </div>
          
          <a
            href="#contact"
            onClick={onClose}
            className="mt-12 inline-block px-8 py-3 border border-[#d4af37]/30 text-[10px] tracking-[0.2em] font-bold uppercase text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-colors duration-300 text-center"
          >
            Commission This Finish
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
