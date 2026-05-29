import React, { useState, useCallback, useRef, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavBar } from '@/components/NavBar';
import { Upload, Loader2, ImageIcon, ChevronLeft, ChevronRight, Layers, Target, Slice, Repeat, Pencil, Grid3x3 } from 'lucide-react';

interface Zone {
  name: string;
  radiusRange: string;
  description: string;
}

interface Primitive {
  id: string;
  shape: string;
  zone: string;
  relativeSize: string;
  description: string;
}

interface DecompositionResult {
  imageType: string;
  symmetry: {
    type: string;
    foldCount: number;
    description: string;
  };
  boundary: {
    shape: string;
    aspectRatio: string;
  };
  zones: Zone[];
  repeatUnit: {
    type: string;
    angle: number;
    fraction: string;
    description: string;
  };
  primitives: Primitive[];
  constructionOrder: string[];
  subdivisions: string[];
  drawingInstructions: string[];
  successCondition: string;
}

interface Step {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  render: (result: DecompositionResult) => React.ReactNode;
}

function ZoneRing({ zones }: { zones: Zone[] }) {
  const size = 300;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - 10;
  const colors = [
    'hsla(43, 74%, 49%, 0.25)',
    'hsla(200, 60%, 50%, 0.2)',
    'hsla(280, 50%, 55%, 0.15)',
    'hsla(340, 50%, 50%, 0.12)',
  ];

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[300px] mx-auto">
      {[...zones].reverse().map((zone, i) => {
        const ri = zones.length - 1 - i;
        const rangeMatch = zone.radiusRange.match(/(\d+)-(\d+)/);
        const outerPct = rangeMatch ? parseInt(rangeMatch[2]) / 100 : (ri + 1) / zones.length;
        const r = maxR * outerPct;
        return (
          <circle
            key={zone.name}
            cx={cx}
            cy={cy}
            r={r}
            fill={colors[ri] || colors[0]}
            stroke="hsla(43, 74%, 49%, 0.4)"
            strokeWidth="1"
          />
        );
      })}
      <circle cx={cx} cy={cy} r="3" fill="hsl(43, 74%, 49%)" />
      {zones.map((zone, i) => {
        const rangeMatch = zone.radiusRange.match(/(\d+)-(\d+)/);
        const midPct = rangeMatch
          ? (parseInt(rangeMatch[1]) + parseInt(rangeMatch[2])) / 200
          : (i + 0.5) / zones.length;
        const y = cy - maxR * midPct;
        return (
          <text
            key={`label-${i}`}
            x={cx}
            y={y}
            textAnchor="middle"
            fill="hsla(0, 0%, 90%, 0.7)"
            fontSize="9"
            fontFamily="serif"
          >
            {zone.name}
          </text>
        );
      })}
    </svg>
  );
}

function WedgeDiagram({ foldCount, angle }: { foldCount: number; angle: number }) {
  const size = 300;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 15;

  const spokes = Array.from({ length: foldCount }, (_, i) => {
    const a = (i * 2 * Math.PI) / foldCount - Math.PI / 2;
    return {
      x2: cx + r * Math.cos(a),
      y2: cy + r * Math.sin(a),
    };
  });

  const wedgeAngleRad = (angle * Math.PI) / 180;
  const startAngle = -Math.PI / 2;
  const endAngle = startAngle + wedgeAngleRad;
  const arcX1 = cx + r * Math.cos(startAngle);
  const arcY1 = cy + r * Math.sin(startAngle);
  const arcX2 = cx + r * Math.cos(endAngle);
  const arcY2 = cy + r * Math.sin(endAngle);
  const largeArc = angle > 180 ? 1 : 0;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[300px] mx-auto">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="hsla(0, 0%, 90%, 0.2)" strokeWidth="1" />
      {spokes.map((s, i) => (
        <line
          key={i}
          x1={cx}
          y1={cy}
          x2={s.x2}
          y2={s.y2}
          stroke="hsla(0, 0%, 90%, 0.15)"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
      ))}
      <path
        d={`M ${cx} ${cy} L ${arcX1} ${arcY1} A ${r} ${r} 0 ${largeArc} 1 ${arcX2} ${arcY2} Z`}
        fill="hsla(43, 74%, 49%, 0.15)"
        stroke="hsl(43, 74%, 49%)"
        strokeWidth="1.5"
      />
      <circle cx={cx} cy={cy} r="3" fill="hsl(43, 74%, 49%)" />
      <text
        x={cx + 25}
        y={cy - 10}
        fill="hsl(43, 74%, 49%)"
        fontSize="11"
        fontFamily="serif"
      >
        {angle}°
      </text>
    </svg>
  );
}

