import React, { useState, useRef, useMemo } from 'react';
import { NavBar } from '@/components/NavBar';
import { ExportButton } from '@/components/ExportButton';
import { Slider } from '@/components/ui/slider';

type MotifType = 'star-cross' | 'girih' | 'meander' | 'rosette';

interface MotifTemplate {
  id: MotifType;
  name: string;
  tradition: string;
  description: string;
}

const MOTIF_TEMPLATES: MotifTemplate[] = [
  { id: 'star-cross', name: 'Star & Cross', tradition: 'Islamic', description: 'Classic Islamic star-and-cross tiling pattern based on octagonal geometry.' },
  { id: 'girih', name: 'Girih Strapwork', tradition: 'Persian', description: 'Interlocking geometric strapwork with decagonal symmetry found in Persian architecture.' },
  { id: 'meander', name: 'Greek Meander', tradition: 'Greek', description: 'The iconic Greek key / meander pattern representing infinity and the eternal flow of life.' },
  { id: 'rosette', name: 'Rosette', tradition: 'Mesopotamian', description: 'Ancient Mesopotamian rosette pattern symbolizing the sun and divine power.' },
];

function generateStarCross(repetitions: number, scale: number, lineWeight: number, color1: string, color2: string): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  const cellSize = scale;
  const offset = -(repetitions * cellSize) / 2;

  for (let row = 0; row < repetitions; row++) {
    for (let col = 0; col < repetitions; col++) {
      const cx = offset + col * cellSize + cellSize / 2;
      const cy = offset + row * cellSize + cellSize / 2;
      const r = cellSize * 0.42;

      const starPoints: string[] = [];
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI * 2) / 8 - Math.PI / 8;
        const outerR = r;
        const innerR = r * 0.45;
        const a1 = angle - Math.PI / 16;
        const a2 = angle + Math.PI / 16;
        starPoints.push(`${cx + outerR * Math.cos(angle)},${cy + outerR * Math.sin(angle)}`);
        starPoints.push(`${cx + innerR * Math.cos((a1 + a2) / 2 + Math.PI / 8)},${cy + innerR * Math.sin((a1 + a2) / 2 + Math.PI / 8)}`);
      }

      elements.push(
        <polygon
          key={`star-${row}-${col}`}
          points={starPoints.join(' ')}
          fill="none"
          stroke={color1}
          strokeWidth={lineWeight}
          strokeLinejoin="round"
        />
      );

      if ((row + col) % 2 === 0) {
        const crossSize = cellSize * 0.15;
        elements.push(
          <rect
            key={`cross-${row}-${col}`}
            x={cx - crossSize}
            y={cy - crossSize}
            width={crossSize * 2}
            height={crossSize * 2}
            fill="none"
            stroke={color2}
            strokeWidth={lineWeight * 0.7}
            transform={`rotate(45, ${cx}, ${cy})`}
          />
        );
      }
    }
  }
  return elements;
}

function generateGirih(repetitions: number, scale: number, lineWeight: number, color1: string, color2: string): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  const cellSize = scale;
  const offset = -(repetitions * cellSize) / 2;

  for (let row = 0; row < repetitions; row++) {
    for (let col = 0; col < repetitions; col++) {
      const cx = offset + col * cellSize + cellSize / 2;
      const cy = offset + row * cellSize + cellSize / 2;
      const r = cellSize * 0.4;

      for (let ring = 0; ring < 2; ring++) {
        const ringR = r * (1 - ring * 0.4);
        const sides = 10;
        const pts: string[] = [];
        for (let i = 0; i < sides; i++) {
          const angle = (i * Math.PI * 2) / sides - Math.PI / 2;
          pts.push(`${cx + ringR * Math.cos(angle)},${cy + ringR * Math.sin(angle)}`);
        }
        elements.push(
          <polygon
            key={`girih-${row}-${col}-${ring}`}
            points={pts.join(' ')}
            fill="none"
            stroke={ring === 0 ? color1 : color2}
            strokeWidth={lineWeight}
            strokeLinejoin="round"
          />
        );
      }

      const sides = 10;
      for (let i = 0; i < sides; i += 2) {
        const angle = (i * Math.PI * 2) / sides - Math.PI / 2;
        const x1 = cx + r * 0.6 * Math.cos(angle);
        const y1 = cy + r * 0.6 * Math.sin(angle);
        const x2 = cx + r * Math.cos(angle);
        const y2 = cy + r * Math.sin(angle);
        elements.push(
          <line
            key={`strap-${row}-${col}-${i}`}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={color2}
            strokeWidth={lineWeight * 0.8}
          />
        );
      }
    }
  }
  return elements;
}

