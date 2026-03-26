import React, { useState, useRef } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, Download } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { exportSVG, exportPNG } from '@/lib/export-utils';

type MotifType = 'islamic-star' | 'persian-girih' | 'greek-meander' | 'mesopotamian-rosette';

interface MotifConfig {
  id: MotifType;
  name: string;
  tradition: string;
  description: string;
}

const MOTIFS: MotifConfig[] = [
  { id: 'islamic-star', name: 'Star & Cross Tiling', tradition: 'Islamic', description: 'Interlocking stars and crosses forming an infinite tessellation based on octagonal geometry.' },
  { id: 'persian-girih', name: 'Girih Strapwork', tradition: 'Persian', description: 'Overlapping geometric strapwork creating intricate star patterns from decagonal symmetry.' },
  { id: 'greek-meander', name: 'Greek Key / Meander', tradition: 'Hellenic', description: 'The continuous key pattern symbolizing infinity and the eternal flow of things.' },
  { id: 'mesopotamian-rosette', name: 'Rosette Pattern', tradition: 'Mesopotamian', description: 'Circular petal arrangements found on Assyrian palace reliefs and cylinder seals.' },
];

function generateIslamicStar(reps: number, scale: number, lineWeight: number): string {
  const s = scale;
  const elements: string[] = [];
  const gold = 'hsl(43, 74%, 49%)';
  const teal = 'hsl(180, 60%, 35%)';

  for (let row = 0; row < reps; row++) {
    for (let col = 0; col < reps; col++) {
      const cx = col * s * 2 + s;
      const cy = row * s * 2 + s;

      const starPts = Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        const r = s * 0.85;
        return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
      });

      for (let i = 0; i < 8; i++) {
        elements.push(`<line x1="${starPts[i].split(',')[0]}" y1="${starPts[i].split(',')[1]}" x2="${starPts[(i + 3) % 8].split(',')[0]}" y2="${starPts[(i + 3) % 8].split(',')[1]}" stroke="${gold}" stroke-width="${lineWeight}" opacity="0.8"/>`);
      }

      const innerPts = Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        const r = s * 0.45;
        return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
      }).join(' ');
      elements.push(`<polygon points="${innerPts}" fill="none" stroke="${teal}" stroke-width="${lineWeight * 0.7}" opacity="0.5"/>`);
    }
  }
  return elements.join('\n');
}

function generatePersianGirih(reps: number, scale: number, lineWeight: number): string {
  const s = scale;
  const elements: string[] = [];
  const gold = 'hsl(43, 74%, 49%)';
  const lapis = 'hsl(215, 50%, 45%)';

  for (let row = 0; row < reps; row++) {
    for (let col = 0; col < reps; col++) {
      const cx = col * s * 1.8 + s + (row % 2 === 0 ? 0 : s * 0.9);
      const cy = row * s * 1.6 + s;

      const pts10 = Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        return { x: cx + s * 0.8 * Math.cos(a), y: cy + s * 0.8 * Math.sin(a) };
      });

      for (let i = 0; i < 10; i += 2) {
        const next = (i + 4) % 10;
        elements.push(`<line x1="${pts10[i].x.toFixed(1)}" y1="${pts10[i].y.toFixed(1)}" x2="${pts10[next].x.toFixed(1)}" y2="${pts10[next].y.toFixed(1)}" stroke="${gold}" stroke-width="${lineWeight}" opacity="0.7"/>`);
      }
      for (let i = 1; i < 10; i += 2) {
        const next = (i + 4) % 10;
        elements.push(`<line x1="${pts10[i].x.toFixed(1)}" y1="${pts10[i].y.toFixed(1)}" x2="${pts10[next].x.toFixed(1)}" y2="${pts10[next].y.toFixed(1)}" stroke="${lapis}" stroke-width="${lineWeight * 0.8}" opacity="0.5"/>`);
      }

      const innerPts = Array.from({ length: 5 }, (_, i) => {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        return `${cx + s * 0.35 * Math.cos(a)},${cy + s * 0.35 * Math.sin(a)}`;
      }).join(' ');
      elements.push(`<polygon points="${innerPts}" fill="none" stroke="${gold}" stroke-width="${lineWeight * 0.6}" opacity="0.4"/>`);
    }
  }
  return elements.join('\n');
}

