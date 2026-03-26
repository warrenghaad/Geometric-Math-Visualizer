import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Props {
  layers: number;
  radius: number;
}

export function SeedOfLife({ layers, radius }: Props) {
  const circles = useMemo(() => {
    const list: { x: number; y: number; delay: number }[] = [];
    list.push({ x: 0, y: 0, delay: 0 });

    let delayCounter = 0.15;

    for (let l = 1; l <= layers; l++) {
      const ringRadius = radius * l;
      const numCircles = 6 * l;

      for (let i = 0; i < numCircles; i++) {
        const angle = (i * Math.PI * 2) / numCircles - Math.PI / 2;
        list.push({
          x: ringRadius * Math.cos(angle),
          y: ringRadius * Math.sin(angle),
          delay: delayCounter
        });
        delayCounter += 0.03;
      }
    }

    return list;
  }, [layers, radius]);

  const viewBoxHalf = (layers + 1.5) * radius;

  return (
    <div className="w-full h-full flex items-center justify-center min-h-[400px]">
      <svg
        width="100%"
        height="100%"
        viewBox={`${-viewBoxHalf} ${-viewBoxHalf} ${viewBoxHalf * 2} ${viewBoxHalf * 2}`}
        className="svg-glow"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="seed-glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {circles.map((c, i) => (
          <motion.circle
            key={`${i}-${layers}-${radius}`}
            cx={c.x}
            cy={c.y}
            r={radius}
            fill="none"
            stroke="hsl(var(--accent))"
            strokeWidth={Math.max(0.5, 3 - layers * 0.5)}
            filter="url(#seed-glow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: Math.max(0.4, 1 - layers * 0.15) }}
            transition={{ delay: c.delay, duration: 0.8, ease: "easeOut" }}
          />
        ))}
      </svg>
    </div>
  );
}