function generateMeander(repetitions: number, scale: number, lineWeight: number, color1: string, color2: string): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  const unitW = scale;
  const unitH = scale * 0.4;
  const totalW = repetitions * unitW;
  const startX = -totalW / 2;
  const baseY = 0;

  for (let band = -1; band <= 1; band += 2) {
    const y = baseY + band * unitH * 1.5;
    let path = `M ${startX} ${y}`;

    for (let i = 0; i < repetitions; i++) {
      const x = startX + i * unitW;
      const d = band;
      const h = unitH;
      const w = unitW;
      const step = w / 4;

      path += ` L ${x + step} ${y}`;
      path += ` L ${x + step} ${y + d * h}`;
      path += ` L ${x + step * 3} ${y + d * h}`;
      path += ` L ${x + step * 3} ${y - d * h * 0.5}`;
      path += ` L ${x + step * 2} ${y - d * h * 0.5}`;
      path += ` L ${x + step * 2} ${y + d * h * 0.5}`;
      path += ` L ${x + step * 3.5} ${y + d * h * 0.5}`;
      path += ` L ${x + step * 3.5} ${y - d * h}`;
      path += ` L ${x + w} ${y - d * h}`;
      path += ` L ${x + w} ${y}`;
    }

    elements.push(
      <path
        key={`meander-${band}`}
        d={path}
        fill="none"
        stroke={band === -1 ? color1 : color2}
        strokeWidth={lineWeight}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    );
  }

  elements.push(
    <line key="meander-top" x1={startX} y1={baseY - unitH * 3} x2={startX + totalW} y2={baseY - unitH * 3} stroke={color1} strokeWidth={lineWeight * 0.5} />,
    <line key="meander-bot" x1={startX} y1={baseY + unitH * 3} x2={startX + totalW} y2={baseY + unitH * 3} stroke={color1} strokeWidth={lineWeight * 0.5} />
  );

  return elements;
}

function generateRosette(repetitions: number, scale: number, lineWeight: number, color1: string, color2: string): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  const petals = repetitions;
  const r = scale * 0.4;

  for (let ring = 3; ring > 0; ring--) {
    const ringR = r * (ring / 3);
    elements.push(
      <circle key={`rosette-ring-${ring}`} cx={0} cy={0} r={ringR} fill="none" stroke={color2} strokeWidth={lineWeight * 0.5} opacity={0.4} />
    );
  }

  for (let i = 0; i < petals; i++) {
    const angle = (i * 2 * Math.PI) / petals;
    const nextAngle = ((i + 1) * 2 * Math.PI) / petals;
    const midAngle = (angle + nextAngle) / 2;

    const tipX = r * Math.cos(angle);
    const tipY = r * Math.sin(angle);

    const cp1X = r * 0.6 * Math.cos(angle - Math.PI / petals * 0.6);
    const cp1Y = r * 0.6 * Math.sin(angle - Math.PI / petals * 0.6);
    const cp2X = r * 0.6 * Math.cos(angle + Math.PI / petals * 0.6);
    const cp2Y = r * 0.6 * Math.sin(angle + Math.PI / petals * 0.6);

    elements.push(
      <path
        key={`petal-${i}`}
        d={`M 0 0 Q ${cp1X} ${cp1Y} ${tipX} ${tipY} Q ${cp2X} ${cp2Y} 0 0`}
        fill="none"
        stroke={color1}
        strokeWidth={lineWeight}
        strokeLinejoin="round"
      />
    );

    const innerR = r * 0.35;
    const dotX = innerR * Math.cos(midAngle);
    const dotY = innerR * Math.sin(midAngle);
    elements.push(
      <circle key={`inner-dot-${i}`} cx={dotX} cy={dotY} r={lineWeight * 1.5} fill={color2} />
    );
  }

  elements.push(
    <circle key="center" cx={0} cy={0} r={r * 0.08} fill={color1} />
  );
  elements.push(
    <circle key="outer-border" cx={0} cy={0} r={r + lineWeight} fill="none" stroke={color1} strokeWidth={lineWeight} opacity={0.6} />
  );

  return elements;
}

const COLOR_SCHEMES = {
  gold: { name: 'Gold', c1: 'hsl(43, 74%, 49%)', c2: 'hsl(43, 74%, 35%)' },
  emerald: { name: 'Emerald', c1: 'hsl(160, 60%, 40%)', c2: 'hsl(180, 50%, 30%)' },
  lapis: { name: 'Lapis', c1: 'hsl(215, 60%, 50%)', c2: 'hsl(230, 50%, 40%)' },
  crimson: { name: 'Crimson', c1: 'hsl(0, 62%, 45%)', c2: 'hsl(15, 60%, 35%)' },
  ivory: { name: 'Ivory', c1: 'hsl(40, 30%, 80%)', c2: 'hsl(40, 20%, 60%)' },
};

