import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Props {
  precision: number;
}

export function BabylonianRoot({ precision }: Props) {
  // YBC 7289 calculations
  const side = 200;
  
  // Base 60 terms for sqrt(2): 1; 24, 51, 10
  const terms = [1, 24, 51, 10];
  
  const approxValue = useMemo(() => {
    let sum = 0;
    for (let i = 0; i <= precision && i < terms.length; i++) {
      sum += terms[i] / Math.pow(60, i);
    }
    return sum.toFixed(6);
  }, [precision]);

  const sexagesimalString = useMemo(() => {
    return terms.slice(0, precision + 1).join(" ; ");
  }, [precision]);

  return (
    <div className="w-full h-full flex items-center justify-center min-h-[400px] relative">
      <svg width="100%" height="100%" viewBox="-200 -200 400 400" className="svg-glow">
        <defs>
          <filter id="clay-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <g transform="rotate(45)">
          {/* Square */}
          <motion.rect
            x={-side/2}
            y={-side/2}
            width={side}
            height={side}
            fill="hsl(var(--card)/0.5)"
            stroke="hsl(var(--primary))"
            strokeWidth="3"
            filter="url(#clay-glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5 }}
          />

          {/* Diagonals */}
          <motion.line
            x1={-side/2} y1={-side/2}
            x2={side/2} y2={side/2}
            stroke="hsl(var(--secondary))"
            strokeWidth="2"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1, duration: 1 }}
          />
          <motion.line
            x1={-side/2} y1={side/2}
            x2={side/2} y2={-side/2}
            stroke="hsl(var(--secondary))"
            strokeWidth="2"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1, duration: 1 }}
          />
        </g>
      </svg>
      
      {/* Absolute positioned text to mimic the tablet etchings */}
      <motion.div 
        className="absolute flex flex-col items-center text-primary font-mono text-xl tracking-widest font-bold"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        key={precision} // re-animate on change
        transition={{ duration: 0.5 }}
      >
        <div className="bg-background/80 px-4 py-2 rounded-lg border border-primary/30 backdrop-blur-sm">
          {sexagesimalString}
        </div>
        <div className="text-sm text-muted-foreground mt-2 font-sans tracking-normal">
          Decimal: {approxValue}
        </div>
      </motion.div>
    </div>
  );
}
