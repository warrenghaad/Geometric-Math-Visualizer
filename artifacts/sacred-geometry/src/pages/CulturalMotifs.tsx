import React, { useState, useRef, useMemo } from 'react';
import { NavBar } from '@/components/NavBar';
import { ExportButton } from '@/components/ExportButton';
import { Slider } from '@/components/ui/slider';

type MotifType = 'star-cross' | 'girih' | 'meander' | 'rosette' | 'crescent' | 'ishtar-star';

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
  { id: 'crescent', name: 'Crescent of Sin', tradition: 'Mesopotamian', description: "The sacred lunar crescent of Nanna/Sin, god of the moon — prototype of every arch in Ur's Royal Tombs." },
  { id: 'ishtar-star', name: 'Ishtar Star', tradition: 'Mesopotamian', description: 'The 8-pointed star of Ishtar/Venus — two squares overlapping at 45° — adorning the Ishtar Gate as a symbol of navigation and divine beauty.' },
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
    <circle key="center" cx={0} cy={0} r={r * 0.08} fill={color1} />,
    <circle key="outer-border" cx={0} cy={0} r={r + lineWeight} fill="none" stroke={color1} strokeWidth={lineWeight} opacity={0.6} />
  );

  return elements;
}

function generateCrescent(
  tipSharpness: number,
  innerRadius: number,
  size: number,
  rotation: number,
  lineWeight: number,
  color1: string,
  color2: string
): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  const outerR = size * 0.38;
  const innerR = outerR * innerRadius;

  const arcAngleDeg = 120 + tipSharpness * 100;
  const arcAngleRad = (arcAngleDeg * Math.PI) / 180;
  const halfArc = arcAngleRad / 2;
  const rot = (rotation * Math.PI) / 180 - Math.PI / 2;

  const outerStart = { x: outerR * Math.cos(rot - halfArc), y: outerR * Math.sin(rot - halfArc) };
  const outerEnd   = { x: outerR * Math.cos(rot + halfArc), y: outerR * Math.sin(rot + halfArc) };
  const largeArcOuter = arcAngleDeg > 180 ? 1 : 0;

  const crescentPath = [
    `M ${outerStart.x.toFixed(3)} ${outerStart.y.toFixed(3)}`,
    `A ${outerR.toFixed(3)} ${outerR.toFixed(3)} 0 ${largeArcOuter} 1 ${outerEnd.x.toFixed(3)} ${outerEnd.y.toFixed(3)}`,
    `A ${innerR.toFixed(3)} ${innerR.toFixed(3)} 0 ${largeArcOuter} 0 ${outerStart.x.toFixed(3)} ${outerStart.y.toFixed(3)}`,
    'Z',
  ].join(' ');

  elements.push(
    <path
      key="crescent-fill"
      d={crescentPath}
      fill={color1}
      fillOpacity={0.14}
      stroke={color1}
      strokeWidth={lineWeight}
      strokeLinejoin="round"
    />
  );

  const tipR = outerR * 0.055 * (1 + tipSharpness * 0.4);
  elements.push(
    <circle key="tip1" cx={outerStart.x} cy={outerStart.y} r={tipR} fill={color1} />,
    <circle key="tip2" cx={outerEnd.x}   cy={outerEnd.y}   r={tipR} fill={color1} />
  );

  const starOuterR = outerR * 0.12;
  const starInnerR = starOuterR * 0.45;
  const starCx = -innerR * 0.4 * Math.cos(rot);
  const starCy = -innerR * 0.4 * Math.sin(rot);
  const starPts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8 - Math.PI / 2;
    const r2 = i % 2 === 0 ? starOuterR : starInnerR;
    starPts.push(`${(starCx + r2 * Math.cos(a)).toFixed(3)},${(starCy + r2 * Math.sin(a)).toFixed(3)}`);
  }
  elements.push(
    <polygon key="inner-star" points={starPts.join(' ')} fill={color2} fillOpacity={0.7} stroke={color2} strokeWidth={0.5} />
  );

  elements.push(
    <circle
      key="guide"
      cx={0} cy={0}
      r={outerR * 1.15}
      fill="none"
      stroke={color2}
      strokeWidth={lineWeight * 0.4}
      strokeDasharray="3 4"
      opacity={0.25}
    />
  );

  return elements;
}

