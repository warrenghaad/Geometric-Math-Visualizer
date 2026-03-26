import React, { useState, useMemo, useRef } from 'react';
import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RotateCcw, Download } from 'lucide-react';
import {
  PRIMITIVES,
  OPERATIONS,
  DURATIONS,
  VECTOR_DIMS,
  KNOWN_COMBINATIONS,
  computeResult,
} from '@/lib/gea-engine';
import { generateResultSVG } from '@/lib/gea-svg';
import { MathFormula } from '@/components/MathFormula';
import { exportSVG, exportPNG } from '@/lib/export-utils';

const DIM_COLORS = ["#888", "#4a90d9", "#48b685", "#a67bd5"];

function DimBadge({ dim, label }: { dim: number; label?: string }) {
  const color = DIM_COLORS[Math.min(dim, 3)];
  return (
    <span
      className="inline-block rounded px-1.5 py-0.5 text-[0.65rem] ml-1 border"
      style={{ color, borderColor: `${color}55`, background: `${color}22` }}
    >
      {label || `${dim}D`}
    </span>
  );
}

function CogBar({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-48 h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, #48b685, #c9a84c, #d35f5f)" }}
          initial={{ width: 0 }}
          animate={{ width: `${(level / 5) * 100}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>
      <span className="text-xs text-primary font-mono">Level {level}</span>
    </div>
  );
}

export default function GEACalculator() {
  const [prim, setPrim] = useState<string | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [dur, setDur] = useState<string | null>(null);
  const [vec, setVec] = useState<string | null>(null);
  const [tab, setTab] = useState<"calc" | "combine">("calc");
  const svgRef = useRef<SVGSVGElement>(null);

  const result = useMemo(() => computeResult(prim, op, dur, vec), [prim, op, dur, vec]);
  const svgGeometry = useMemo(
    () => (prim && op && dur && vec ? generateResultSVG(prim, op, dur, vec) : null),
    [prim, op, dur, vec]
  );

  const reset = () => {
    setPrim(null);
    setOp(null);
    setDur(null);
    setVec(null);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-4xl mx-auto px-4 pt-8">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="font-serif uppercase tracking-widest text-sm">Home</span>
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-display text-primary mb-2">GEA Construction Grammar</h1>
          <p className="text-muted-foreground font-mono text-sm tracking-[0.25em]">
            PRIMITIVE + OPERATION + DURATION + VECTOR = F(ge)
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 mb-8">
          {([["calc", "Single Primitive"], ["combine", "Combinations (GEMs)"]] as const).map(([k, l]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`px-5 py-2 rounded-lg border text-sm font-serif transition-all ${
                tab === k
                  ? "border-primary text-primary bg-primary/10"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {tab === "calc" ? (
          <>
            <Section title="1. Select Primitive (GEA)">
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
                {Object.entries(PRIMITIVES).map(([k, v]) => (
                  <SelectButton key={k} active={prim === k} onClick={() => setPrim(k)}>
                    <span className="text-2xl block mb-1">{v.symbol}</span>
                    <span className="text-xs">{v.name}</span>
                    <DimBadge dim={v.dim} />
                  </SelectButton>
                ))}
              </div>
              {prim && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 p-4 rounded-lg bg-background border border-border/50"
                >
                  <p className="text-sm text-muted-foreground mb-2">
                    <span className="text-primary font-serif">Physics:</span> {PRIMITIVES[prim].physics}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {PRIMITIVES[prim].canDo.map((c) => (
                      <span key={c} className="text-[0.65rem] px-2 py-0.5 rounded border border-green-700/40 bg-green-900/20 text-green-400">{c}</span>
                    ))}
                    {PRIMITIVES[prim].cannotDo.map((c) => (
                      <span key={c} className="text-[0.65rem] px-2 py-0.5 rounded border border-red-700/40 bg-red-900/20 text-red-400">{c}</span>
                    ))}
                  </div>
                </motion.div>
              )}
            </Section>

            <Section title="2. Select Operation">
              <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2">
                {Object.entries(OPERATIONS).map(([k, v]) => (
                  <SelectButton key={k} active={op === k} onClick={() => setOp(k)}>
                    <span className="text-xl block mb-1">{v.icon}</span>
                    <span className="text-xs">{v.name}</span>
                  </SelectButton>
                ))}
              </div>
            </Section>

            <Section title="3. Select Duration">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {Object.entries(DURATIONS).map(([k, v]) => (
                  <SelectButton key={k} active={dur === k} onClick={() => setDur(k)}>
                    <span className="text-xs font-medium">{v.name}</span>
                    <span className="text-[0.6rem] text-muted-foreground block mt-0.5">{v.desc}</span>
                  </SelectButton>
                ))}
              </div>
            </Section>

            <Section title="4. Select Motion Vector Dimensionality">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {Object.entries(VECTOR_DIMS).map(([k, v]) => (
                  <SelectButton key={k} active={vec === k} onClick={() => setVec(k)}>
                    <span className="text-xs font-medium">{v.name}</span>
                    <DimBadge dim={v.dim} label={`${v.dim}D motion`} />
                  </SelectButton>
                ))}
              </div>
            </Section>

            <AnimatePresence>
              {result && svgGeometry && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-8 glass-panel rounded-2xl p-6 md:p-8 border border-primary/30"
                >
                  <div className="bg-background/80 rounded-xl p-4 mb-6 text-center border border-border/50">
                    <MathFormula
                      formula={`\\underset{\\text{${result.inputPrimitive.name}}}{${result.inputPrimitive.symbol}} \\;+\\; \\underset{\\text{${result.operation.name}}}{${result.operation.icon}} \\;+\\; \\text{${result.duration.name}} \\;+\\; \\text{${result.vector.name}} \\;=\\; \\mathbf{F(ge)}`}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-serif text-primary uppercase tracking-widest text-sm mb-4">Result Geometry</h3>
                      {result.results.map((r, i) => (
                        <div key={i} className="mb-2 flex items-start gap-2">
                          <span className="text-primary">→</span>
                          <span className="text-foreground">{r}</span>
                          <DimBadge dim={result.outputDim} label={`${result.outputDim}D output`} />
                        </div>
                      ))}

                      {result.isParallel && (
                        <div className="mt-3 p-2 rounded border border-red-700/40 bg-red-900/20 text-red-400 text-xs">
                          Parallel motion detected — does NOT increase dimensionality. Only independent motion adds a dimension.
                        </div>
                      )}

                      <h3 className="font-serif text-primary uppercase tracking-widest text-sm mt-6 mb-3">F(ge) — Functionality</h3>
                      {result.functionalities.map((f, i) => (
                        <p key={i} className="text-sm text-muted-foreground mb-1">• {f}</p>
                      ))}

                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <div>
                          <h4 className="font-serif text-primary/80 uppercase tracking-widest text-[0.65rem] mb-2">Emanation Profile</h4>
                          {result.emanations.map((e, i) => (
                            <span key={i} className="inline-block text-[0.65rem] px-2 py-0.5 rounded border border-sky-600/40 bg-sky-900/20 text-sky-400 mr-1 mb-1">{e}</span>
                          ))}
                        </div>
                        <div>
                          <h4 className="font-serif text-primary/80 uppercase tracking-widest text-[0.65rem] mb-2">Force Vectors</h4>
                          <span className="inline-block text-[0.65rem] px-2 py-0.5 rounded border border-green-600/40 bg-green-900/20 text-green-400 mr-1 mb-1">
                            Output: {result.outputDim}D geometry
                          </span>
                          <span className="inline-block text-[0.65rem] px-2 py-0.5 rounded border border-purple-600/40 bg-purple-900/20 text-purple-400 mr-1 mb-1">
                            Force: {result.forceVecDim}D (⊥ to motion)
                          </span>
                        </div>
                      </div>

                      {result.simpleMachines.length > 0 && (
                        <div className="mt-6">
                          <h4 className="font-serif text-primary uppercase tracking-widest text-[0.65rem] mb-2">Simple Machine Matches</h4>
                          {result.simpleMachines.map((m, i) => (
                            <span key={i} className="inline-block text-xs px-3 py-1 rounded border border-primary/40 bg-primary/10 text-primary mr-1 mb-1">
                              ⚙ {m}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-6">
                        <h4 className="font-serif text-primary uppercase tracking-widest text-[0.65rem] mb-2">Cognitive Complexity</h4>
                        <CogBar level={result.cogLevel} />
                        <p className="text-xs text-muted-foreground mt-1">{result.cogLabel}</p>
                        <p className="text-[0.65rem] text-muted-foreground/60 mt-0.5">
                          Construction vectors: {result.constructionVectors} independent motions
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-center">
                      <h3 className="font-serif text-primary uppercase tracking-widest text-sm mb-4">Preview</h3>
                      <div className="w-full aspect-square max-w-[280px] bg-background/60 rounded-xl border border-border/50 flex items-center justify-center relative overflow-hidden">
                        <svg
                          ref={svgRef}
                          viewBox={svgGeometry.viewBox}
                          className="w-full h-full"
                          xmlns="http://www.w3.org/2000/svg"
                          dangerouslySetInnerHTML={{ __html: svgGeometry.elements }}
                        />
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button
                          onClick={() => svgRef.current && exportSVG(svgRef.current, "gea-result")}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                        >
                          <Download className="w-3 h-3" /> SVG
                        </button>
                        <button
                          onClick={() => svgRef.current && exportPNG(svgRef.current, "gea-result")}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                        >
                          <Download className="w-3 h-3" /> PNG
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center mt-6">
                    <button
                      onClick={reset}
                      className="flex items-center gap-2 px-6 py-2 border border-primary/40 rounded-lg text-primary text-sm hover:bg-primary/10 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" /> Reset
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <Section title="Known GEA Combinations → Simple Machines & GEMs">
            <p className="text-sm text-muted-foreground mb-6">
              Every simple machine is a combination of GEAs. Construction vector complexity predicts archaeological emergence order.
            </p>

            <div className="space-y-3">
              {[...KNOWN_COMBINATIONS]
                .sort((a, b) => a.complexity - b.complexity)
                .map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-4 rounded-xl bg-background border border-border/50 hover:border-primary/30 transition-all"
                  >
                    <div className="flex flex-wrap justify-between items-start gap-2">
                      <div>
                        <span className="text-primary font-serif text-lg">
                          {PRIMITIVES[c.a]?.symbol} + {PRIMITIVES[c.b]?.symbol} → {c.name}
                        </span>
                        <p className="text-sm text-muted-foreground mt-1">{c.desc}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block text-xs px-3 py-1 rounded border border-primary/40 bg-primary/10 text-primary">
                          ⚙ {c.machine}
                        </span>
                        <p className="text-[0.65rem] text-muted-foreground/60 mt-1">
                          {c.complexity} construction vectors
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-[0.65rem] px-2 py-0.5 rounded border border-sky-600/40 bg-sky-900/20 text-sky-400">
                        {PRIMITIVES[c.a]?.name} ({OPERATIONS[c.aOp]?.name})
                      </span>
                      <span className="text-muted-foreground/40">+</span>
                      <span className="text-[0.65rem] px-2 py-0.5 rounded border border-green-600/40 bg-green-900/20 text-green-400">
                        {PRIMITIVES[c.b]?.name}
                      </span>
                    </div>
                    <div className="w-48 h-1 bg-muted rounded-full overflow-hidden mt-3">
                      <div
                        className="h-full rounded-full"
                        style={{
                          background: "linear-gradient(90deg, #48b685, #c9a84c, #d35f5f)",
                          width: `${(c.complexity / 5) * 100}%`,
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
            </div>

            <div className="mt-8 p-5 bg-background rounded-xl border border-border/50">
              <h4 className="font-serif text-primary uppercase tracking-widest text-xs mb-3">Validation</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every simple machine is a combination of GEAs. The six classical simple machines emerge from
                combinations of five GEA.Sh primitives using exactly the operations this grammar defines.
                Construction vector count tracks cognitive complexity tracks archaeological emergence order.
              </p>
              <p className="text-sm text-primary font-serif mt-3">
                Wedge (2) → Lever (2) → Inclined Plane (2) → Wheel (2-3) → Pulley (2-3) → Screw (3)
              </p>
            </div>
          </Section>
        )}
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass-panel rounded-2xl p-5 md:p-6 mb-4 border border-border/50">
      <h2 className="font-serif text-primary uppercase tracking-widest text-sm mb-4">{title}</h2>
      {children}
    </div>
  );
}

function SelectButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${
        active
          ? "border-primary bg-primary/10 text-primary"
          : "border-border/50 text-muted-foreground hover:text-foreground hover:border-foreground/30"
      }`}
    >
      {children}
    </button>
  );
}
