import React from "react";
import { motion } from "framer-motion";
import { GeometricDivider } from "@/components/ui/svg-icons";

const motifs = {
  mesopotamia: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full opacity-30 group-hover:opacity-100 transition-opacity duration-500">
      <motion.g 
        initial={{ y: 0 }}
        animate={{ y: [-2, 2, -2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M20 20 L40 20 L30 40 Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M60 20 L80 20 L70 40 Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M40 50 L60 50 L50 70 Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M20 80 L80 80 M20 90 L80 90" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" />
      </motion.g>
    </svg>
  ),
  egypt: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full opacity-30 group-hover:opacity-100 transition-opacity duration-500">
      <motion.g
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      >
        <path d="M50 10 L90 80 L10 80 Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="50" cy="40" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M50 30 L50 50 M40 40 L60 40" stroke="currentColor" strokeWidth="1.5" />
      </motion.g>
    </svg>
  ),
  maya: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full opacity-30 group-hover:opacity-100 transition-opacity duration-500">
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M50 20 L50 80 M20 50 L80 50" stroke="currentColor" strokeWidth="1" />
        <rect x="45" y="45" width="10" height="10" fill="currentColor" transform="rotate(45 50 50)" />
      </motion.g>
    </svg>
  ),
  rome: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full opacity-30 group-hover:opacity-100 transition-opacity duration-500">
      <motion.g
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
      >
        <path d="M20 90 L20 50 A30 30 0 0 1 80 50 L80 90" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M30 90 L30 50 A20 20 0 0 1 70 50 L70 90" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="45" y="15" width="10" height="15" fill="currentColor" />
      </motion.g>
    </svg>
  ),
  inca: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full opacity-30 group-hover:opacity-100 transition-opacity duration-500">
      <motion.g
        initial={{ x: -2 }}
        animate={{ x: 2 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
      >
        <path d="M10 90 L10 70 L30 70 L30 50 L50 50 L50 30 L70 30 L70 10 L90 10 L90 90 Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M40 90 L40 60 M60 90 L60 40 M80 90 L80 20" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="40" cy="70" r="3" fill="currentColor" />
        <circle cx="60" cy="50" r="3" fill="currentColor" />
        <circle cx="80" cy="30" r="3" fill="currentColor" />
      </motion.g>
    </svg>
  ),
  greece: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full opacity-30 group-hover:opacity-100 transition-opacity duration-500">
      <motion.g
        initial={{ rotate: -5 }}
        animate={{ rotate: 5 }}
        transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      >
        <path d="M10 10 L90 10 L90 60 L10 60 Z" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M60 10 L60 60" stroke="currentColor" strokeWidth="1" />
        <path d="M60 40 L90 40" stroke="currentColor" strokeWidth="1" />
        <path d="M78 40 L78 60" stroke="currentColor" strokeWidth="1" />
        <path d="M10 60 A50 50 0 0 0 60 10" fill="none" stroke="currentColor" strokeWidth="2" />
      </motion.g>
    </svg>
  ),
  islamic: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full opacity-30 group-hover:opacity-100 transition-opacity duration-500">
      <motion.g
        animate={{ rotate: 45 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "50% 50%" }}
      >
        <rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(45 50 50)" />
        <circle cx="50" cy="50" r="10" fill="currentColor" />
      </motion.g>
    </svg>
  ),
};

const civs = [
  { id: "mesopotamia", name: "Mesopotamia", subtitle: "Irrigation cities & early writing", mystery: "How did people manage water, crops, and records?", color: "text-[#C48050]", border: "border-[#C48050]" },
  { id: "egypt", name: "Egypt", subtitle: "Monumental building & Nile calendars", mystery: "How did people measure land, time, and stone?", color: "text-[#D4AF37]", border: "border-[#D4AF37]" },
  { id: "maya", name: "Maya", subtitle: "Calendar systems & astronomical planning", mystery: "How did people track cycles of time?", color: "text-[#00A86B]", border: "border-[#00A86B]" },
  { id: "rome", name: "Rome", subtitle: "Roads, arches, & aqueducts", mystery: "How did people move water and connect cities?", color: "text-[#E2725B]", border: "border-[#E2725B]" },
  { id: "inca", name: "Inca", subtitle: "Roads, terraces, & quipu records", mystery: "How did people organize an empire without writing?", color: "text-[#6A0DAD]", border: "border-[#6A0DAD]" },
  { id: "greece", name: "Greece", subtitle: "Theater, proportion, & civic space", mystery: "How did design shape public life?", color: "text-[#B0C4DE]", border: "border-[#B0C4DE]" },
  { id: "islamic", name: "Islamic Golden Age", subtitle: "Astrolabes, geometry, navigation", mystery: "How did people map the heavens and world?", color: "text-[#0047AB]", border: "border-[#0047AB]" }
];

export default function Civilizations() {
  return (
    <section className="py-24 px-6 relative z-10 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">The Seven Mysteries</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Seven weeks. Seven civilizations. Seven mysteries to solve through engineering and design.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {civs.map((civ, i) => (
            <motion.div 
              key={civ.id}
              className={`group relative p-6 border ${civ.border} bg-card/40 backdrop-blur-sm overflow-hidden flex flex-col`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-background/80 pointer-events-none z-0" />
              
              <div className={`absolute top-0 right-0 w-32 h-32 -mt-8 -mr-8 ${civ.color} z-0`}>
                {motifs[civ.id as keyof typeof motifs]()}
              </div>

              <div className="relative z-10 flex-1 flex flex-col">
                <h3 className={`text-2xl font-serif font-bold ${civ.color} mb-1`}>{civ.name}</h3>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-4">{civ.subtitle}</div>
                
                <div className="mt-auto pt-8">
                  <div className="text-sm font-bold text-foreground mb-2">The Mystery:</div>
                  <div className="text-base text-foreground/80 italic font-serif leading-snug">"{civ.mystery}"</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <GeometricDivider />
    </section>
  );
}