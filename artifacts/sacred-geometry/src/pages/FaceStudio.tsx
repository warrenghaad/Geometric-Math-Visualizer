import { useState, useCallback, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { NavBar } from '@/components/NavBar';
import HeadBlueprint from '@/components/HeadBlueprint';
import {
  DEFAULT_PARAMS,
  PRESETS,
  applyPreset,
  type FaceParams,
  type FaceProportions,
  type FaceExpressions,
  type FaceStyleParams,
  type FaceStyle,
} from '@/lib/face-geometry';
import { ChevronDown } from 'lucide-react';

const HeadScene = lazy(() => import('@/components/HeadScene'));

const PROPORTION_SLIDERS: { key: keyof FaceProportions; label: string }[] = [
  { key: 'headWidth', label: 'Head Width' },
  { key: 'headHeight', label: 'Head Height' },
  { key: 'foreheadHeight', label: 'Forehead' },
  { key: 'eyeSpacing', label: 'Eye Spacing' },
  { key: 'eyeSize', label: 'Eye Size' },
  { key: 'noseLength', label: 'Nose Length' },
  { key: 'noseWidth', label: 'Nose Width' },
  { key: 'jawWidth', label: 'Jaw Width' },
  { key: 'jawAngle', label: 'Jaw Angle' },
  { key: 'chinProminence', label: 'Chin' },
  { key: 'mouthWidth', label: 'Mouth Width' },
  { key: 'earSize', label: 'Ear Size' },
  { key: 'neckWidth', label: 'Neck Width' },
];

const EXPRESSION_SLIDERS: { key: keyof FaceExpressions; label: string }[] = [
  { key: 'browRaise', label: 'Brow Raise' },
  { key: 'browFurrow', label: 'Brow Furrow' },
  { key: 'eyeOpenness', label: 'Eye Openness' },
  { key: 'smile', label: 'Smile / Frown' },
  { key: 'mouthOpen', label: 'Mouth Open' },
  { key: 'nostrilFlare', label: 'Nostril Flare' },
];

const STYLES: { id: FaceStyle; label: string }[] = [
  { id: 'cubist', label: 'Cubist' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'organic', label: 'Organic' },
  { id: 'crystalline', label: 'Crystalline' },
];

const ACCENT_COLORS: { label: string; value: string }[] = [
  { label: 'Gold', value: 'hsl(43, 74%, 49%)' },
  { label: 'Amber', value: 'hsl(30, 80%, 50%)' },
  { label: 'Teal', value: 'hsl(175, 60%, 45%)' },
  { label: 'Rose', value: 'hsl(340, 65%, 55%)' },
  { label: 'Violet', value: 'hsl(270, 55%, 55%)' },
  { label: 'Silver', value: 'hsl(220, 15%, 70%)' },
];

function CollapsibleSection({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl bg-white/[0.03] border border-white/[0.06]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-xs font-serif uppercase tracking-widest text-primary/80 hover:text-primary transition-colors"
      >
        {title}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-4 pb-4 space-y-3">{children}</div>}
    </div>
  );
}

function ParamSlider({
  label,
  value,
  onChange,
  min = 0,
  max = 1,
  step = 0.01,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] text-muted-foreground w-24 flex-shrink-0">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="flex-1 h-1 appearance-none bg-white/10 rounded-full cursor-pointer accent-primary
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer
          [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
      />
      <span className="text-[10px] text-muted-foreground w-8 text-right tabular-nums">
        {Math.round(value * 100)}
      </span>
    </div>
  );
}

export default function FaceStudio() {
  const [params, setParams] = useState<FaceParams>(DEFAULT_PARAMS);

  const updateProportion = useCallback((key: keyof FaceProportions, value: number) => {
    setParams(prev => ({
      ...prev,
      proportions: { ...prev.proportions, [key]: value },
    }));
  }, []);

  const updateExpression = useCallback((key: keyof FaceExpressions, value: number) => {
    setParams(prev => ({
      ...prev,
      expressions: { ...prev.expressions, [key]: value },
    }));
  }, []);

  const updateStyle = useCallback((updates: Partial<FaceStyleParams>) => {
    setParams(prev => ({
      ...prev,
      style: { ...prev.style, ...updates },
    }));
  }, []);

  const handlePreset = useCallback((presetId: string) => {
    setParams(prev => {
      const preset = applyPreset(presetId);
      return { ...prev, proportions: preset.proportions };
    });
  }, []);

  return (
    <div className="min-h-screen bg-background pt-14">
      <NavBar />

      <div className="max-w-screen-2xl mx-auto px-4 md:px-6 py-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-4"
        >
          <h1 className="text-3xl md:text-4xl font-display text-foreground mb-1">
            Face Studio
          </h1>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Construct geometric portraits from primitives — spheres, cones, cylinders, and planes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="aspect-[4/3]">
                <Suspense
                  fallback={
                    <div className="w-full h-full rounded-xl border border-white/10 bg-[hsl(222,47%,6%)] flex items-center justify-center">
                      <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    </div>
                  }
                >
                  <HeadScene params={params} />
                </Suspense>
                <p className="text-center text-xs text-muted-foreground mt-1.5">
                  Click and drag to orbit — scroll to zoom
                </p>
              </div>

              <div>
                <h3 className="text-xs font-serif uppercase tracking-widest text-primary/60 mb-2">2D Blueprint</h3>
                <HeadBlueprint params={params} />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(PRESETS).map(([id, preset]) => (
                <button
                  key={id}
                  onClick={() => handlePreset(id)}
                  className="text-[10px] px-2.5 py-1.5 rounded-lg bg-white/5 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors border border-white/10 hover:border-primary/30"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <CollapsibleSection title="Proportions">
              {PROPORTION_SLIDERS.map(s => (
                <ParamSlider
                  key={s.key}
                  label={s.label}
                  value={params.proportions[s.key]}
                  onChange={v => updateProportion(s.key, v)}
                />
              ))}
            </CollapsibleSection>

            <CollapsibleSection title="Expressions" defaultOpen={false}>
              {EXPRESSION_SLIDERS.map(s => (
                <ParamSlider
                  key={s.key}
                  label={s.label}
                  value={params.expressions[s.key]}
                  onChange={v => updateExpression(s.key, v)}
                />
              ))}
            </CollapsibleSection>

            <CollapsibleSection title="Style" defaultOpen={false}>
              <div className="flex flex-wrap gap-1.5">
                {STYLES.map(st => (
                  <button
                    key={st.id}
                    onClick={() => updateStyle({ style: st.id })}
                    className={`text-[10px] px-2.5 py-1.5 rounded-lg transition-colors border ${
                      params.style.style === st.id
                        ? 'bg-primary/15 text-primary border-primary/30'
                        : 'bg-white/5 text-muted-foreground border-white/10 hover:border-primary/20 hover:text-foreground'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>

              <ParamSlider
                label="Angularity"
                value={params.style.angularity}
                onChange={v => updateStyle({ angularity: v })}
              />
              <ParamSlider
                label="Opacity"
                value={params.style.opacity}
                onChange={v => updateStyle({ opacity: v })}
                min={0.2}
                max={1}
              />

              <div className="flex items-center gap-3">
                <span className="text-[11px] text-muted-foreground w-24 flex-shrink-0">Wireframe</span>
                <button
                  onClick={() => updateStyle({ wireframe: !params.style.wireframe })}
                  className={`w-9 h-5 rounded-full transition-colors relative ${
                    params.style.wireframe ? 'bg-primary/40' : 'bg-white/10'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${
                      params.style.wireframe ? 'left-[18px] bg-primary' : 'left-0.5 bg-white/40'
                    }`}
                  />
                </button>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] text-muted-foreground">Accent Color</span>
                <div className="flex flex-wrap gap-1.5">
                  {ACCENT_COLORS.map(ac => (
                    <button
                      key={ac.value}
                      onClick={() => updateStyle({ accentColor: ac.value })}
                      className={`w-7 h-7 rounded-lg border-2 transition-all ${
                        params.style.accentColor === ac.value
                          ? 'border-white/60 scale-110'
                          : 'border-transparent hover:border-white/20'
                      }`}
                      style={{ backgroundColor: ac.value }}
                      title={ac.label}
                    />
                  ))}
                </div>
              </div>
            </CollapsibleSection>
          </div>
        </div>
      </div>
    </div>
  );
}
