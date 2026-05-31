import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden px-6">
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="opacity-20" xmlns="http://www.w3.org/2000/svg">
          <circle cx="500" cy="500" r="400" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="4 8" className="animate-[spin_60s_linear_infinite]" style={{transformOrigin: '500px 500px'}} />
          <circle cx="500" cy="500" r="300" fill="none" stroke="hsl(var(--secondary))" strokeWidth="1" strokeDasharray="2 4" className="animate-[spin_40s_linear_infinite_reverse]" style={{transformOrigin: '500px 500px'}} />
          <polygon points="500,100 900,500 500,900 100,500" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.5" />
          <polygon points="500,200 800,500 500,800 200,500" fill="none" stroke="hsl(var(--secondary))" strokeWidth="0.5" opacity="0.3" />
        </svg>
      </div>

      <motion.div 
        className="relative z-10 text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="inline-block mb-6 px-4 py-1.5 border border-primary/30 bg-background/50 backdrop-blur-md rounded-none text-primary uppercase tracking-[0.2em] text-sm font-semibold">
          Summer Camp
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-accent mb-6 leading-tight">
          Time Detectives
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80 font-light max-w-2xl mx-auto leading-relaxed mb-10">
          Where ancient history becomes a live mystery investigation. Build the world of the past to solve the problems of the future.
        </p>
        <motion.button 
          className="group relative px-8 py-4 bg-primary text-primary-foreground font-serif font-bold text-lg overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">Crack the Case</span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
        </motion.button>
      </motion.div>
    </section>
  );
}