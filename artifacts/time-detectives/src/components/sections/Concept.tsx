import React from "react";
import { motion } from "framer-motion";
import { GeometricDivider } from "@/components/ui/svg-icons";

export default function Concept() {
  return (
    <section className="py-24 px-6 relative z-10 bg-background/80 backdrop-blur-sm">
      <GeometricDivider />
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          className="text-4xl md:text-5xl font-serif font-bold text-primary mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          "How did this civilization figure out how to do something amazing?"
        </motion.h2>
        
        <motion.div 
          className="text-lg md:text-xl text-foreground/80 font-light leading-relaxed space-y-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p>
            Time Detectives is a hands-on summer camp where students investigate ancient civilizations by asking one big mystery question.
          </p>
          <p>
            Each week focuses on one civilization and one crowning achievement. Students work backward from the achievement to uncover myths, artifacts, geometry, math, materials, and the real-world problems that made it possible.
          </p>
        </motion.div>
      </div>
    </section>
  );
}