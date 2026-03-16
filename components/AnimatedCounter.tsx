"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Props {
  target: number;
  inView: boolean;
  suffix?: string;
  duration?: number;
}

export default function AnimatedCounter({ target, inView, suffix = "+", duration = 1.8 }: Props) {
  const [count, setCount] = useState(0);
  const animRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const durationMs = duration * 1000;
    const step = Math.ceil(target / (durationMs / 16));

    const tick = () => {
      start += step;
      if (start >= target) {
        setCount(target);
      } else {
        setCount(start);
        animRef.current = setTimeout(tick, 16);
      }
    };
    tick();

    return () => {
      if (animRef.current) clearTimeout(animRef.current);
    };
  }, [inView, target, duration]);

  return (
    <motion.p
      className="text-3xl font-bold text-[#f5f5f5]"
      style={{ fontFamily: "var(--font-heading)" }}
    >
      {count.toLocaleString()}
      <span className="text-[#d4af37]">{suffix}</span>
    </motion.p>
  );
}
