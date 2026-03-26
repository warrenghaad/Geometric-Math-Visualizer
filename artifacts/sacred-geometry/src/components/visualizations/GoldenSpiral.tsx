import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Props {
  iterations: number;
}

export function GoldenSpiral({ iterations }: Props) {
  const fibs = useMemo(() => {
    const f = [1, 1];
    for (let i = 2; i < Math.max(iterations, 2); i++) {
      f.push(f[i - 1] + f[i - 2]);
    }
    return f.slice(0, iterations);
  }, [iterations]);

  const { rects, spiralPath, bounds } = useMemo(() => {
    const r: { x: number; y: number; w: number; h: number }[] = [];

    let cx = 0;
    let cy = 0;

    for (let i = 0; i < fibs.length; i++) {
      const s = fibs[i];
      const dir = i % 4;
      let rx = cx, ry = cy;

      if (dir === 0) { rx = cx; ry = cy - s; }
      else if (dir === 1) { rx = cx; ry = cy - s; }
      else if (dir === 2) { rx = cx - s; ry = cy; }
      else { rx = cx; ry = cy; }

      r.push({ x: rx, y: ry, w: s, h: s });

      if (dir === 0) {
        r[i] = { x: cx, y: cy - s, w: s, h: s };
        cx = cx + s;
        cy = cy - s;
      } else if (dir === 1) {
        r[i] = { x: cx, y: cy, w: s, h: s };
        cx = cx + s;
        cy = cy + s;
      } else if (dir === 2) {
        r[i] = { x: cx - s, y: cy, w: s, h: s };
        cx = cx - s;
        cy = cy + s;
      } else {
        r[i] = { x: cx - s, y: cy - s, w: s, h: s };
        cx = cx - s;
        cy = cy - s;
      }
    }

    let spiralD = '';
    for (let i = 0; i < r.length; i++) {
      const rect = r[i];
      const s = rect.w;
      const dir = i % 4;

      let sx: number, sy: number, ex: number, ey: number;

      if (dir === 0) {
        sx = rect.x; sy = rect.y + s;
        ex = rect.x + s; ey = rect.y;
      } else if (dir === 1) {
        sx = rect.x; sy = rect.y;
        ex = rect.x + s; ey = rect.y + s;
      } else if (dir === 2) {
        sx = rect.x + s; sy = rect.y;
        ex = rect.x; ey = rect.y + s;
      } else {
        sx = rect.x + s; sy = rect.y + s;
        ex = rect.x; ey = rect.y;
      }

      if (i === 0) spiralD += `M ${sx} ${sy} `;
      spiralD += `A ${s} ${s} 0 0 1 ${ex} ${ey} `;
    }

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const rect of r) {
      minX = Math.min(minX, rect.x);
      minY = Math.min(minY, rect.y);
      maxX = Math.max(maxX, rect.x + rect.w);
      maxY = Math.max(maxY, rect.y + rect.h);
    }
    const pad = 3;
    return {
      rects: r,
      spiralPath: spiralD,
      bounds: { x: minX - pad, y: minY - pad, w: maxX - minX + pad * 2, h: maxY - minY + pad * 2 }
    };
  }, [fibs]);

  return (
    <div className="w-full h-full flex items-center justify-center min-h-[400px]">
      <svg
        width="100%"
        height="100%"
        viewBox={`${bounds.x} ${bounds.y} ${bounds.w} ${bounds.h}`}
        className="svg-glow"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="gold-glow">
            <feGaussianBlur stdDeviation="0.3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <g>
          {rects.map((rect, i) => (
            <motion.rect
              key={`rect-${i}-${iterations}`}
              x={rect.x}
              y={rect.y}
              width={rect.w}
              height={rect.h}
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth={Math.max(0.15, bounds.w * 0.002)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
            />
          ))}

          <motion.path
            key={`spiral-${iterations}`}
            d={spiralPath}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth={Math.max(0.3, bounds.w * 0.005)}
            filter="url(#gold-glow)"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {fibs.map((f, i) => {
            const rect = rects[i];
            if (!rect) return null;
            const cx = rect.x + rect.w / 2;
            const cy = rect.y + rect.h / 2;
            const fontSize = Math.max(0.8, rect.w * 0.3);
            if (rect.w < 2) return null;
            return (
              <motion.text
                key={`label-${i}-${iterations}`}
                x={cx}
                y={cy}
                textAnchor="middle"
                dominantBaseline="central"
                fill="hsl(var(--muted-foreground))"
                fontSize={fontSize}
                fontFamily="serif"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: i * 0.08 + 0.5, duration: 0.3 }}
              >
                {f}
              </motion.text>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
