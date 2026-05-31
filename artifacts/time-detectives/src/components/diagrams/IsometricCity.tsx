import React from "react";
import { motion } from "framer-motion";

export function IsometricCity() {
  return (
    <div className="w-full h-full relative flex items-center justify-center bg-[#0a0f18] border border-[#14B8A6]/20 overflow-hidden">
      <svg viewBox="0 0 800 600" className="w-full h-full">
        <defs>
          <linearGradient id="waterGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0D9488" />
            <stop offset="100%" stopColor="#0F766E" />
          </linearGradient>
          <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="scale(1, 0.5) rotate(45)">
            <path d="M40 0 L0 0 L0 40" fill="none" stroke="#C48050" strokeWidth="0.5" strokeOpacity="0.3" />
          </pattern>
        </defs>

        <g transform="translate(400, 150) scale(1, 0.5) rotate(45)">
          {/* Base Grid */}
          <rect x="-300" y="-300" width="600" height="600" fill="url(#gridPattern)" />
          
          {/* Main River */}
          <motion.path 
            d="M-300 -50 L300 -50 L300 50 L-300 50 Z" 
            fill="url(#waterGrad)" 
            opacity="0.8"
          />
          
          {/* Canals branching off */}
          <motion.path 
            d="M-100 50 L-100 250 L-60 250 L-60 50 Z" 
            fill="url(#waterGrad)" 
            opacity="0.7"
          />
          <motion.path 
            d="M100 50 L100 250 L140 250 L140 50 Z" 
            fill="url(#waterGrad)" 
            opacity="0.7"
          />

          {/* Animated Water Flow */}
          <motion.g
            animate={{ x: [0, 40], y: [0, 40] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <line x1="-300" y1="0" x2="300" y2="0" stroke="white" strokeWidth="2" strokeDasharray="10 30" opacity="0.3" />
            <line x1="-80" y1="50" x2="-80" y2="250" stroke="white" strokeWidth="2" strokeDasharray="10 30" opacity="0.3" />
            <line x1="120" y1="50" x2="120" y2="250" stroke="white" strokeWidth="2" strokeDasharray="10 30" opacity="0.3" />
          </motion.g>

          {/* Fields */}
          <rect x="-250" y="100" width="100" height="100" fill="#C48050" opacity="0.4" stroke="#C48050" strokeWidth="2" />
          <rect x="-250" y="220" width="100" height="60" fill="#C48050" opacity="0.5" stroke="#C48050" strokeWidth="2" />
          <rect x="180" y="100" width="100" height="150" fill="#C48050" opacity="0.4" stroke="#C48050" strokeWidth="2" />

          {/* Central Ziggurat Structure (Layers) */}
          <g transform="translate(0, -150)">
            <rect x="-60" y="-60" width="120" height="120" fill="#8B4513" stroke="#C48050" strokeWidth="1" />
            <rect x="-45" y="-45" width="90" height="90" fill="#A0522D" stroke="#C48050" strokeWidth="1" />
            <rect x="-30" y="-30" width="60" height="60" fill="#CD853F" stroke="#C48050" strokeWidth="1" />
            <rect x="-15" y="-15" width="30" height="30" fill="#D2691E" stroke="#C48050" strokeWidth="1" />
          </g>

          {/* City Walls */}
          <path d="M-200 -200 L200 -200 L200 -100 L-200 -100 Z" fill="none" stroke="#C48050" strokeWidth="4" />
          
          {/* Storage Buildings */}
          <rect x="50" y="-180" width="40" height="60" fill="#8B4513" opacity="0.8" />
          <rect x="110" y="-180" width="40" height="60" fill="#8B4513" opacity="0.8" />
          
          {/* Record Tablet Area */}
          <rect x="-180" y="-180" width="80" height="60" fill="#D2B48C" opacity="0.8" />
          <g transform="translate(-160, -160)">
            <line x1="0" y1="0" x2="40" y2="0" stroke="#8B4513" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="0" y1="10" x2="30" y2="10" stroke="#8B4513" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="0" y1="20" x2="40" y2="20" stroke="#8B4513" strokeWidth="2" strokeDasharray="4 4" />
          </g>
        </g>
      </svg>
      <div className="absolute bottom-4 left-4 font-serif text-[#14B8A6] text-sm tracking-widest uppercase">
        Mesopotamian City Model
      </div>
    </div>
  );
}