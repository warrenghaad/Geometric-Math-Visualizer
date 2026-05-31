import React, { useState } from "react";
import { motion } from "framer-motion";

const days = [
  { day: "Monday", title: "Open the Case", desc: "Myth, mystery, worldview", angle: -90 },
  { day: "Tuesday", title: "Examine Evidence", desc: "Art, artifacts, pattern, geometry", angle: -18 },
  { day: "Wednesday", title: "Crack the Code", desc: "Math, measurement, design logic", angle: 54 },
  { day: "Thursday", title: "Reveal the Problem", desc: "What challenge did the civilization solve?", angle: 126 },
  { day: "Friday", title: "Build & Present", desc: "Students reconstruct the breakthrough", angle: 198 },
];

export function OrbitalFormula() {
  const [activeDay, setActiveDay] = useState<number | null>(null);

  return (
    <div className="relative w-full max-w-2xl mx-auto aspect-square flex items-center justify-center font-sans">
      <svg className="absolute inset-0 w-full h-full" viewBox="-150 -150 300 300">
        <circle cx="0" cy="0" r="100" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary/20" />
        <motion.circle 
          cx="0" 
          cy="0" 
          r="100" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          className="text-primary"
          strokeDasharray="628"
          initial={{ strokeDashoffset: 628 }}
          whileInView={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          viewport={{ once: true }}
        />
        {/* Pentagonal connections */}
        <polygon 
          points={days.map(d => `${100 * Math.cos(d.angle * Math.PI / 180)},${100 * Math.sin(d.angle * Math.PI / 180)}`).join(" ")}
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1" 
          className="text-primary/10"
        />
      </svg>
      
      {days.map((day, i) => {
        const rad = day.angle * (Math.PI / 180);
        const x = Math.cos(rad) * 100;
        const y = Math.sin(rad) * 100;
        
        const isActive = activeDay === i;
        
        return (
          <div
            key={i}
            className="absolute flex flex-col items-center justify-center cursor-pointer group"
            style={{ 
              transform: `translate(calc(${x}% * 1.5), calc(${y}% * 1.5))`
            }}
            onMouseEnter={() => setActiveDay(i)}
            onMouseLeave={() => setActiveDay(null)}
          >
            <motion.div 
              className={`w-12 h-12 flex items-center justify-center rounded-full border-2 transition-colors duration-300 ${isActive ? 'bg-primary border-primary text-primary-foreground' : 'bg-background border-primary/50 text-primary group-hover:border-primary'}`}
              whileHover={{ scale: 1.1 }}
            >
              <span className="font-serif font-bold">{i + 1}</span>
            </motion.div>
            
            <div className={`absolute top-14 w-48 text-center transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              <div className={`font-serif font-bold text-sm mb-1 ${isActive ? 'text-primary' : 'text-foreground'}`}>{day.day}</div>
              <div className="text-xs font-bold text-foreground/90">{day.title}</div>
              <div className="text-xs text-muted-foreground mt-1">{day.desc}</div>
            </div>
          </div>
        );
      })}

      <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
        <span className="font-serif text-2xl text-primary font-bold">5 Days</span>
        <span className="text-xs tracking-widest uppercase text-muted-foreground mt-1">One Mystery</span>
      </div>
    </div>
  );
}