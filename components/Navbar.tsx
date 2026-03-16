"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";

const navLinks = [
  { label: "Studio", href: "#home" },
  { label: "Vision", href: "#about" },
  { label: "Curations", href: "#gallery" },
  { label: "Expertise", href: "#services" },
  { label: "Praises", href: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${
        scrolled
          ? "py-4 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl"
          : "py-8 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand */}
        <motion.a 
          href="#home" 
          className="relative z-[110] flex items-center gap-2 group"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Sparkles className="text-[#d4af37] group-hover:rotate-12 transition-transform duration-500" size={20} />
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-[#f5f5f5]" style={{ fontFamily: "var(--font-heading)" }}>
            INNOVATION<span className="text-[#d4af37] font-light">TEXTURE</span>
          </h2>
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="text-xs font-medium tracking-[0.2em] uppercase text-[#a3a3a3] hover:text-[#d4af37] transition-all relative group"
            >
              {link.label}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
          
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="px-8 py-3 relative group overflow-hidden border border-[#d4af37]/30 rounded-none bg-[#141414]/50"
          >
            <div className="absolute inset-0 w-0 bg-[#d4af37] transition-all duration-500 ease-out group-hover:w-full" />
            <span className="relative text-xs font-bold tracking-[0.2em] uppercase text-[#d4af37] group-hover:text-black transition-colors duration-500">
              Initiate Project
            </span>
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden relative z-[110] p-2 text-[#f5f5f5]"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "tween", duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 h-screen w-full bg-[#0a0a0a] z-[105] flex flex-col items-center justify-center gap-8"
          >
            {/* Ambient Background Glow in mobile menu */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#d4af37]/10 blur-[100px] rounded-full pointer-events-none" />

            {navLinks.map((link, i) => (
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenu(false)}
                className="text-[#f5f5f5] text-4xl font-light tracking-widest uppercase hover:text-[#d4af37] transition-colors"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {link.label}
              </motion.a>
            ))}
            
            <motion.a
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              href="#contact"
              onClick={() => setMobileMenu(false)}
              className="mt-8 px-12 py-4 border border-[#d4af37] text-xs font-bold tracking-[0.2em] uppercase text-[#d4af37]"
            >
              Initiate Project
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