function PrimitivesList({ primitives }: { primitives: Primitive[] }) {
  const zoneColors: Record<string, string> = {
    center: 'border-amber-500/40 bg-amber-900/20 text-amber-400',
    inner: 'border-amber-500/40 bg-amber-900/20 text-amber-400',
    middle: 'border-sky-500/40 bg-sky-900/20 text-sky-400',
    outer: 'border-purple-500/40 bg-purple-900/20 text-purple-400',
  };

  return (
    <div className="space-y-2">
      {primitives.map((p) => (
        <div
          key={p.id}
          className="flex items-start gap-3 rounded-lg bg-white/[0.03] border border-white/[0.06] p-3"
        >
          <span className={`text-[10px] px-1.5 py-0.5 rounded border ${zoneColors[p.zone] || 'border-white/20 bg-white/5 text-white/60'}`}>
            {p.zone}
          </span>
          <div className="flex-1 min-w-0">
            <span className="text-xs text-foreground font-medium">{p.shape}</span>
            <span className="text-[10px] text-muted-foreground ml-2">({p.relativeSize})</span>
            <p className="text-[11px] text-muted-foreground mt-0.5">{p.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function buildSteps(): Step[] {
  return [
    {
      id: 'overview',
      title: 'Overview',
      icon: <Layers className="w-4 h-4" />,
      description: 'What type of image is this, and what symmetry does it have?',
      render: (r) => (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
              <span className="text-[10px] font-serif uppercase tracking-widest text-primary/60">Image Type</span>
              <p className="text-sm text-foreground mt-1">{r.imageType}</p>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
              <span className="text-[10px] font-serif uppercase tracking-widest text-primary/60">Boundary</span>
              <p className="text-sm text-foreground mt-1">{r.boundary.shape} ({r.boundary.aspectRatio})</p>
            </div>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
            <span className="text-[10px] font-serif uppercase tracking-widest text-primary/60">Symmetry</span>
            <p className="text-sm text-foreground mt-1">
              {r.symmetry.type} — {r.symmetry.foldCount}-fold
            </p>
            <p className="text-xs text-muted-foreground mt-1">{r.symmetry.description}</p>
          </div>
          <p className="text-xs text-muted-foreground italic">{r.successCondition}</p>
        </div>
      ),
    },
    {
      id: 'zones',
      title: 'Concentric Zones',
      icon: <Target className="w-4 h-4" />,
      description: 'Divide the composition into concentric rings — what fills each zone?',
      render: (r) => (
        <div className="space-y-4">
          <ZoneRing zones={r.zones} />
          <div className="space-y-2">
            {r.zones.map((z, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
                <span className="text-[10px] px-1.5 py-0.5 rounded border border-primary/30 bg-primary/10 text-primary whitespace-nowrap">
                  {z.radiusRange}
                </span>
                <div>
                  <span className="text-xs text-foreground font-medium">{z.name}</span>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{z.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'wedge',
      title: 'Repeat Unit',
      icon: <Slice className="w-4 h-4" />,
      description: 'Isolate the smallest repeating slice — this is the only thing you need to draw.',
      render: (r) => (
        <div className="space-y-4">
          <WedgeDiagram foldCount={r.symmetry.foldCount} angle={r.repeatUnit.angle} />
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
            <span className="text-[10px] font-serif uppercase tracking-widest text-primary/60">Repeat Unit</span>
            <p className="text-sm text-foreground mt-1">
              {r.repeatUnit.type} — {r.repeatUnit.fraction} of the whole ({r.repeatUnit.angle}°)
            </p>
            <p className="text-xs text-muted-foreground mt-1">{r.repeatUnit.description}</p>
          </div>
        </div>
      ),
    },
    {
      id: 'primitives',
      title: 'Primitive Shapes',
      icon: <Grid3x3 className="w-4 h-4" />,
      description: 'Within one repeat unit, these are the largest primitive shapes — ignore fine detail.',
      render: (r) => <PrimitivesList primitives={r.primitives} />,
    },
    {
      id: 'construction',
      title: 'Construction Order',
      icon: <Repeat className="w-4 h-4" />,
      description: 'Build the drawing in this order — from skeleton to detail.',
      render: (r) => (
        <div className="space-y-4">
          <div className="space-y-1">
            {r.constructionOrder.map((step, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-white/[0.04] last:border-0">
                <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-xs text-muted-foreground">{step}</p>
              </div>
            ))}
          </div>
          {r.subdivisions.length > 0 && (
            <div>
              <span className="text-[10px] font-serif uppercase tracking-widest text-primary/60">Then add subdivisions:</span>
              <ul className="mt-2 space-y-1">
                {r.subdivisions.map((s, i) => (
                  <li key={i} className="text-xs text-muted-foreground/70 pl-3 border-l border-white/10">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'instructions',
      title: 'Draw It',
      icon: <Pencil className="w-4 h-4" />,
      description: 'Step-by-step instructions to reconstruct this by hand.',
      render: (r) => (
        <div className="space-y-3">
          {r.drawingInstructions.map((inst, i) => (
            <div
              key={i}
              className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4"
            >
              <p className="text-sm text-foreground leading-relaxed">{inst}</p>
            </div>
          ))}
          <div className="rounded-xl bg-primary/5 border border-primary/20 p-4 mt-4">
            <span className="text-[10px] font-serif uppercase tracking-widest text-primary/80">Success Condition</span>
            <p className="text-sm text-foreground mt-1">{r.successCondition}</p>
          </div>
        </div>
      ),
    },
  ];
}

export default function DecompositionStudio() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [remoteUrl, setRemoteUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<DecompositionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const steps = useMemo(() => buildSteps(), []);

  const MAX_FILE_SIZE = 7 * 1024 * 1024;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const incoming = params.get('image');
    if (incoming && /^https?:\/\//i.test(incoming)) {
      setRemoteUrl(incoming);
      setImageFile(null);
      setImageUrl(incoming);
      setResult(null);
      setError(null);
      setActiveStep(0);
    }
  }, []);

  const loadFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError('Image is too large. Please use an image under 7 MB.');
      return;
    }
    setRemoteUrl(null);
    setImageFile(file);
    setResult(null);
    setError(null);
    setActiveStep(0);
    setImageUrl(URL.createObjectURL(file));
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
  }, [loadFile]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) loadFile(file);
  }, [loadFile]);

  const decomposeImage = useCallback(async () => {
    if (!imageFile && !remoteUrl) return;
    setAnalyzing(true);
    setError(null);

    try {
      let body: string;

      if (imageFile) {
        const reader = new FileReader();
        const base64 = await new Promise<string>((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(imageFile);
        });
        body = JSON.stringify({
          image: base64.split(',')[1],
          mediaType: imageFile.type,
        });
      } else {
        body = JSON.stringify({ imageUrl: remoteUrl });
      }

      const apiUrl = import.meta.env.DEV
        ? '/api/decompose-image'
        : `${window.location.origin}/api/decompose-image`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      });

      if (!response.ok) {
        let msg = 'Decomposition failed. Please try again.';
        try {
          const errData = await response.json();
          if (errData?.error) msg = errData.error;
        } catch {
          /* keep default */
        }
        throw new Error(msg);
      }

      const data = await response.json();
      setResult(data);
      setActiveStep(0);
    } catch (err: any) {
      setError(err.message || 'An error occurred during decomposition');
    } finally {
      setAnalyzing(false);
    }
  }, [imageFile, remoteUrl]);

  return (
    <div className="min-h-screen bg-background pt-14">
      <NavBar />

      <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl md:text-4xl font-display text-foreground mb-1">
            Decomposition Studio
          </h1>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            Upload any geometric image — mandala, tessellation, portrait, pattern — and learn to draw it by understanding its structural skeleton
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6">
          <div className="space-y-4">
            <div
              onClick={() => !result && fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className={`rounded-2xl border-2 border-dashed transition-all min-h-[300px] flex items-center justify-center bg-white/[0.02] ${
                imageUrl
                  ? 'border-primary/20 cursor-default'
                  : 'border-border hover:border-primary/40 cursor-pointer'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              {imageUrl ? (
                <div className="relative w-full">
                  <img
                    src={imageUrl}
                    alt="Uploaded image"
                    className="w-full h-auto object-contain rounded-xl max-h-[600px] mx-auto block"
                  />
                  {!result && !analyzing && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        fileInputRef.current?.click();
                      }}
                      className="absolute top-3 right-3 text-[10px] px-2.5 py-1.5 rounded-lg bg-black/60 text-muted-foreground hover:text-foreground border border-white/10 backdrop-blur-sm transition-colors"
                    >
                      Change Image
                    </button>
                  )}
                </div>
              ) : (
                <div className="text-center p-8">
                  <ImageIcon className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground mb-1">Drop an image here or click to upload</p>
                  <p className="text-xs text-muted-foreground/50">
                    Mandalas, tessellations, portraits, tile work, architecture, or any geometric pattern
                  </p>
                </div>
              )}
            </div>

            {imageUrl && !result && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={decomposeImage}
                disabled={analyzing}
                className="w-full py-3 rounded-xl border border-primary bg-primary/10 text-primary font-serif uppercase tracking-widest text-sm hover:bg-primary/20 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Decomposing Structure...
                  </>
                ) : (
                  <>
                    <Layers className="w-4 h-4" />
                    Decompose Into Primitives
                  </>
                )}
              </motion.button>
            )}

            {error && (
              <div className="p-4 rounded-xl border border-red-700/40 bg-red-900/20 text-red-400 text-sm">
                {error}
              </div>
            )}
          </div>

          <div>
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-1 overflow-x-auto pb-2">
                    {steps.map((step, i) => (
                      <button
                        key={step.id}
                        onClick={() => setActiveStep(i)}
                        className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[10px] whitespace-nowrap transition-colors ${
                          activeStep === i
                            ? 'bg-primary/15 text-primary border border-primary/30'
                            : 'text-muted-foreground hover:text-foreground border border-transparent hover:bg-white/5'
                        }`}
                      >
                        {step.icon}
                        {step.title}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-white/[0.02] border border-white/[0.08] p-5">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-sm font-serif text-foreground">
                        {steps[activeStep].title}
                      </h3>
                      <span className="text-[10px] text-muted-foreground">
                        {activeStep + 1} / {steps.length}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4">
                      {steps[activeStep].description}
                    </p>

                    <div className="max-h-[60vh] overflow-y-auto pr-1">
                      {steps[activeStep].render(result)}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                      disabled={activeStep === 0}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </button>

                    {activeStep < steps.length - 1 ? (
                      <button
                        onClick={() => setActiveStep(activeStep + 1)}
                        className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"
                      >
                        Next
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setResult(null);
                          setImageUrl(null);
                          setImageFile(null);
                          setActiveStep(0);
                        }}
                        className="text-xs text-primary hover:text-primary/80 transition-colors"
                      >
                        Start Over
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-8 flex flex-col items-center justify-center text-center min-h-[400px]"
                >
                  <Layers className="w-10 h-10 text-primary/25 mb-4" />
                  <h3 className="font-serif text-foreground/50 mb-2">Structural Decomposition</h3>
                  <p className="text-xs text-muted-foreground/50 max-w-xs leading-relaxed">
                    Upload an image and the AI will decompose it into its geometric skeleton — 
                    center, axes, zones, repeat units, and primitive shapes — 
                    so you can learn to reconstruct it step by step.
                  </p>
                  <div className="mt-6 space-y-1.5 text-left">
                    {[
                      'Find the center and axes',
                      'Map concentric zones',
                      'Isolate the repeat unit',
                      'Identify primitive shapes',
                      'Learn the construction order',
                      'Get drawing instructions',
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-muted-foreground/40">
                        <span className="w-4 h-4 rounded-full bg-primary/10 text-primary/40 text-[9px] flex items-center justify-center">
                          {i + 1}
                        </span>
                        {item}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
