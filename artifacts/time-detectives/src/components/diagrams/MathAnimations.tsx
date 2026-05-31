import React from "react";
import { motion } from "framer-motion";

export const MathAnimations = {
  Symmetry: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
      <motion.g
        initial={{ scaleX: 1 }}
        animate={{ scaleX: [-1, 1, -1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <path d="M50 10 L20 50 L50 90 Z" fill="currentColor" opacity="0.5" />
      </motion.g>
      <path d="M50 10 L80 50 L50 90 Z" fill="currentColor" opacity="0.8" />
      <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
    </svg>
  ),
  Tessellation: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-secondary">
      <motion.g
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <rect x="25" y="25" width="25" height="25" fill="currentColor" opacity="0.4" />
        <rect x="50" y="50" width="25" height="25" fill="currentColor" opacity="0.4" />
        <rect x="50" y="25" width="25" height="25" fill="currentColor" opacity="0.8" />
        <rect x="25" y="50" width="25" height="25" fill="currentColor" opacity="0.8" />
      </motion.g>
    </svg>
  ),
  Measurement: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-accent">
      <path d="M20 50 A30 30 0 0 1 80 50 A30 30 0 0 1 20 50" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <motion.g
        initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      >
        <g stroke="currentColor" strokeWidth="1" opacity="0.8">
          <line x1="10" y1="20" x2="90" y2="20" />
          <line x1="10" y1="40" x2="90" y2="40" />
          <line x1="10" y1="60" x2="90" y2="60" />
          <line x1="10" y1="80" x2="90" y2="80" />
          
          <line x1="20" y1="10" x2="20" y2="90" />
          <line x1="40" y1="10" x2="40" y2="90" />
          <line x1="60" y1="10" x2="60" y2="90" />
          <line x1="80" y1="10" x2="80" y2="90" />
        </g>
      </motion.g>
    </svg>
  ),
  Proportion: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
      <motion.g
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M50 50 M50 40 A10 10 0 0 1 60 50 A20 20 0 0 1 40 70 A30 30 0 0 1 10 40 A50 50 0 0 1 60 -10" fill="none" stroke="currentColor" strokeWidth="2" />
      </motion.g>
      <rect x="40" y="40" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <rect x="50" y="40" width="10" height="20" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <rect x="40" y="50" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    </svg>
  )
};