import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import { cn } from '@/lib/utils';

// We must manually inject the KaTeX CSS into the document head
// since we cannot easily modify the index.html in this environment.
let katexCssInjected = false;
const injectKatexCss = () => {
  if (katexCssInjected || typeof document === 'undefined') return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css';
  link.crossOrigin = 'anonymous';
  document.head.appendChild(link);
  katexCssInjected = true;
};

interface MathFormulaProps {
  formula: string;
  displayMode?: boolean;
  className?: string;
}

export function MathFormula({ formula, displayMode = true, className }: MathFormulaProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    injectKatexCss();
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      try {
        katex.render(formula, containerRef.current, {
          displayMode,
          throwOnError: false,
          output: 'html',
          strict: false,
        });
      } catch (e) {
        console.error("KaTeX rendering error:", e);
        containerRef.current.innerText = formula;
      }
    }
  }, [formula, displayMode]);

  return (
    <div 
      ref={containerRef} 
      className={cn("text-primary/90 font-serif drop-shadow-md text-glow transition-all duration-300", className)} 
    />
  );
}
