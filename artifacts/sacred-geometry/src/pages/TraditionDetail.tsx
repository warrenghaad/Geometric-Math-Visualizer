import React from 'react';
import { useRoute, Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useTradition, usePatternsByTradition } from '@/hooks/use-geometry-data';

export default function TraditionDetail() {
  const [, params] = useRoute('/tradition/:id');
  const id = params?.id || '';
  
  const { data: tradition, isLoading: tLoading } = useTradition(id);
  const { data: patterns, isLoading: pLoading } = usePatternsByTradition(id);

  if (tLoading || pLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!tradition) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-8">
        <h1 className="text-4xl font-display text-primary mb-4">Tradition Not Found</h1>
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden pb-24">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr ${tradition.color} rounded-full blur-[100px] pointer-events-none -translate-x-1/3 translate-y-1/3 opacity-30`} />

      <div className="max-w-7xl mx-auto px-6 pt-12 relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="font-serif uppercase tracking-widest text-sm">Return to Gallery</span>
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-display text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary mb-6 drop-shadow-sm">
            {tradition.name}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed font-light">
            {tradition.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {patterns.map((pattern, index) => (
            <motion.div
              key={pattern.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              <Link 
                href={`/pattern/${pattern.id}`}
                className="block h-full group"
              >
                <div className="glass-panel h-full rounded-2xl p-8 flex flex-col border-border/40 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(212,175,55,0.15)] relative overflow-hidden">
                  
                  {/* Hover gradient effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="mb-6 flex-1">
                    <h3 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors mb-3">
                      {pattern.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {pattern.description}
                    </p>
                  </div>
                  
                  <div className="mt-auto flex items-center text-primary font-serif uppercase tracking-widest text-xs font-semibold">
                    <span className="relative">
                      Explore Math
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                    </span>
                    <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          {patterns.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground font-serif">
              No patterns discovered yet in this tradition.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