function generateGreekMeander(reps: number, scale: number, lineWeight: number): string {
  const u = scale * 0.15;
  const elements: string[] = [];
  const gold = 'hsl(43, 74%, 49%)';

  for (let row = 0; row < Math.min(reps, 4); row++) {
    const yBase = row * u * 8 + u * 3;

    for (let col = 0; col < reps; col++) {
      const x = col * u * 4 + u;
      elements.push(`<path d="M${x},${yBase} L${x},${yBase + u * 3} L${x + u * 3},${yBase + u * 3} L${x + u * 3},${yBase + u} L${x + u},${yBase + u} L${x + u},${yBase + u * 2} L${x + u * 2},${yBase + u * 2} L${x + u * 2},${yBase}" fill="none" stroke="${gold}" stroke-width="${lineWeight}" opacity="0.8"/>`);
    }

    elements.push(`<line x1="${u}" y1="${yBase - u * 0.5}" x2="${reps * u * 4 + u}" y2="${yBase - u * 0.5}" stroke="${gold}" stroke-width="${lineWeight * 0.5}" opacity="0.3"/>`);
    elements.push(`<line x1="${u}" y1="${yBase + u * 3.5}" x2="${reps * u * 4 + u}" y2="${yBase + u * 3.5}" stroke="${gold}" stroke-width="${lineWeight * 0.5}" opacity="0.3"/>`);
  }

  return elements.join('\n');
}

function generateMesopotamianRosette(reps: number, scale: number, lineWeight: number): string {
  const s = scale;
  const elements: string[] = [];
  const gold = 'hsl(43, 74%, 49%)';
  const clay = 'hsl(15, 50%, 45%)';

  for (let row = 0; row < reps; row++) {
    for (let col = 0; col < reps; col++) {
      const cx = col * s * 2.2 + s * 1.1;
      const cy = row * s * 2.2 + s * 1.1;

      elements.push(`<circle cx="${cx}" cy="${cy}" r="${s * 0.9}" fill="none" stroke="${gold}" stroke-width="${lineWeight * 0.5}" opacity="0.3"/>`);

      const petals = 8;
      for (let i = 0; i < petals; i++) {
        const a = (i * 2 * Math.PI) / petals;
        const px = cx + s * 0.45 * Math.cos(a);
        const py = cy + s * 0.45 * Math.sin(a);
        const rotDeg = (a * 180) / Math.PI;
        elements.push(`<ellipse cx="${px}" cy="${py}" rx="${s * 0.18}" ry="${s * 0.4}" fill="none" stroke="${gold}" stroke-width="${lineWeight}" opacity="0.7" transform="rotate(${rotDeg.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})"/>`);
      }

      elements.push(`<circle cx="${cx}" cy="${cy}" r="${s * 0.15}" fill="none" stroke="${clay}" stroke-width="${lineWeight * 0.8}" opacity="0.6"/>`);
    }
  }
  return elements.join('\n');
}

function generateMotif(type: MotifType, reps: number, scale: number, lineWeight: number): { svg: string; vw: number; vh: number } {
  switch (type) {
    case 'islamic-star':
      return { svg: generateIslamicStar(reps, scale, lineWeight), vw: reps * scale * 2, vh: reps * scale * 2 };
    case 'persian-girih':
      return { svg: generatePersianGirih(reps, scale, lineWeight), vw: reps * scale * 2, vh: reps * scale * 1.8 };
    case 'greek-meander': {
      const u = scale * 0.15;
      return { svg: generateGreekMeander(reps, scale, lineWeight), vw: reps * u * 4 + u * 2, vh: Math.min(reps, 4) * u * 8 + u * 2 };
    }
    case 'mesopotamian-rosette':
      return { svg: generateMesopotamianRosette(reps, scale, lineWeight), vw: reps * scale * 2.2, vh: reps * scale * 2.2 };
  }
}

