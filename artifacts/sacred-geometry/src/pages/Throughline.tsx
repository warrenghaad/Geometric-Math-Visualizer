import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavBar } from '@/components/NavBar';
import { MathFormula } from '@/components/MathFormula';
import { SHAPE_THROUGHLINES, type UniversalShape, type CivilizationNode } from '@/lib/throughline-data';
import { generateCivSvg, generateDimExpansionSvg } from '@/lib/throughline-svg';

const SHAPES: { id: UniversalShape; symbol: string; name: string }[] = [
  { id: 'point', symbol: '•', name: 'Point' },
  { id: 'line', symbol: '─', name: 'Line' },
  { id: 'triangle', symbol: '△', name: 'Triangle' },
  { id: 'circle', symbol: '○', name: 'Circle' },
  { id: 'square', symbol: '□', name: 'Square' },
  { id: 'spiral', symbol: '◎', name: 'Spiral' },
  { id: 'arch', symbol: '⌒', name: 'Arch' },
];

function CivCard({ civ, shape, index, isExpanded, onToggle }: {
  civ: CivilizationNode;
  shape: UniversalShape;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const svgContent = useMemo(() => generateCivSvg(shape, civ.id, civ.accentHsl), [shape, civ.id, civ.accentHsl]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative"
    >
      <button
        onClick={onToggle}
        className={`w-full text-left rounded-xl transition-all duration-300 overflow-hidden border ${
          isExpanded
            ? 'bg-white/[0.06] border-primary/30'
            : 'bg-white/[0.03] border-white/[0.06] hover:border-primary/20 hover:bg-white/[0.05]'
        }`}
      >
        <div className="flex items-start gap-4 p-4">
          <div className="w-[72px] h-[72px] rounded-lg flex-shrink-0 overflow-hidden border border-white/10 bg-background/80">
            <svg viewBox="0 0 100 100" className="w-full h-full" dangerouslySetInnerHTML={{ __html: svgContent }} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: civ.accentHsl }} />
              <h4 className="text-sm font-medium text-foreground truncate">{civ.name}</h4>
              <span className="text-xs text-muted-foreground ml-auto flex-shrink-0">{civ.era}</span>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{civ.permutation}</p>
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 space-y-3 border-t border-white/[0.06] pt-3">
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
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {index < 6 && (
        <div className="absolute left-[52px] -bottom-[2px] w-px h-[2px] bg-gradient-to-b from-primary/30 to-transparent" />
      )}
    </motion.div>
  );
}

export default function Throughline() {
  const [selectedShape, setSelectedShape] = useState<UniversalShape>('triangle');
  const [expandedCiv, setExpandedCiv] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<'timeline' | 'dimensions' | 'transforms'>('timeline');

  const throughline = useMemo(
    () => SHAPE_THROUGHLINES.find(s => s.id === selectedShape)!,
    [selectedShape]
  );

  return (
    <div className="min-h-screen bg-background pt-14">
      <NavBar />

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-6">
        <motion.div
          key={selectedShape}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl md:text-4xl font-display text-foreground mb-2">
            Geometric Throughline
          </h1>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            How the same shape evolves across civilizations — timeless, ubiquitous, eternally evolving
          </p>
        </motion.div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]">
            {SHAPES.map(s => (
              <button
                key={s.id}
                onClick={() => { setSelectedShape(s.id); setExpandedCiv(null); }}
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
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-4">
              {(['timeline', 'dimensions', 'transforms'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActivePanel(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    activePanel === tab
                      ? 'bg-primary/15 text-primary border border-primary/30'
                      : 'text-muted-foreground hover:text-foreground hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {tab === 'timeline' ? 'Civilization Timeline' : tab === 'dimensions' ? 'Dimensional Expansion' : 'Transformations'}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activePanel === 'timeline' && (
                <motion.div
                  key="timeline"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="relative">
                    <div className="absolute left-[52px] top-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-primary/10 to-transparent pointer-events-none" />

                    <div className="space-y-2">
                      {throughline.civilizations.map((civ, i) => (
                        <CivCard
                          key={`${selectedShape}-${civ.id}`}
                          civ={civ}
                          shape={selectedShape}
                          index={i}
                          isExpanded={expandedCiv === civ.id}
                          onToggle={() => setExpandedCiv(expandedCiv === civ.id ? null : civ.id)}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activePanel === 'dimensions' && (
                <motion.div
                  key="dimensions"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {throughline.dimensionalExpansions.map((exp, i) => {
                      const svgContent = generateDimExpansionSvg(selectedShape, exp.operation);
                      return (
                        <motion.div
                          key={`${selectedShape}-dim-${i}`}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.1 }}
                          className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 hover:border-primary/20 transition-colors"
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-[64px] h-[64px] rounded-lg border border-white/10 bg-background/80 flex-shrink-0">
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
                  </div>
                </motion.div>
              )}

              {activePanel === 'transforms' && (
                <motion.div
                  key="transforms"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {throughline.transformations.map((t, i) => (
                      <motion.div
                        key={`${selectedShape}-trans-${i}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 hover:border-primary/20 transition-colors"
                      >
                        <h4 className="text-sm font-medium text-primary mb-1">{t.name}</h4>
                        <p className="text-xs text-muted-foreground mb-2">{t.description}</p>
                        <div className="bg-background/60 rounded-lg px-3 py-2 overflow-x-auto">
                          <MathFormula formula={t.mathLatex} displayMode={false} className="text-sm" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-full lg:w-[340px] flex-shrink-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedShape}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="sticky top-20 space-y-4"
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

                <div className="rounded-xl bg-gradient-to-br from-primary/[0.08] to-transparent border border-primary/15 p-4">
                  <p className="text-xs text-foreground/70 leading-relaxed italic font-serif">
                    "The {throughline.name.toLowerCase()} is <strong className="text-primary">timeless</strong> — it appears in every civilization. It is <strong className="text-primary">ubiquitous</strong> — found in nature, art, architecture, and technology. And it is <strong className="text-primary">eternally evolving</strong> — each culture discovers new truths by organizing it differently."
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
