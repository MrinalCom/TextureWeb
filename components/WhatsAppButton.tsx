"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-10 right-8 z-[100] w-14 h-14 bg-[#141414] border border-[#d4af37]/50 rounded-none flex items-center justify-center text-[#d4af37] shadow-[0_0_30px_rgba(212,175,55,0.2)] hover:bg-[#d4af37] hover:text-black transition-colors duration-300 group"
      aria-label="Direct Inquiry on WhatsApp"
    >
      {/* Expanding Ripple Effect */}
      <span className="absolute inset-0 border border-[#d4af37] w-full h-full scale-100 opacity-100 group-hover:animate-ping opacity-0" />
      
      <MessageCircle size={24} />
    </motion.a>
  );
}
