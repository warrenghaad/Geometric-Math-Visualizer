import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Props {
  points: number;
  step: number;
}

export function StarPolygon({ points, step }: Props) {
  // Prevent infinite loops or flat lines if step is 0 or multiple of points
  const safeStep = Math.max(1, Math.min(step, points - 1));
  
  const path = useMemo(() => {
    const r = 200;
    const pts = [];
    
    // Calculate all outer points
    for (let i = 0; i < points; i++) {
      const angle = (i * Math.PI * 2) / points - Math.PI / 2;
      pts.push({
        x: r * Math.cos(angle),
        y: r * Math.sin(angle)
      });
    }

    // Generate path by connecting every 'step' point
    let d = '';
    let currentIdx = 0;
    const visited = new Set<number>();
    
    // We might need multiple paths if GCD(points, step) > 1
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
    const loops = gcd(points, safeStep);

    let pathsArray = [];

    for (let loop = 0; loop < loops; loop++) {
      currentIdx = loop;
      let loopPath = `M ${pts[currentIdx].x} ${pts[currentIdx].y}`;
      
      do {
        visited.add(currentIdx);
        currentIdx = (currentIdx + safeStep) % points;
        loopPath += ` L ${pts[currentIdx].x} ${pts[currentIdx].y}`;
      } while (currentIdx !== loop && !visited.has(currentIdx));
      
      // Close the loop specifically
      loopPath += ' Z';
      pathsArray.push(loopPath);
    }

    return pathsArray.join(' ');
  }, [points, safeStep]);

  return (
    <div className="w-full h-full flex items-center justify-center min-h-[400px]">
      <svg width="100%" height="100%" viewBox="-250 -250 500 500" className="svg-glow">
        <defs>
          <filter id="star-glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Outer guiding circle */}
        <circle cx="0" cy="0" r="200" fill="none" stroke="hsl(var(--secondary))" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
        
        {/* Star Path */}
        <motion.path
          d={path}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
          filter="url(#star-glow)"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        
        {/* Vertices */}
        {Array.from({ length: points }).map((_, i) => {
          const angle = (i * Math.PI * 2) / points - Math.PI / 2;
          return (
            <circle
              key={i}
              cx={200 * Math.cos(angle)}
              cy={200 * Math.sin(angle)}
              r="4"
              fill="hsl(var(--background))"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
            />
          );
        })}
      </svg>
    </div>
  );
}
