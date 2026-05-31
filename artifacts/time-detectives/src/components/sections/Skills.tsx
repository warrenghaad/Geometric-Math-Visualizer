import React from "react";
import { GeometricDivider } from "@/components/ui/svg-icons";

export default function Skills() {
  const skills = [
    "Creative problem-solving",
    "Historical thinking",
    "Math reasoning",
    "Visual analysis",
    "Collaboration",
    "Public speaking",
    "Design thinking",
    "Cultural respect",
    "Hands-on building"
  ];

  return (
    <section className="py-24 px-6 relative z-10 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">Skills & Learning</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
          {skills.map((skill, i) => (
            <div key={i} className="p-4 bg-card border border-border">
              <span className="font-serif text-foreground/90">{skill}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-24">
        <GeometricDivider />
      </div>
    </section>
  );
}