import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { useTraditions } from '@/hooks/use-geometry-data';
import { ChevronDown } from 'lucide-react';

export default function Home() {
  const { data: traditions, isLoading } = useTraditions();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/30">
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Generated Hero Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background z-10" />
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Sacred Geometry Background" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        {/* Slow rotating large abstract SVG in background */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-10 pointer-events-none mix-blend-screen">
           <svg width="800" height="800" viewBox="0 0 100 100" className="animate-slow-spin text-primary">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.2"/>
              <polygon points="50,5 95,75 5,75" fill="none" stroke="currentColor" strokeWidth="0.2"/>
              <polygon points="50,95 5,25 95,25" fill="none" stroke="currentColor" strokeWidth="0.2"/>
           </svg>
        </div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-primary font-serif tracking-[0.3em] uppercase text-sm md:text-base mb-6 drop-shadow-md">
              The Mathematics of Beauty
            </h2>
          </motion.div>
          
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-9xl font-display text-transparent bg-clip-text bg-gradient-to-b from-white via-primary/90 to-primary/40 drop-shadow-xl mb-8 leading-tight py-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            Sacred <br className="hidden md:block"/> Geometry
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-foreground/80 font-light max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Explore the ancient mathematical formulas that architect the visual universe, from Greek proportions to Islamic tessellations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-12 animate-bounce"
          >
            <ChevronDown className="w-8 h-8 text-primary/50" />
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-6 md:px-12 relative z-20 max-w-screen-2xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display text-foreground mb-6">Traditions of Form</h2>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {traditions.map((tradition, idx) => (
            <motion.div
              key={tradition.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Link href={`/tradition/${tradition.id}`} className="block group">
                <div className="relative h-[450px] rounded-3xl overflow-hidden glass-panel border-border/30 hover:border-primary/40 transition-all duration-700">
                  {/* Image Background */}
                  <div className="absolute inset-0">
                    <img 
                      src={`${import.meta.env.BASE_URL}images/${tradition.image}`}
                      alt={tradition.name}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 mix-blend-luminosity"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-10 flex flex-col justify-end">
                    <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                      <h3 className="text-4xl font-display text-primary/90 mb-4">{tradition.name}</h3>
                      <p className="text-muted-foreground text-lg line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {tradition.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="py-12 border-t border-border/30 text-center text-muted-foreground font-serif text-sm relative z-20 bg-background">
        <p>Connecting the Aesthetic with the Analytic</p>
        <div className="mt-4 flex justify-center gap-2 text-primary/40">
          <span>◆</span><span>◆</span><span>◆</span>
        </div>
      </footer>
    </div>
  );
}
