import React, { useState, useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Settings2, Info } from 'lucide-react';
import { usePattern } from '@/hooks/use-geometry-data';
import { MathFormula } from '@/components/MathFormula';
import { Slider } from '@/components/ui/slider';

// Visualizations
import { GoldenSpiral } from '@/components/visualizations/GoldenSpiral';
import { StarPolygon } from '@/components/visualizations/StarPolygon';
import { SeedOfLife } from '@/components/visualizations/SeedOfLife';
import { BabylonianRoot } from '@/components/visualizations/BabylonianRoot';

export default function PatternSandbox() {
  const [, params] = useRoute('/pattern/:id');
  const id = params?.id || '';
  const { data: pattern, isLoading } = usePattern(id);

  // State to hold parameter values
  const [paramValues, setParamValues] = useState<Record<string, number>>({});

  // Initialize parameter values when pattern loads
  useEffect(() => {
    if (pattern) {
      const initial: Record<string, number> = {};
      pattern.params.forEach(p => {
        initial[p.id] = p.defaultValue;
      });
      setParamValues(initial);
    }
  }, [pattern]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!pattern) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-8">
        <h1 className="text-4xl font-display text-primary mb-4">Pattern Not Found</h1>
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
          Return to Gallery
        </Link>
      </div>
    );
  }

  const handleParamChange = (paramId: string, value: number) => {
    setParamValues(prev => ({ ...prev, [paramId]: value }));
  };

  // Render the correct visualization based on ID
  const renderVisualization = () => {
    switch (pattern.id) {
      case 'golden-spiral':
        return <GoldenSpiral iterations={paramValues['iterations'] || 8} />;
      case 'star-polygon':
        return <StarPolygon points={paramValues['points'] || 10} step={paramValues['step'] || 3} />;
      case 'seed-of-life':
        return <SeedOfLife layers={paramValues['layers'] || 2} radius={paramValues['radius'] || 40} />;
      case 'babylonian-root':
        return <BabylonianRoot precision={paramValues['precision'] || 3} />;
      default:
        return <div className="text-muted-foreground">Visualization coming soon</div>;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row overflow-hidden relative">
      
      {/* Main Visualization Area */}
      <div className="flex-1 relative flex flex-col">
        <div className="absolute top-6 left-6 z-10">
          <Link href={`/tradition/${pattern.traditionId}`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors bg-background/50 px-4 py-2 rounded-full backdrop-blur-md border border-border/50">
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center p-8 md:p-12 relative overflow-hidden">
          {/* Subtle background radial for the visualization */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.05)_0%,transparent_60%)] pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={pattern.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full max-w-4xl max-h-[80vh]"
            >
              {renderVisualization()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Control Panel (Sidebar on desktop, bottom sheet on mobile) */}
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        className="w-full md:w-[400px] glass-panel border-l border-t-0 md:border-l border-primary/20 flex flex-col z-20 h-[50vh] md:h-screen shadow-[-10px_0_30px_-10px_rgba(0,0,0,0.5)] overflow-y-auto"
      >
        <div className="p-8 flex flex-col gap-8 h-full">
          <div>
            <h1 className="text-3xl font-display text-primary mb-2">{pattern.name}</h1>
            <p className="text-muted-foreground leading-relaxed">{pattern.description}</p>
          </div>

          <div className="glass-panel bg-black/40 rounded-xl p-6 border border-primary/10">
            <div className="flex items-center gap-2 text-primary/80 mb-4 font-serif text-sm uppercase tracking-widest">
              <Info className="w-4 h-4" />
              <h2>Mathematical Formula</h2>
            </div>
            <div className="overflow-x-auto pb-4">
               <MathFormula formula={pattern.formula} />
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-6">
            <div className="flex items-center gap-2 text-primary/80 font-serif text-sm uppercase tracking-widest border-b border-border/50 pb-2">
              <Settings2 className="w-4 h-4" />
              <h2>Parameters</h2>
            </div>
            
            {pattern.params.map(param => (
              <div key={param.id} className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <label className="text-sm font-medium text-foreground">{param.name}</label>
                    <p className="text-xs text-muted-foreground mt-1">{param.description}</p>
                  </div>
                  <span className="font-mono text-primary bg-primary/10 px-2 py-1 rounded text-sm">
                    {paramValues[param.id]}
                  </span>
                </div>
                <Slider
                  min={param.min}
                  max={param.max}
                  step={param.step}
                  value={[paramValues[param.id] || param.defaultValue]}
                  onValueChange={(vals) => handleParamChange(param.id, vals[0])}
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