function generateIshtarStar(
  innerOuterRatio: number,
  lineWeight: number,
  rotation: number,
  fillOpacity: number,
  size: number,
  color1: string,
  color2: string
): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  const outerR = size * 0.38;
  const innerR = outerR * innerOuterRatio;
  const rotRad = (rotation * Math.PI) / 180;

  const buildStarPoints = (rotOffset: number): string => {
    const pts: string[] = [];
    for (let i = 0; i < 16; i++) {
      const angle = (i * Math.PI) / 8 + rotOffset;
      const r2 = i % 2 === 0 ? outerR : innerR;
      pts.push(`${(r2 * Math.cos(angle)).toFixed(3)},${(r2 * Math.sin(angle)).toFixed(3)}`);
    }
    return pts.join(' ');
  };

  elements.push(
    <polygon
      key="star-fill"
      points={buildStarPoints(rotRad)}
      fill={color1}
      fillOpacity={fillOpacity}
      stroke={color1}
      strokeWidth={lineWeight}
      strokeLinejoin="round"
    />
  );

  const sq1Pts: string[] = [];
  const sq2Pts: string[] = [];
  for (let i = 0; i < 4; i++) {
    const a1 = (i * Math.PI) / 2 + rotRad;
    const a2 = (i * Math.PI) / 2 + rotRad + Math.PI / 4;
    sq1Pts.push(`${(outerR * Math.cos(a1)).toFixed(3)},${(outerR * Math.sin(a1)).toFixed(3)}`);
    sq2Pts.push(`${(outerR * Math.cos(a2)).toFixed(3)},${(outerR * Math.sin(a2)).toFixed(3)}`);
  }
  elements.push(
    <polygon key="sq1" points={sq1Pts.join(' ')} fill="none" stroke={color2} strokeWidth={lineWeight * 0.6} strokeLinejoin="round" opacity={0.5} />,
    <polygon key="sq2" points={sq2Pts.join(' ')} fill="none" stroke={color2} strokeWidth={lineWeight * 0.6} strokeLinejoin="round" opacity={0.5} />
  );

  elements.push(
    <circle key="center-dot"  cx={0} cy={0} r={innerR * 0.25}  fill={color2} fillOpacity={0.9} />,
    <circle key="inner-ring"  cx={0} cy={0} r={innerR}         fill="none" stroke={color2} strokeWidth={lineWeight * 0.5} opacity={0.4} />,
    <circle key="outer-ring"  cx={0} cy={0} r={outerR * 1.08}  fill="none" stroke={color1} strokeWidth={lineWeight * 0.4} opacity={0.3} />
  );

  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 + rotRad;
    elements.push(
      <circle
        key={`tip-${i}`}
        cx={outerR * Math.cos(angle)}
        cy={outerR * Math.sin(angle)}
        r={lineWeight * 1.2}
        fill={color2}
        fillOpacity={0.8}
      />
    );
  }

  return elements;
}

const COLOR_SCHEMES = {
  gold:     { name: 'Gold',     c1: 'hsl(43, 74%, 49%)',  c2: 'hsl(43, 74%, 35%)' },
  emerald:  { name: 'Emerald',  c1: 'hsl(160, 60%, 40%)', c2: 'hsl(180, 50%, 30%)' },
  lapis:    { name: 'Lapis',    c1: 'hsl(215, 60%, 50%)', c2: 'hsl(230, 50%, 40%)' },
  crimson:  { name: 'Crimson',  c1: 'hsl(0, 62%, 45%)',   c2: 'hsl(15, 60%, 35%)' },
  ivory:    { name: 'Ivory',    c1: 'hsl(40, 30%, 80%)',  c2: 'hsl(40, 20%, 60%)' },
  nightSky: { name: 'Night Sky',c1: 'hsl(240, 60%, 70%)', c2: 'hsl(220, 50%, 50%)' },
  clay:     { name: 'Clay',     c1: 'hsl(25, 60%, 55%)',  c2: 'hsl(35, 55%, 40%)' },
};

