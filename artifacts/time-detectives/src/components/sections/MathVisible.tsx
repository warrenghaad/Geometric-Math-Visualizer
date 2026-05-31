import React from "react";
import { MathAnimations } from "@/components/diagrams/MathAnimations";

export default function MathVisible() {
  const concepts = [
    { name: "Symmetry", component: MathAnimations.Symmetry, desc: "Mirroring & balance" },
    { name: "Tessellation", component: MathAnimations.Tessellation, desc: "Repeating patterns" },
    { name: "Measurement", component: MathAnimations.Measurement, desc: "Grids & scaling" },
    { name: "Proportion", component: MathAnimations.Proportion, desc: "Growth & ratios" }
  ];

  return (
    <section className="py-24 px-6 relative z-10 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">Math Made Visible</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Abstract concepts become tangible tools when you need to build a temple, a calendar, or a city.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {concepts.map((concept, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-32 h-32 mb-6 border border-primary/20 p-4 bg-card/30">
                <concept.component />
              </div>
              <h3 className="font-serif font-bold text-foreground text-lg mb-1">{concept.name}</h3>
              <p className="text-sm text-muted-foreground">{concept.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}