type ColorSchemeKey = keyof typeof COLOR_SCHEMES;

export default function CulturalMotifs() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [activeMotif, setActiveMotif] = useState<MotifType>('star-cross');
  const [repetitions, setRepetitions] = useState(5);
  const [scale, setScale] = useState(80);
  const [lineWeight, setLineWeight] = useState(1.5);
  const [colorScheme, setColorScheme] = useState<ColorSchemeKey>('gold');

  const { c1, c2 } = COLOR_SCHEMES[colorScheme];

  const motifElements = useMemo(() => {
    switch (activeMotif) {
      case 'star-cross': return generateStarCross(repetitions, scale, lineWeight, c1, c2);
      case 'girih': return generateGirih(repetitions, scale, lineWeight, c1, c2);
      case 'meander': return generateMeander(repetitions, scale, lineWeight, c1, c2);
      case 'rosette': return generateRosette(repetitions, scale, lineWeight, c1, c2);
    }
  }, [activeMotif, repetitions, scale, lineWeight, c1, c2]);

  return (
    <div className="min-h-screen bg-background pt-14">
      <NavBar />
      <div className="flex flex-col lg:flex-row h-[calc(100vh-3.5rem)]">
        <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative">
          <div className="absolute top-4 left-4 md:top-8 md:left-8 flex gap-2 z-10">
            <ExportButton svgRef={svgRef} filename={`motif-${activeMotif}`} />
          </div>

          <div className="w-full max-w-[600px] aspect-square">
            <svg
              ref={svgRef}
              width="100%"
              height="100%"
              viewBox="-300 -300 600 600"
              className="rounded-2xl border border-primary/20 bg-background/80"
            >
              {motifElements}
            </svg>
          </div>
        </div>

        <div className="w-full lg:w-[360px] glass-panel border-l border-primary/20 overflow-y-auto p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-2xl font-display text-primary mb-2">Cultural Motifs</h2>
            <p className="text-sm text-muted-foreground">Select a classic motif template and customize its parameters.</p>
          </div>

          <div>
            <h3 className="text-xs font-serif uppercase tracking-widest text-primary/80 mb-3">Motif Template</h3>
            <div className="flex flex-col gap-2">
              {MOTIF_TEMPLATES.map(m => (
                <button
                  key={m.id}
                  onClick={() => setActiveMotif(m.id)}
                  className={`text-left px-4 py-3 rounded-lg transition-all ${
                    activeMotif === m.id
                      ? 'bg-primary/15 border border-primary/30'
                      : 'bg-white/5 border border-transparent hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${activeMotif === m.id ? 'text-primary' : 'text-foreground'}`}>{m.name}</span>
                    <span className="text-xs text-muted-foreground">{m.tradition}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{m.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-primary/10 pt-4 flex flex-col gap-4">
            <h3 className="text-xs font-serif uppercase tracking-widest text-primary/80">Parameters</h3>

            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{activeMotif === 'rosette' ? 'Petals' : 'Repetitions'}</span>
                <span className="text-primary font-mono">{repetitions}</span>
              </div>
              <Slider
                min={activeMotif === 'rosette' ? 4 : 2}
                max={activeMotif === 'rosette' ? 24 : 8}
                step={1}
                value={[repetitions]}
                onValueChange={([v]) => setRepetitions(v)}
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Scale</span>
                <span className="text-primary font-mono">{scale}</span>
              </div>
              <Slider min={40} max={160} step={5} value={[scale]} onValueChange={([v]) => setScale(v)} />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Line Weight</span>
                <span className="text-primary font-mono">{lineWeight.toFixed(1)}</span>
              </div>
              <Slider min={0.5} max={4} step={0.1} value={[lineWeight]} onValueChange={([v]) => setLineWeight(v)} />
            </div>
          </div>

          <div>
            <span className="text-xs font-serif uppercase tracking-widest text-primary/80 mb-3 block">Color Scheme</span>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(COLOR_SCHEMES) as ColorSchemeKey[]).map(key => (
                <button
                  key={key}
                  onClick={() => setColorScheme(key)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                    colorScheme === key
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'bg-white/5 text-muted-foreground hover:text-foreground border border-transparent'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLOR_SCHEMES[key].c1 }} />
                  {COLOR_SCHEMES[key].name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
