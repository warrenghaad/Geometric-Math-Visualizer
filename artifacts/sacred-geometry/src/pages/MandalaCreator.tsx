import React, { useState, useRef, useCallback } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, Trash2, Plus, Minus } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { exportSVG, exportPNG } from '@/lib/export-utils';

type ShapeType = 'circle' | 'triangle' | 'square' | 'line' | 'star' | 'petal';

interface PlacedShape {
  id: string;
  type: ShapeType;
  distance: number;
  angle: number;
  size: number;
  rotation: number;
}

const SHAPE_OPTIONS: { type: ShapeType; label: string; symbol: string }[] = [
  { type: 'circle', label: 'Circle', symbol: '○' },
  { type: 'triangle', label: 'Triangle', symbol: '△' },
  { type: 'square', label: 'Square', symbol: '□' },
  { type: 'line', label: 'Line', symbol: '─' },
  { type: 'star', label: 'Star', symbol: '✦' },
  { type: 'petal', label: 'Petal', symbol: '❃' },
];

const PALETTES = [
  { name: 'Gold & Navy', colors: ['#c9a84c', '#2a4a7f', '#e8dcc8', '#1a1a2e'] },
  { name: 'Islamic Jade', colors: ['#48b685', '#2d6a4f', '#95d5b2', '#1b4332'] },
  { name: 'Persian Lapis', colors: ['#4a90d9', '#1d3557', '#a8dadc', '#457b9d'] },
  { name: 'Mesopotamian Clay', colors: ['#d35f5f', '#8b2500', '#e8a87c', '#5c1a1a'] },
];