type ColorSchemeKey = keyof typeof COLOR_SCHEMES;

export default function CulturalMotifs() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [activeMotif, setActiveMotif] = useState<MotifType>('star-cross');
  const [repetitions, setRepetitions] = useState(5);
  const [scale, setScale] = useState(80);
  const [lineWeight, setLineWeight] = useState(1.5);
  const [colorScheme, setColorScheme] = useState<ColorSchemeKey>('gold');
  const [rotation, setRotation] = useState(0);
  const [innerRatio, setInnerRatio] = useState(0.45);

  const { c1, c2 } = COLOR_SCHEMES[colorScheme];

  const isMeso = activeMotif === 'crescent' || activeMotif === 'ishtar-star';

  const param1Label =
    activeMotif === 'rosette'     ? 'Petals'        :
    activeMotif === 'crescent'    ? 'Tip Sharpness'  :
    activeMotif === 'ishtar-star' ? 'Fill Opacity'   :
    'Repetitions';

  const param1Min  = activeMotif === 'rosette' ? 4 : isMeso ? 0 : 2;
  const param1Max  = activeMotif === 'rosette' ? 24 : isMeso ? 10 : 8;

  const motifElements = useMemo(() => {
    const tipSharpness = repetitions / 10;
    const fillOpacity  = Math.max(0.05, repetitions / 10);
    switch (activeMotif) {
      case 'star-cross':  return generateStarCross(repetitions, scale, lineWeight, c1, c2);
      case 'girih':       return generateGirih(repetitions, scale, lineWeight, c1, c2);
      case 'meander':     return generateMeander(repetitions, scale, lineWeight, c1, c2);
      case 'rosette':     return generateRosette(repetitions, scale, lineWeight, c1, c2);
      case 'crescent':    return generateCrescent(tipSharpness, innerRatio, scale * 2.5, rotation, lineWeight, c1, c2);
      case 'ishtar-star': return generateIshtarStar(innerRatio, lineWeight, rotation, fillOpacity, scale * 2.5, c1, c2);
    }
  }, [activeMotif, repetitions, scale, lineWeight, c1, c2, rotation, innerRatio]);

  function handleSelectMotif(id: MotifType) {
    setActiveMotif(id);
    if (id === 'crescent')     { setRepetitions(5); setInnerRatio(0.65); setRotation(0); }
    else if (id === 'ishtar-star') { setRepetitions(5); setInnerRatio(0.42); setRotation(0); }
    else { setRepetitions(5); setInnerRatio(0.45); }
  }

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
                  onClick={() => handleSelectMotif(m.id)}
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
                <span className="text-muted-foreground">{param1Label}</span>
                <span className="text-primary font-mono">
                  {isMeso ? (repetitions / 10).toFixed(1) : repetitions}
                </span>
              </div>
              <Slider
                min={param1Min}
                max={param1Max}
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

            {isMeso && (
              <>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {activeMotif === 'crescent' ? 'Inner Radius' : 'Inner/Outer Ratio'}
                    </span>
                    <span className="text-primary font-mono">{innerRatio.toFixed(2)}</span>
                  </div>
                  <Slider min={0.3} max={0.9} step={0.01} value={[innerRatio]} onValueChange={([v]) => setInnerRatio(v)} />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Rotation</span>
                    <span className="text-primary font-mono">{rotation}°</span>
                  </div>
                  <Slider min={0} max={360} step={5} value={[rotation]} onValueChange={([v]) => setRotation(v)} />
                </div>
              </>
            )}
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
