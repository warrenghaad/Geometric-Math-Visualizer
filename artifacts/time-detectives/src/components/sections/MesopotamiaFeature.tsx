import React from "react";
import { motion } from "framer-motion";
import { IsometricCity } from "@/components/diagrams/IsometricCity";

export default function MesopotamiaFeature() {
  return (
    <section className="py-24 px-6 relative z-10 overflow-hidden bg-gradient-to-b from-background via-card to-background border-y border-primary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-3 py-1 border border-[#14B8A6]/30 bg-[#14B8A6]/10 text-[#14B8A6] uppercase tracking-[0.2em] text-xs font-semibold">
            Featured Pilot Week
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#C48050] mb-4">Ancient Mesopotamia</h2>
          <p className="text-foreground/80 max-w-2xl mx-auto text-lg">
            Design a flood-smart city with canals, fields, storage areas, record tablets, and trade routes.
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-3/5 aspect-square lg:aspect-auto lg:h-[600px] relative">
            <IsometricCity />
          </div>
          
          <div className="w-full lg:w-2/5 space-y-8">
            <h3 className="text-2xl font-serif text-[#C48050] border-b border-[#C48050]/30 pb-2">The Five-Day Arc</h3>
            
            <div className="space-y-6">
              {[
                { day: "Monday", title: "Mystery Map", desc: "Hear the ancient flood story, draw a mystery map of early city problems." },
                { day: "Tuesday", title: "Artifact Lab", desc: "Press symbols into clay, make stamp seals, compare picture-symbols." },
                { day: "Wednesday", title: "Math Lab", desc: "Design a canal system on grid paper, route water from river to crops." },
                { day: "Thursday", title: "City Challenge", desc: "Design a city that feeds people, controls water, stores grain, keeps records." },
                { day: "Friday", title: "Build Challenge", desc: "Build a model flood-smart city from cardboard, foil, clay, and sticks." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="font-serif font-bold text-[#14B8A6] w-24 shrink-0">{item.day}</div>
                  <div>
                    <div className="font-bold text-foreground">{item.title}</div>
                    <div className="text-sm text-muted-foreground mt-1 leading-relaxed">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}