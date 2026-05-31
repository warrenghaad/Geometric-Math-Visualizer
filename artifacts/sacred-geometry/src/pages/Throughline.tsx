import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavBar } from '@/components/NavBar';
import { MathFormula } from '@/components/MathFormula';
import { SHAPE_THROUGHLINES, type UniversalShape, type CivilizationNode } from '@/lib/throughline-data';
import { generateCivSvgAnimated, generateDimExpansionSvg } from '@/lib/throughline-svg';

function generateTransformSvg(transformName: string): string {
  const c = 'hsl(43,74%,49%)';
  const cf = 'hsla(43,74%,49%,0.3)';
  switch (transformName) {
    case 'Rotate':
      return `<polygon points="50,20 35,55 65,55" fill="none" stroke="${cf}" stroke-width="1.5"/>
        <polygon points="50,20 35,55 65,55" fill="none" stroke="${c}" stroke-width="1.5" transform="rotate(60 50 50)"/>
        <polygon points="50,20 35,55 65,55" fill="none" stroke="${c}" stroke-width="1" opacity="0.4" transform="rotate(120 50 50)"/>
        <path d="M 70,30 A 25 25 0 0 1 70,70" fill="none" stroke="${c}" stroke-width="1" stroke-dasharray="3 2"/>
        <polygon points="72,68 70,74 66,68" fill="${c}"/>`;
    case 'Translate':
      return `<polygon points="20,35 12,55 28,55" fill="none" stroke="${cf}" stroke-width="1.5"/>
        <polygon points="40,35 32,55 48,55" fill="none" stroke="${c}" stroke-width="1.5"/>
        <polygon points="60,35 52,55 68,55" fill="none" stroke="${c}" stroke-width="1.5"/>
        <polygon points="80,35 72,55 88,55" fill="none" stroke="${c}" stroke-width="1" opacity="0.4"/>
        <line x1="15" y1="65" x2="85" y2="65" stroke="${c}" stroke-width="1" stroke-dasharray="3 2"/>
        <polygon points="83,62 89,65 83,68" fill="${c}"/>`;
    case 'Reflect':
      return `<polygon points="30,25 18,55 42,55" fill="none" stroke="${c}" stroke-width="1.5"/>
        <polygon points="70,25 82,55 58,55" fill="none" stroke="${c}" stroke-width="1.5"/>
        <line x1="50" y1="15" x2="50" y2="85" stroke="${c}" stroke-width="1" stroke-dasharray="4 3"/>`;
    case 'Scale':
      return `<polygon points="50,15 30,65 70,65" fill="none" stroke="${c}" stroke-width="1.5"/>
        <polygon points="50,30 38,60 62,60" fill="none" stroke="${cf}" stroke-width="1"/>
        <polygon points="50,38 42,56 58,56" fill="none" stroke="${cf}" stroke-width="0.8" opacity="0.5"/>`;
    case 'Combine':
      return `<polygon points="25,30 18,50 32,50" fill="none" stroke="${cf}" stroke-width="1"/>
        <polygon points="50,20 40,48 60,48" fill="none" stroke="${c}" stroke-width="1.5" transform="rotate(30 50 40)"/>
        <polygon points="72,25 62,50 82,50" fill="none" stroke="${c}" stroke-width="1" opacity="0.6" transform="rotate(60 72 40)"/>
        <path d="M 20,65 Q 50,55 80,65" fill="none" stroke="${c}" stroke-width="1" stroke-dasharray="3 2"/>
        <text x="50" y="80" text-anchor="middle" fill="${c}" font-size="8" font-family="serif">T∘R∘S</text>`;
    default:
      return `<circle cx="50" cy="50" r="20" fill="none" stroke="${c}" stroke-width="1.5"/>`;
  }
}