export default function CulturalMotifs() {
  const [selectedMotif, setSelectedMotif] = useState<MotifType>('islamic-star');
  const [reps, setReps] = useState(4);
  const [scale, setScale] = useState(60);
  const [lineWeight, setLineWeight] = useState(1.5);
  const svgRef = useRef<SVGSVGElement>(null);

  const motifConfig = MOTIFS.find((m) => m.id === selectedMotif)!;
  const generated = generateMotif(selectedMotif, reps, scale, lineWeight);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-7xl mx-auto px-4 pt-8">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="font-serif uppercase tracking-widest text-sm">Home</span>
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-display text-primary mb-2">Cultural Motifs</h1>
          <p className="text-muted-foreground text-sm">Parameterized generators for classic geometric patterns across traditions</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {MOTIFS.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMotif(m.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                selectedMotif === m.id
                  ? 'border-primary bg-primary/10'
                  : 'border-border/50 hover:border-foreground/30 glass-panel'
              }`}
            >
              <span className="text-[0.6rem] text-primary/60 uppercase tracking-widest font-serif">{m.tradition}</span>
              <h3 className={`text-sm font-serif mt-1 ${selectedMotif === m.id ? 'text-primary' : 'text-foreground'}`}>{m.name}</h3>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          <div className="glass-panel rounded-2xl p-4 border border-border/50 flex items-center justify-center overflow-hidden">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${generated.vw} ${generated.vh}`}
              className="w-full max-h-[600px]"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
            >
              <rect width={generated.vw} height={generated.vh} fill="hsl(230, 45%, 6%)" />
              <g dangerouslySetInnerHTML={{ __html: generated.svg }} />
            </svg>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-border/50 space-y-5">
            <div>
              <h3 className="font-serif text-primary text-lg mb-1">{motifConfig.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{motifConfig.description}</p>
            </div>

            <div>
              <h4 className="font-serif text-primary uppercase tracking-widest text-xs mb-3">Repetitions</h4>
              <div className="flex items-center gap-3">
                <span className="font-mono text-primary bg-primary/10 px-2 py-1 rounded text-sm w-12 text-center">{reps}</span>
                <Slider min={1} max={8} step={1} value={[reps]} onValueChange={(v) => setReps(v[0])} />
              </div>
            </div>

            <div>
              <h4 className="font-serif text-primary uppercase tracking-widest text-xs mb-3">Scale</h4>
              <div className="flex items-center gap-3">
                <span className="font-mono text-primary bg-primary/10 px-2 py-1 rounded text-sm w-12 text-center">{scale}</span>
                <Slider min={30} max={120} step={5} value={[scale]} onValueChange={(v) => setScale(v[0])} />
              </div>
            </div>

            <div>
              <h4 className="font-serif text-primary uppercase tracking-widest text-xs mb-3">Line Weight</h4>
              <div className="flex items-center gap-3">
                <span className="font-mono text-primary bg-primary/10 px-2 py-1 rounded text-sm w-12 text-center">{lineWeight.toFixed(1)}</span>
                <Slider min={0.5} max={4} step={0.5} value={[lineWeight]} onValueChange={(v) => setLineWeight(v[0])} />
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-border/50">
              <button
                onClick={() => svgRef.current && exportSVG(svgRef.current, `motif-${selectedMotif}`)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                <Download className="w-3 h-3" /> SVG
              </button>
              <button
                onClick={() => svgRef.current && exportPNG(svgRef.current, `motif-${selectedMotif}`)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                <Download className="w-3 h-3" /> PNG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
