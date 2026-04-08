import { useMemo, useRef } from 'react';
import type { FaceParams } from '@/lib/face-geometry';
import { buildFaceGeometry } from '@/lib/face-geometry';
import { exportSVG, exportPNG } from '@/lib/export-utils';

const WHITE = 'hsla(0, 0%, 90%, 0.7)';
const BG = 'hsl(222, 47%, 8%)';

function hslToComponents(hsl: string): { h: number; s: number; l: number } | null {
  const match = hsl.match(/hsl\((\d+),\s*(\d+)%?,\s*(\d+)%?\)/);
  if (!match) return null;
  return { h: parseInt(match[1]), s: parseInt(match[2]), l: parseInt(match[3]) };
}

function accentFaint(accent: string): string {
  const c = hslToComponents(accent);
  if (!c) return 'hsla(43, 74%, 49%, 0.15)';
  return `hsla(${c.h}, ${c.s}%, ${c.l}%, 0.15)`;
}

function accentMed(accent: string): string {
  const c = hslToComponents(accent);
  if (!c) return 'hsla(43, 74%, 49%, 0.4)';
  return `hsla(${c.h}, ${c.s}%, ${c.l}%, 0.4)`;
}

function accentDim(accent: string): string {
  const c = hslToComponents(accent);
  if (!c) return 'hsla(43, 74%, 49%, 0.08)';
  return `hsla(${c.h}, ${c.s}%, ${c.l}%, 0.08)`;
}

function toSvgCoord(x: number, y: number, w: number, h: number): [number, number] {
  const cx = w / 2;
  const cy = h / 2;
  const scale = h * 0.38;
  return [cx + x * scale, cy - y * scale];
}

export default function HeadBlueprint({
  params,
  showGuides = true,
}: {
  params: FaceParams;
  showGuides?: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const w = 400;
  const h = 520;
  const accent = params.style.accentColor;
  const aFaint = accentFaint(accent);
  const aMed = accentMed(accent);
  const aDim = accentDim(accent);
  const primitives = useMemo(() => buildFaceGeometry(params), [params]);

  const shapes = useMemo(() => {
    return primitives.map(prim => {
      const [sx, sy] = toSvgCoord(prim.position[0], prim.position[1], w, h);
      const rw = prim.scale[0] * h * 0.38;
      const rh = prim.scale[1] * h * 0.38;

      let color = WHITE;
      if (prim.id.includes('pupil')) color = 'hsla(220, 30%, 40%, 0.8)';
      else if (prim.id.includes('eyeball')) color = 'hsla(0, 0%, 90%, 0.5)';
      else if (prim.id.includes('lip')) color = 'hsla(0, 25%, 50%, 0.6)';
      else if (prim.id.includes('brow')) color = aMed;
      else if (prim.id.includes('mouth-interior')) color = 'hsla(0, 20%, 15%, 0.6)';

      return { ...prim, sx, sy, rw, rh, strokeColor: color };
    });
  }, [primitives, w, h, aMed]);

  const handleExport = (format: 'svg' | 'png') => {
    if (!svgRef.current) return;
    if (format === 'svg') exportSVG(svgRef.current, 'face-blueprint');
    else exportPNG(svgRef.current, 'face-blueprint', 2);
  };

  return (
    <div className="flex flex-col gap-2">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto rounded-xl border border-white/10"
        style={{ background: BG }}
      >
        {showGuides && (
          <g opacity="0.3">
            <line x1={w / 2} y1="0" x2={w / 2} y2={h} stroke={aFaint} strokeWidth="1" strokeDasharray="6 4" />
            <line x1="0" y1={h / 3} x2={w} y2={h / 3} stroke={aFaint} strokeWidth="1" strokeDasharray="6 4" />
            <line x1="0" y1={(h * 2) / 3} x2={w} y2={(h * 2) / 3} stroke={aFaint} strokeWidth="1" strokeDasharray="6 4" />
            <line x1="0" y1={h / 2} x2={w} y2={h / 2} stroke={aFaint} strokeWidth="0.5" strokeDasharray="3 3" />

            {[0.382, 0.618].map((r, i) => (
              <line key={`gh-${i}`} x1="0" y1={h * r} x2={w} y2={h * r} stroke={aDim} strokeWidth="0.5" strokeDasharray="2 4" />
            ))}
            {[0.382, 0.618].map((r, i) => (
              <line key={`gv-${i}`} x1={w * r} y1="0" x2={w * r} y2={h} stroke={aDim} strokeWidth="0.5" strokeDasharray="2 4" />
            ))}
          </g>
        )}

        {shapes.map(shape => {
          const { id, type, sx, sy, rw, rh, strokeColor } = shape;

          if (type === 'ellipsoid' || type === 'sphere' || type === 'disc') {
            return (
              <ellipse
                key={id}
                cx={sx}
                cy={sy}
                rx={Math.abs(rw)}
                ry={Math.abs(rh)}
                fill="none"
                stroke={strokeColor}
                strokeWidth={id === 'cranium' || id === 'jaw' ? 1.5 : 1}
                strokeDasharray={id.includes('socket') ? '3 2' : undefined}
              />
            );
          }

          if (type === 'cylinder') {
            const hw = Math.abs(rw);
            const hh = Math.abs(rh);
            return (
              <g key={id}>
                <rect
                  x={sx - hw}
                  y={sy - hh}
                  width={hw * 2}
                  height={hh * 2}
                  rx={2}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={id === 'neck' ? 1.5 : 1}
                />
              </g>
            );
          }

          if (type === 'cone') {
            const hw = Math.abs(rw);
            const hh = Math.abs(rh);
            return (
              <polygon
                key={id}
                points={`${sx},${sy - hh} ${sx - hw},${sy + hh} ${sx + hw},${sy + hh}`}
                fill="none"
                stroke={strokeColor}
                strokeWidth="1"
              />
            );
          }

          return (
            <ellipse
              key={id}
              cx={sx}
              cy={sy}
              rx={Math.abs(rw)}
              ry={Math.abs(rh)}
              fill="none"
              stroke={strokeColor}
              strokeWidth="1"
            />
          );
        })}

        {showGuides && (
          <g>
            <text x="8" y="16" fill={accent} fontSize="8" fontFamily="serif" opacity="0.4">BLUEPRINT</text>
            <text x={w - 8} y={h - 8} fill={accent} fontSize="7" fontFamily="serif" opacity="0.3" textAnchor="end">
              φ = 1.618
            </text>
          </g>
        )}
      </svg>

      <div className="flex gap-2 justify-end">
        <button
          onClick={() => handleExport('svg')}
          className="text-[10px] px-2.5 py-1 rounded bg-white/5 text-muted-foreground hover:text-primary hover:bg-white/10 transition-colors border border-white/10"
        >
          Export SVG
        </button>
        <button
          onClick={() => handleExport('png')}
          className="text-[10px] px-2.5 py-1 rounded bg-white/5 text-muted-foreground hover:text-primary hover:bg-white/10 transition-colors border border-white/10"
        >
          Export PNG
        </button>
      </div>
    </div>
  );
}
