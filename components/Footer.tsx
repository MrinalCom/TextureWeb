"use client";

import { motion } from "framer-motion";
import { ArrowUp, Instagram, Linkedin, Twitter } from "lucide-react";

const navLinks = [
  { label: "Studio", href: "#home" },
  { label: "Vision", href: "#about" },
  { label: "Curations", href: "#gallery" },
  { label: "Expertise", href: "#services" },
];

const social = [
  { icon: <Instagram size={18} />, href: "#" },
  { icon: <Linkedin size={18} />, href: "#" },
  { icon: <Twitter size={18} />, href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-[#a3a3a3] border-t border-white/5 relative overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none transform translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-24 items-start">
          
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-[#f5f5f5]" style={{ fontFamily: "var(--font-heading)" }}>
              INNOVATION<span className="text-[#d4af37] font-light">TEXTURE</span>
            </h3>
            <p className="text-sm leading-relaxed font-light">
              Elevating architectural landscapes through premium artisanal wall textures since 2013.
            </p>
            <div className="flex gap-4 pt-4">
              {social.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-10 h-10 rounded-none border border-white/10 flex items-center justify-center text-[#a3a3a3] hover:border-[#d4af37] hover:text-[#d4af37] transition-all bg-[#0a0a0a] group"
                >
                  <div className="group-hover:scale-110 transition-transform">
                    {s.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-6 lg:pl-12">
            <h4 className="text-[#f5f5f5] font-bold text-[10px] uppercase tracking-[0.3em]">Directory</h4>
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm font-light hover:text-[#d4af37] transition-colors relative inline-block group">
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-6">
            <h4 className="text-[#f5f5f5] font-bold text-[10px] uppercase tracking-[0.3em]">Legal</h4>
            <ul className="flex flex-col gap-4">
              {["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"].map((s) => (
                <li key={s}>
                  <a href="#" className="text-sm font-light hover:text-[#d4af37] transition-colors relative inline-block group">
                    {s}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-[#f5f5f5] font-bold text-[10px] uppercase tracking-[0.3em]">The Journal</h4>
            <p className="text-sm font-light leading-relaxed">
              Subscribe to receive insights on material innovation and exclusive project reveals.
            </p>
            <div className="relative mt-4">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-white/20 py-3 pr-10 text-sm focus:border-[#d4af37] outline-none transition-colors"
              />
              <button 
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[#a3a3a3] hover:text-[#d4af37] transition-colors"
                aria-label="Subscribe"
              >
                <ArrowUp size={16} className="rotate-45" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] font-medium">
            © {new Date().getFullYear()} Innovation Texture <span className="text-white/20 mx-2">|</span> All Rights Reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] font-medium hover:text-[#d4af37] transition-colors"
          >
            Ascend
            <div className="w-8 h-8 flex items-center justify-center border border-white/10 group-hover:border-[#d4af37] transition-colors bg-[#0a0a0a]">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
