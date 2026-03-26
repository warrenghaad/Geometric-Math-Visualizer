import React, { useState, useCallback, useRef } from 'react';
import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Upload, Loader2, ImageIcon, Sparkles } from 'lucide-react';
import { MathFormula } from '@/components/MathFormula';

interface AnalysisResult {
  symmetryGroup: string;
  primitives: string[];
  tessellationType: string;
  ratios: string[];
  formulas: string[];
  description: string;
  culturalContext: string;
}

export default function ImageAnalysis() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    setImageFile(file);
    setResult(null);
    setError(null);
    const url = URL.createObjectURL(file);
    setImageUrl(url);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      setResult(null);
      setError(null);
      const url = URL.createObjectURL(file);
      setImageUrl(url);
    }
  }, []);

  const analyzeImage = useCallback(async () => {
    if (!imageFile) return;

    setAnalyzing(true);
    setError(null);

    try {
      const reader = new FileReader();
      const base64 = await new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(imageFile);
      });

      const base64Data = base64.split(',')[1];
      const mediaType = imageFile.type;

      const apiBase = import.meta.env.DEV
        ? '/api/analyze-geometry'
        : `${window.location.origin}/api/analyze-geometry`;
      const response = await fetch(apiBase, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64Data, mediaType }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed. Please try again.');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred during analysis');
    } finally {
      setAnalyzing(false);
    }
  }, [imageFile]);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-5xl mx-auto px-4 pt-8">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="font-serif uppercase tracking-widest text-sm">Home</span>
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-display text-primary mb-2">Image Analysis</h1>
          <p className="text-muted-foreground text-sm">Upload a geometric image and discover the mathematics within</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className={`glass-panel rounded-2xl border-2 border-dashed transition-all cursor-pointer min-h-[300px] flex items-center justify-center ${
                imageUrl ? 'border-primary/30' : 'border-border hover:border-primary/40'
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
                <img
                  src={imageUrl}
                  alt="Uploaded geometric pattern"
                  className="w-full h-full object-contain rounded-xl max-h-[500px]"
                />
              ) : (
                <div className="text-center p-8">
                  <ImageIcon className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
                  <p className="text-muted-foreground mb-1">Drop an image here or click to upload</p>
                  <p className="text-xs text-muted-foreground/60">
                    Tile work, architecture, textiles, or any geometric pattern
                  </p>
                </div>
              )}
            </div>

            {imageUrl && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={analyzeImage}
                disabled={analyzing}
                className="w-full py-3 rounded-xl border border-primary bg-primary/10 text-primary font-serif uppercase tracking-widest text-sm hover:bg-primary/20 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing Geometry...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Analyze Mathematical Structure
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

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-panel rounded-2xl p-6 border border-primary/30 space-y-5"
              >
                <h2 className="font-serif text-primary text-lg">Mathematical Analysis</h2>

                <div>
                  <h3 className="font-serif text-primary/80 uppercase tracking-widest text-[0.65rem] mb-2">Description</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{result.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-serif text-primary/80 uppercase tracking-widest text-[0.65rem] mb-2">Symmetry Group</h3>
                    <span className="inline-block text-sm px-3 py-1 rounded border border-primary/40 bg-primary/10 text-primary font-mono">
                      {result.symmetryGroup}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-primary/80 uppercase tracking-widest text-[0.65rem] mb-2">Tessellation</h3>
                    <span className="inline-block text-sm px-3 py-1 rounded border border-sky-600/40 bg-sky-900/20 text-sky-400">
                      {result.tessellationType}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-primary/80 uppercase tracking-widest text-[0.65rem] mb-2">GEA Primitives Detected</h3>
                  <div className="flex flex-wrap gap-1">
                    {result.primitives.map((p, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 rounded border border-green-600/40 bg-green-900/20 text-green-400">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-primary/80 uppercase tracking-widest text-[0.65rem] mb-2">Mathematical Ratios</h3>
                  <div className="flex flex-wrap gap-1">
                    {result.ratios.map((r, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 rounded border border-purple-600/40 bg-purple-900/20 text-purple-400">
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {result.formulas.length > 0 && (
                  <div>
                    <h3 className="font-serif text-primary/80 uppercase tracking-widest text-[0.65rem] mb-2">Governing Formulas</h3>
                    <div className="space-y-2 bg-background/60 rounded-xl p-4 border border-border/50">
                      {result.formulas.map((f, i) => (
                        <MathFormula key={i} formula={f} className="text-sm" />
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="font-serif text-primary/80 uppercase tracking-widest text-[0.65rem] mb-2">Cultural Context</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{result.culturalContext}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!result && !analyzing && (
            <div className="glass-panel rounded-2xl p-6 border border-border/50 flex flex-col items-center justify-center text-center">
              <Sparkles className="w-10 h-10 text-primary/30 mb-4" />
              <h3 className="font-serif text-foreground/60 mb-2">AI-Powered Analysis</h3>
              <p className="text-sm text-muted-foreground/60 max-w-xs">
                Upload a photo of tile work, architectural details, textiles, or any geometric pattern.
                AI vision will identify symmetry groups, GEA primitives, tessellation types, and the mathematical formulas governing the design.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