function renderShape(type: ShapeType, size: number, color: string): string {
  const s = size;
  switch (type) {
    case 'circle':
      return `<circle cx="0" cy="0" r="${s}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
    case 'triangle': {
      const h = s * Math.sqrt(3) / 2;
      return `<polygon points="0,${-h * 0.67} ${-s / 2},${h * 0.33} ${s / 2},${h * 0.33}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
    }
    case 'square':
      return `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
    case 'line':
      return `<line x1="0" y1="${-s}" x2="0" y2="${s}" stroke="${color}" stroke-width="1.5"/>`;
    case 'star': {
      const pts = Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const rad = i % 2 === 0 ? s : s * 0.4;
        return `${rad * Math.cos(a)},${rad * Math.sin(a)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
    }
    case 'petal':
      return `<ellipse cx="0" cy="${-s * 0.5}" rx="${s * 0.3}" ry="${s * 0.7}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
    default:
      return '';
  }
}

export default function MandalaCreator() {
  const [symmetry, setSymmetry] = useState(8);
  const [rings, setRings] = useState(3);
  const [rotationOffset, setRotationOffset] = useState(0);
  const [selectedShape, setSelectedShape] = useState<ShapeType>('circle');
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [shapes, setShapes] = useState<PlacedShape[]>(() => generateDefaultMandala());
  const svgRef = useRef<SVGSVGElement>(null);

  const palette = PALETTES[paletteIdx];
  const viewSize = 600;
  const center = viewSize / 2;

  function generateDefaultMandala(): PlacedShape[] {
    const defaults: PlacedShape[] = [];
    let id = 0;
    for (let ring = 1; ring <= 3; ring++) {
      defaults.push({
        id: `s${id++}`,
        type: ring === 1 ? 'petal' : ring === 2 ? 'circle' : 'triangle',
        distance: ring * 55,
        angle: 0,
        size: 20 - ring * 3,
        rotation: 0,
      });
    }
    return defaults;
  }

  const addShape = useCallback(() => {
    setShapes((prev) => [
      ...prev,
      {
        id: `s${Date.now()}`,
        type: selectedShape,
        distance: 80,
        angle: 0,
        size: 15,
        rotation: 0,
      },
    ]);
  }, [selectedShape]);

  const removeShape = useCallback((id: string) => {
    setShapes((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const updateShape = useCallback((id: string, field: keyof PlacedShape, value: number | string) => {
    setShapes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  }, []);

  const clearAll = () => setShapes([]);

  const renderMandala = () => {
    const elements: string[] = [];
    const baseOffset = (rotationOffset * Math.PI) / 180;

    shapes.forEach((shape, shapeIdx) => {
      const color = palette.colors[shapeIdx % palette.colors.length];

      for (let ring = 0; ring < rings; ring++) {
        const ringScale = 1 + ring * 0.3;
        const ringRotation = ring * baseOffset;
        const dist = shape.distance * ringScale;

        for (let i = 0; i < symmetry; i++) {
          const sectorAngle = (2 * Math.PI * i) / symmetry + ringRotation;
          const totalAngle = sectorAngle + (shape.angle * Math.PI) / 180;
          const x = center + dist * Math.cos(totalAngle);
          const y = center + dist * Math.sin(totalAngle);
          const rotDeg = (totalAngle * 180) / Math.PI + shape.rotation;

          elements.push(
            `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rotDeg.toFixed(1)})">${renderShape(
              shape.type,
              shape.size,
              color
            )}</g>`
          );
        }
      }
    });

    return elements.join('\n');
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-7xl mx-auto px-4 pt-8">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="font-serif uppercase tracking-widest text-sm">Home</span>
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-display text-primary mb-2">Mandala Creator</h1>
          <p className="text-muted-foreground text-sm">Place GEA primitives with radial symmetry to compose mandalas</p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-6">
          <div className="glass-panel rounded-2xl p-4 border border-border/50 flex items-center justify-center">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${viewSize} ${viewSize}`}
              className="w-full max-w-[600px] aspect-square"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width={viewSize} height={viewSize} fill="hsl(230, 45%, 6%)" />
              <circle cx={center} cy={center} r="3" fill="hsl(43, 74%, 49%)" opacity="0.5" />
              {Array.from({ length: rings }, (_, i) => {
                const maxDist = Math.max(...shapes.map((s) => s.distance), 60);
                const rd = maxDist * (1 + i * 0.3);
                return (
                  <circle
                    key={i}
                    cx={center}
                    cy={center}
                    r={rd}
                    fill="none"
                    stroke="hsla(43, 74%, 49%, 0.1)"
                    strokeWidth="0.5"
                    strokeDasharray="4 4"
                  />
                );
              })}
              <g dangerouslySetInnerHTML={{ __html: renderMandala() }} />
            </svg>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-border/50 overflow-y-auto max-h-[80vh] space-y-5">
            <div>
              <h3 className="font-serif text-primary uppercase tracking-widest text-xs mb-3">Symmetry</h3>
              <div className="flex items-center gap-3">
                <span className="font-mono text-primary bg-primary/10 px-2 py-1 rounded text-sm w-12 text-center">{symmetry}</span>
                <Slider min={2} max={24} step={1} value={[symmetry]} onValueChange={(v) => setSymmetry(v[0])} />
              </div>
            </div>

            <div>
              <h3 className="font-serif text-primary uppercase tracking-widest text-xs mb-3">Rings</h3>
              <div className="flex items-center gap-3">
                <span className="font-mono text-primary bg-primary/10 px-2 py-1 rounded text-sm w-12 text-center">{rings}</span>
                <Slider min={1} max={6} step={1} value={[rings]} onValueChange={(v) => setRings(v[0])} />
              </div>
            </div>

            <div>
              <h3 className="font-serif text-primary uppercase tracking-widest text-xs mb-3">Ring Rotation Offset</h3>
              <div className="flex items-center gap-3">
                <span className="font-mono text-primary bg-primary/10 px-2 py-1 rounded text-sm w-12 text-center">{rotationOffset}°</span>
                <Slider min={0} max={90} step={1} value={[rotationOffset]} onValueChange={(v) => setRotationOffset(v[0])} />
              </div>
            </div>

            <div>
              <h3 className="font-serif text-primary uppercase tracking-widest text-xs mb-3">Color Palette</h3>
              <div className="grid grid-cols-2 gap-2">
                {PALETTES.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => setPaletteIdx(i)}
                    className={`p-2 rounded-lg border text-xs transition-all ${
                      paletteIdx === i ? 'border-primary bg-primary/10' : 'border-border/50 hover:border-foreground/30'
                    }`}
                  >
                    <div className="flex gap-1 mb-1 justify-center">
                      {p.colors.map((c, j) => (
                        <div key={j} className="w-4 h-4 rounded-full" style={{ background: c }} />
                      ))}
                    </div>
                    <span className="text-muted-foreground">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border/50 pt-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-serif text-primary uppercase tracking-widest text-xs">Elements</h3>
                <div className="flex gap-1">
                  <select
                    value={selectedShape}
                    onChange={(e) => setSelectedShape(e.target.value as ShapeType)}
                    className="bg-background border border-border rounded px-2 py-1 text-xs text-foreground"
                  >
                    {SHAPE_OPTIONS.map((s) => (
                      <option key={s.type} value={s.type}>
                        {s.symbol} {s.label}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={addShape}
                    className="p-1.5 rounded border border-primary/40 text-primary hover:bg-primary/10 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {shapes.map((shape, idx) => (
                  <div key={shape.id} className="p-3 rounded-lg bg-background border border-border/50">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ background: palette.colors[idx % palette.colors.length] }} />
                        <select
                          value={shape.type}
                          onChange={(e) => updateShape(shape.id, 'type', e.target.value)}
                          className="bg-transparent border-none text-xs text-foreground font-serif"
                        >
                          {SHAPE_OPTIONS.map((s) => (
                            <option key={s.type} value={s.type}>{s.label}</option>
                          ))}
                        </select>
                      </div>
                      <button onClick={() => removeShape(shape.id)} className="text-muted-foreground hover:text-red-400 transition-colors">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[0.6rem] text-muted-foreground w-14">Distance</span>
                        <Slider min={10} max={250} step={5} value={[shape.distance]} onValueChange={(v) => updateShape(shape.id, 'distance', v[0])} />
                        <span className="text-[0.6rem] text-primary font-mono w-8">{shape.distance}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[0.6rem] text-muted-foreground w-14">Size</span>
                        <Slider min={3} max={50} step={1} value={[shape.size]} onValueChange={(v) => updateShape(shape.id, 'size', v[0])} />
                        <span className="text-[0.6rem] text-primary font-mono w-8">{shape.size}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[0.6rem] text-muted-foreground w-14">Angle</span>
                        <Slider min={0} max={360} step={5} value={[shape.angle]} onValueChange={(v) => updateShape(shape.id, 'angle', v[0])} />
                        <span className="text-[0.6rem] text-primary font-mono w-8">{shape.angle}°</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[0.6rem] text-muted-foreground w-14">Rotate</span>
                        <Slider min={0} max={360} step={5} value={[shape.rotation]} onValueChange={(v) => updateShape(shape.id, 'rotation', v[0])} />
                        <span className="text-[0.6rem] text-primary font-mono w-8">{shape.rotation}°</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
              <button
                onClick={() => svgRef.current && exportSVG(svgRef.current, 'mandala')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                <Download className="w-3 h-3" /> SVG
              </button>
              <button
                onClick={() => svgRef.current && exportPNG(svgRef.current, 'mandala')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                <Download className="w-3 h-3" /> PNG
              </button>
              <button
                onClick={clearAll}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-red-700/40 rounded-lg text-red-400 hover:bg-red-900/20 transition-colors ml-auto"
              >
                <Trash2 className="w-3 h-3" /> Clear All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
