"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus } from "lucide-react";
import { defaultTextures, type TextureItem } from "@/lib/textures";
import GalleryModal from "./GalleryModal";
import AddDesignForm from "./AddDesignForm";

const categories = ["All", "Premium Interior", "Minimalist", "Natural Stone", "Industrial", "Luxury", "Exterior", "Eco-Friendly"];

export default function Gallery() {
  const [textures, setTextures] = useState<TextureItem[]>(defaultTextures);
  const [selected, setSelected] = useState<TextureItem | null>(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showAdmin, setShowAdmin] = useState(false);

  const filtered = textures.filter((t) => {
    const matchCat = filter === "All" || t.category === filter;
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || 
                       t.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="gallery" className="py-32 px-6 bg-[#0a0a0a] overflow-hidden border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-20"
        >
          <div className="max-w-xl">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#d4af37] font-semibold mb-6 block">
              The Archive
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl text-[#f5f5f5] font-light leading-[1.1]" style={{ fontFamily: "var(--font-heading)" }}>
              Curated <br className="hidden md:block lg:hidden" />
              <span className="font-bold italic text-[#d4af37]">Collections</span>
            </h2>
          </div>
          <div className="w-full md:w-auto flex flex-col items-start md:items-end gap-8 bg-black/20 p-6 rounded-xl border border-white/5 backdrop-blur-md">
            <p className="text-[#a3a3a3] text-sm md:text-base font-light tracking-wide max-w-sm text-left md:text-right">
              Filter through our archive of masterful textural creations.
            </p>
            {/* Search */}
            <div className="relative w-full md:w-80 h-12">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a3a3a3]" />
              <input
                type="text"
                placeholder="Search archive..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-full pl-12 pr-4 bg-[#141414] border border-white/10 text-sm text-[#f5f5f5] focus:ring-1 focus:ring-[#d4af37] outline-none rounded-none"
              />
            </div>
          </div>
        </motion.div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-16 items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  filter === cat
                    ? "bg-[#d4af37] text-black font-bold"
                    : "bg-transparent text-[#a3a3a3] border border-white/10 hover:border-[#d4af37]/50 hover:text-[#f5f5f5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <button 
            onClick={() => setShowAdmin(!showAdmin)}
            className="p-2 border border-white/10 text-[#a3a3a3] hover:text-[#d4af37] hover:border-[#d4af37]/50 transition-all bg-[#141414]"
            title="Admin Panel"
          >
            <Plus size={20} className={`transition-transform duration-300 ${showAdmin ? 'rotate-45' : ''}`} />
          </button>
        </div>

        {/* Admin Form */}
        <AnimatePresence>
          {showAdmin && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-16"
            >
              <AddDesignForm onAdd={(item) => {
                setTextures((prev) => [item, ...prev]);
                setShowAdmin(false);
              }} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Masonry Grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="break-inside-avoid group cursor-none" // custom cursor idea removed for stability, using cursor-pointer instead below
                onClick={() => setSelected(item)}
              >
                <div className="relative overflow-hidden bg-[#141414] border border-white/5 cursor-pointer">
                  {/* Image wrapper for hover scale */}
                  <div className="overflow-hidden reveal-img">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full object-cover aspect-auto"
                      loading="lazy"
                    />
                  </div>
                  
                  {/* Content overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-[#d4af37] mb-2 block">
                      {item.category}
                    </span>
                    <h3 className="text-xl text-[#f5f5f5]" style={{ fontFamily: "var(--font-heading)" }}>
                      {item.name}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-32 border border-white/10 bg-[#141414]">
            <p className="text-[#a3a3a3] font-light lowercase tracking-widest text-sm">no textures found in archive.</p>
          </div>
        )}
      </div>

      {selected && (
        <GalleryModal item={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