const SHAPES: { id: UniversalShape; symbol: string; name: string }[] = [
  { id: 'point', symbol: '•', name: 'Point' },
  { id: 'line', symbol: '─', name: 'Line' },
  { id: 'triangle', symbol: '△', name: 'Triangle' },
  { id: 'circle', symbol: '○', name: 'Circle' },
  { id: 'square', symbol: '□', name: 'Square' },
  { id: 'spiral', symbol: '◎', name: 'Spiral' },
  { id: 'arch', symbol: '⌒', name: 'Arch' },
];

const NODE_POSITIONS = [
  { angle: -120, radius: 0.92, labelSide: 'left' as const },
  { angle: -80,  radius: 0.88, labelSide: 'left' as const },
  { angle: -40,  radius: 0.85, labelSide: 'left' as const },
  { angle: 0,    radius: 0.82, labelSide: 'right' as const },
  { angle: 40,   radius: 0.85, labelSide: 'right' as const },
  { angle: 80,   radius: 0.88, labelSide: 'right' as const },
  { angle: 120,  radius: 0.92, labelSide: 'right' as const },
];

function RadialTimeline({
  shape,
  civilizations,
  selectedCiv,
  onSelectCiv,
}: {
  shape: UniversalShape;
  civilizations: CivilizationNode[];
  selectedCiv: string | null;
  onSelectCiv: (id: string | null) => void;
}) {
  const throughline = SHAPE_THROUGHLINES.find(s => s.id === shape)!;
  const size = 600;
  const cx = size / 2;
  const cy = size / 2;
  const hubR = 52;

  const nodes = useMemo(() => {
    return civilizations.map((civ, i) => {
      const pos = NODE_POSITIONS[i];
      const rad = (pos.angle * Math.PI) / 180;
      const r = pos.radius * (size / 2 - 60);
      const x = cx + r * Math.sin(rad);
      const y = cy - r * Math.cos(rad);
      return { civ, x, y, labelSide: pos.labelSide, angle: pos.angle };
    });
  }, [civilizations, size, cx, cy]);

  return (
    <div className="relative w-full max-w-[600px] mx-auto">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-auto">
        {[0.35, 0.55, 0.75].map((r, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r * (size / 2 - 40)}
            fill="none"
            stroke="hsla(43,74%,49%,0.06)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        ))}

        {nodes.map(({ civ, x, y }, i) => {
          const isSelected = selectedCiv === civ.id;
          return (
            <g key={civ.id}>
              <line
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke={isSelected ? civ.accentHsl : 'hsla(43,74%,49%,0.12)'}
                strokeWidth={isSelected ? 2 : 1}
                strokeDasharray={isSelected ? undefined : '6 4'}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="200"
                  to="0"
                  dur="1.5s"
                  begin={`${i * 0.15}s`}
                  fill="freeze"
                />
              </line>

              {!isSelected && (
                <circle
                  cx={cx + (x - cx) * 0.5}
                  cy={cy + (y - cy) * 0.5}
                  r="1.5"
                  fill={civ.accentHsl}
                  opacity="0.4"
                />
              )}
            </g>
          );
        })}

        <circle cx={cx} cy={cy} r={hubR + 6} fill="none" stroke="hsla(43,74%,49%,0.15)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={hubR} fill="hsl(222,47%,9%)" stroke="hsl(43,74%,49%)" strokeWidth="2" />
        <text
          x={cx}
          y={cy - 8}
          textAnchor="middle"
          dominantBaseline="central"
          fill="hsl(43,74%,49%)"
          fontSize="28"
          fontFamily="serif"
        >
          {throughline.symbol}
        </text>
        <text
          x={cx}
          y={cy + 16}
          textAnchor="middle"
          dominantBaseline="central"
          fill="hsl(43,74%,49%)"
          fontSize="10"
          fontFamily="serif"
          letterSpacing="2"
        >
          {throughline.name.toUpperCase()}
        </text>

        {nodes.map(({ civ, x, y }, i) => {
          const isSelected = selectedCiv === civ.id;
          const nodeR = isSelected ? 38 : 30;

          return (
            <g
              key={`node-${civ.id}`}
              className="cursor-pointer"
              onClick={() => onSelectCiv(isSelected ? null : civ.id)}
              style={{ transition: 'transform 0.3s' }}
            >
              <circle
                cx={x}
                cy={y}
                r={nodeR + 4}
                fill="none"
                stroke={civ.accentHsl}
                strokeWidth={isSelected ? 2 : 0}
                opacity={isSelected ? 0.5 : 0}
              >
                {isSelected && (
                  <animate
                    attributeName="r"
                    values={`${nodeR + 4};${nodeR + 8};${nodeR + 4}`}
                    dur="2s"
                    repeatCount="indefinite"
                  />
                )}
              </circle>

              <circle
                cx={x}
                cy={y}
                r={nodeR}
                fill="hsl(222,47%,11%)"
                stroke={isSelected ? civ.accentHsl : 'hsla(43,74%,49%,0.2)'}
                strokeWidth={isSelected ? 2 : 1}
              />

              <clipPath id={`clip-${shape}-${civ.id}`}>
                <circle cx={x} cy={y} r={nodeR - 2} />
              </clipPath>

              <g
                clipPath={`url(#clip-${shape}-${civ.id})`}
                transform={`translate(${x - nodeR + 2}, ${y - nodeR + 2})`}
              >
                <svg
                  viewBox="0 0 100 100"
                  width={(nodeR - 2) * 2}
                  height={(nodeR - 2) * 2}
                  dangerouslySetInnerHTML={{
                    __html: generateCivSvgAnimated(shape, civ.id, civ.accentHsl),
                  }}
                />
              </g>

              <text
                x={x}
                y={y + nodeR + 14}
                textAnchor="middle"
                fill={isSelected ? civ.accentHsl : 'hsla(0,0%,85%,0.7)'}
                fontSize="9"
                fontFamily="serif"
                fontWeight={isSelected ? 'bold' : 'normal'}
                letterSpacing="1"
              >
                {civ.name.toUpperCase()}
              </text>
              <text
                x={x}
                y={y + nodeR + 25}
                textAnchor="middle"
                fill="hsla(0,0%,70%,0.5)"
                fontSize="7"
                fontFamily="serif"
              >
                {civ.era}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function CivDetailPanel({ civ, shape }: { civ: CivilizationNode; shape: UniversalShape }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl bg-white/[0.04] border p-4 space-y-3"
      style={{ borderColor: civ.accentHsl + '40' }}
    >
      <div className="flex items-center gap-3">
        <div className="w-[56px] h-[56px] rounded-lg border border-white/10 bg-background/80 flex-shrink-0">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            dangerouslySetInnerHTML={{ __html: generateCivSvgAnimated(shape, civ.id, civ.accentHsl) }}
          />
        </div>
        <div>
          <h4 className="text-sm font-medium" style={{ color: civ.accentHsl }}>{civ.name}</h4>
          <p className="text-xs text-muted-foreground">{civ.era}</p>
        </div>
      </div>

      <p className="text-xs text-foreground/80 leading-relaxed">{civ.permutation}</p>

      <div>
        <span className="text-[10px] uppercase tracking-widest text-primary/60 font-serif">Math Exposed</span>
        <p className="text-xs text-foreground/80 mt-0.5">{civ.mathExposed}</p>
        <div className="mt-1.5 bg-background/60 rounded-lg px-3 py-2 overflow-x-auto">
          <MathFormula formula={civ.mathLatex} displayMode={false} className="text-sm" />
        </div>
      </div>

      <div>
        <span className="text-[10px] uppercase tracking-widest text-primary/60 font-serif">Scientific Truth</span>
        <p className="text-xs text-foreground/80 mt-0.5">{civ.scientificTruth}</p>
      </div>

      <div>
        <span className="text-[10px] uppercase tracking-widest text-primary/60 font-serif">Invention Enabled</span>
        <p className="text-xs text-foreground/80 mt-0.5">{civ.inventionEnabled}</p>
      </div>

      {civ.deityBadge && (
        <div
          className="rounded-xl border p-3 space-y-2"
          style={{ borderColor: civ.accentHsl + '55', background: civ.accentHsl.replace('hsl(', 'hsla(').replace(')', ', 0.06)') }}
        >
          <div className="flex items-start gap-2.5">
            <span className="text-2xl leading-none mt-0.5">{civ.deityBadge.symbol}</span>
            <div className="min-w-0">
              <p className="text-xs font-bold leading-tight" style={{ color: civ.accentHsl }}>{civ.deityBadge.deity}</p>
              <p className="text-[10px] text-muted-foreground leading-snug mt-0.5">{civ.deityBadge.role}</p>
            </div>
          </div>
          <p className="text-[11px] text-foreground/70 leading-relaxed">{civ.deityBadge.culturalUse}</p>
        </div>
      )}
    </motion.div>
  );
}

export default function Throughline() {
  const [selectedShape, setSelectedShape] = useState<UniversalShape>('triangle');
  const [selectedCiv, setSelectedCiv] = useState<string | null>(null);
  const [sidebarTab, setSidebarTab] = useState<'details' | 'dimensions' | 'transforms'>('details');

  const throughline = useMemo(
    () => SHAPE_THROUGHLINES.find(s => s.id === selectedShape)!,
    [selectedShape]
  );

  const selectedCivData = useMemo(
    () => throughline.civilizations.find(c => c.id === selectedCiv) ?? null,
    [throughline, selectedCiv]
  );

  const handleShapeChange = useCallback((id: UniversalShape) => {
    setSelectedShape(id);
    setSelectedCiv(null);
    setSidebarTab('details');
  }, []);

  return (
    <div className="min-h-screen bg-background pt-14">
      <NavBar />

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-6">
        <motion.div
          key={selectedShape}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-4"
        >
          <h1 className="text-3xl md:text-4xl font-display text-foreground mb-2">
            Geometric Throughline
          </h1>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            How the same shape evolves across civilizations — timeless, ubiquitous, eternally evolving
          </p>
        </motion.div>

        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]">
            {SHAPES.map(s => (
              <button
                key={s.id}
                onClick={() => handleShapeChange(s.id)}
                className={`relative flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg transition-all duration-200 min-w-[56px] ${
                  selectedShape === s.id
                    ? 'bg-primary/15 text-primary border border-primary/30'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.05] border border-transparent'
                }`}
              >
                <span className="text-lg leading-none">{s.symbol}</span>
                <span className="text-[10px] font-medium">{s.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 min-w-0 flex items-start justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedShape}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-[600px]"
              >
                <RadialTimeline
                  shape={selectedShape}
                  civilizations={throughline.civilizations}
                  selectedCiv={selectedCiv}
                  onSelectCiv={setSelectedCiv}
                />
                <p className="text-center text-xs text-muted-foreground mt-2">
                  Click a civilization node to explore its permutation
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="w-full lg:w-[380px] flex-shrink-0">
            <div className="sticky top-20 space-y-4">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                {(['details', 'dimensions', 'transforms'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setSidebarTab(tab)}
                    className={`flex-1 px-2 py-1.5 rounded-md text-xs font-medium transition-all ${
                      sidebarTab === tab
                        ? 'bg-primary/15 text-primary border border-primary/30'
                        : 'text-muted-foreground hover:text-foreground hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {tab === 'details' ? 'Details' : tab === 'dimensions' ? 'Dimensions' : 'Transforms'}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {sidebarTab === 'details' && (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="rounded-xl glass-panel border-primary/20 p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-4xl">{throughline.symbol}</span>
                        <div>
                          <h2 className="text-xl font-display text-primary">{throughline.name}</h2>
                          <p className="text-xs text-muted-foreground">Universal geometric element</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="rounded-lg bg-primary/[0.06] border border-primary/10 p-3">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="text-[10px] uppercase tracking-widest text-primary/80 font-serif font-medium">Timeless</span>
                          </div>
                          <p className="text-xs text-foreground/70 leading-relaxed">
                            Appears across {throughline.civilizations.length} civilizations spanning 5,000+ years
                          </p>
                        </div>

                        <div className="rounded-lg bg-primary/[0.06] border border-primary/10 p-3">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="text-[10px] uppercase tracking-widest text-primary/80 font-serif font-medium">Ubiquitous</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {throughline.ubiquityExamples.map((ex, i) => (
                              <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-muted-foreground">
                                {ex}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-lg bg-primary/[0.06] border border-primary/10 p-3">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="text-[10px] uppercase tracking-widest text-primary/80 font-serif font-medium">Evolving</span>
                          </div>
                          <p className="text-xs text-foreground/70 leading-relaxed">
                            Each civilization permutates it differently, exposing new mathematical truths and enabling new inventions
                          </p>
                        </div>
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      {selectedCivData ? (
                        <CivDetailPanel key={selectedCivData.id} civ={selectedCivData} shape={selectedShape} />
                      ) : (
                        <motion.div
                          key="origin"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <div className="rounded-xl glass-panel border-primary/20 p-5">
                            <h3 className="text-xs font-serif uppercase tracking-widest text-primary/80 mb-3">Origin</h3>
                            <div className="space-y-2">
                              <div>
                                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">In Nature</span>
                                <p className="text-xs text-foreground/80 mt-0.5">{throughline.naturalOrigin}</p>
                              </div>
                              <div>
                                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Human Action</span>
                                <p className="text-xs text-foreground/80 mt-0.5">{throughline.humanAction}</p>
                              </div>
                            </div>
                          </div>

                          <div className="rounded-xl bg-gradient-to-br from-primary/[0.08] to-transparent border border-primary/15 p-4 mt-4">
                            <p className="text-xs text-foreground/70 leading-relaxed italic font-serif">
                              "The {throughline.name.toLowerCase()} is <strong className="text-primary">timeless</strong> — it appears in every civilization. It is <strong className="text-primary">ubiquitous</strong> — found in nature, art, architecture, and technology. And it is <strong className="text-primary">eternally evolving</strong> — each culture discovers new truths by organizing it differently."
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {sidebarTab === 'dimensions' && (
                  <motion.div
                    key="dimensions"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    <h3 className="text-xs font-serif uppercase tracking-widest text-primary/80">
                      Dimensional Expansion
                    </h3>
                    {throughline.dimensionalExpansions.map((exp, i) => {
                      const svgContent = generateDimExpansionSvg(selectedShape, exp.operation);
                      return (
                        <motion.div
                          key={`${selectedShape}-dim-${i}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.08 }}
                          className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 hover:border-primary/20 transition-colors"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-[52px] h-[52px] rounded-lg border border-white/10 bg-background/80 flex-shrink-0">
                              <svg viewBox="0 0 100 100" className="w-full h-full" dangerouslySetInnerHTML={{ __html: svgContent }} />
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-sm font-medium text-primary">{exp.operation}</h4>
                              <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                                <span>{exp.from}</span>
                                <span className="text-primary">→</span>
                                <span className="text-foreground/80">{exp.to}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">{exp.description}</p>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}

                {sidebarTab === 'transforms' && (
                  <motion.div
                    key="transforms"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    <h3 className="text-xs font-serif uppercase tracking-widest text-primary/80">
                      Transformations
                    </h3>
                    {throughline.transformations.map((t, i) => (
                      <motion.div
                        key={`${selectedShape}-trans-${i}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.08 }}
                        className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 hover:border-primary/20 transition-colors"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-[52px] h-[52px] rounded-lg border border-white/10 bg-background/80 flex-shrink-0">
                            <svg viewBox="0 0 100 100" className="w-full h-full" dangerouslySetInnerHTML={{ __html: generateTransformSvg(t.name) }} />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-sm font-medium text-primary">{t.name}</h4>
                            <p className="text-xs text-muted-foreground leading-relaxed">{t.description}</p>
                          </div>
                        </div>
                        <div className="bg-background/60 rounded-lg px-3 py-2 overflow-x-auto">
                          <MathFormula formula={t.mathLatex} displayMode={false} className="text-sm" />
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
