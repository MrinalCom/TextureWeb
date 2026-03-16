"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const letterAnimation = {
    hidden: { y: 100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { ease: [0.215, 0.61, 0.355, 1] as any, duration: 1 } 
    }
  };

  const title = "Innovating".split("");
  const subtitle = "Textures".split("");

  return (
    <section ref={ref} id="home" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Dynamic Background */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y: bgY, scale: 1.1, opacity }}
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1574635955776-3f1bb31c9ddc?w=1920&q=85&auto=format&fit=crop')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.4) contrast(1.2) grayscale(0.5)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/80" />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ y: textY, opacity }}
        className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-8 overflow-hidden rounded-full border border-[#d4af37]/30 bg-[#141414]/50 backdrop-blur-md px-6 py-2"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#d4af37] font-semibold">
            The Pinnacle of Architectural Finishes
          </span>
        </motion.div>

        {/* Staggered Animated Title */}
        <h1 className="flex flex-wrap justify-center overflow-hidden text-5xl md:text-7xl lg:text-[7rem] font-bold leading-[0.9] text-[#f5f5f5]" style={{ fontFamily: "var(--font-heading)" }}>
          <motion.div 
            initial="hidden" 
            animate="visible" 
            transition={{ staggerChildren: 0.05 }}
            className="flex mr-4 md:mr-6"
          >
            {title.map((char, index) => (
              <motion.span key={index} variants={letterAnimation}>
                {char}
              </motion.span>
            ))}
          </motion.div>
          <motion.div 
            initial="hidden" 
            animate="visible" 
            transition={{ staggerChildren: 0.05, delayChildren: 0.3 }}
            className="flex text-[#d4af37]"
          >
            {subtitle.map((char, index) => (
              <motion.span key={index} variants={letterAnimation}>
                {char}
              </motion.span>
            ))}
          </motion.div>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
          className="mt-10 max-w-2xl text-sm md:text-base tracking-widest leading-relaxed text-[#a3a3a3] font-light uppercase"
        >
          Redefining spaces through masterfully crafted wall textures. <br className="hidden md:block"/> Elevating interiors to works of art since 2013.
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-[#a3a3a3]">Discover</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-[#d4af37] to-transparent"
        />
      </motion.div>
    </section>
  );
}
