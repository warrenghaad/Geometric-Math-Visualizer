import React from "react";
import { GeometricDivider } from "@/components/ui/svg-icons";

export default function Inventions() {
  const builds = [
    "Water-channel model",
    "City grid design",
    "Calendar wheel",
    "Arch/bridge model",
    "Coded message system",
    "Shadow clock",
    "Trade route map",
    "Textile pattern",
    "Quipu counting model"
  ];

  return (
    <section className="py-24 px-6 relative z-10 bg-card/20 backdrop-blur-sm">
      <GeometricDivider />
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">What Kids Build</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Every Friday, campers present their working models inspired by ancient breakthroughs.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {builds.map((build, i) => (
            <div key={i} className="px-6 py-3 border border-secondary/30 bg-secondary/5 text-secondary-foreground font-serif text-lg hover:border-secondary transition-colors cursor-default">
              {build}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}