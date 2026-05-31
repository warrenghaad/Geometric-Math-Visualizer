import React from "react";
import { motion } from "framer-motion";
import { OrbitalFormula } from "@/components/diagrams/OrbitalFormula";
import { GeometricDivider } from "@/components/ui/svg-icons";

export default function Formula() {
  return (
    <section className="py-24 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">The Five-Day Formula</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Every camp week follows the same structure. A journey from mystery to mastery.
          </p>
        </div>
        
        <div className="flex justify-center">
          <OrbitalFormula />
        </div>
      </div>
      <GeometricDivider />
    </section>
  );
}