import React from "react";

export default function Pipeline() {
  const steps = [
    "Choose a civilization",
    "Choose a crowning achievement",
    "Work backward to find clues",
    "Build five camp days",
    "Export teacher-ready materials"
  ];

  return (
    <section className="py-24 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">How New Weeks Are Created</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            The camp uses a repeatable recipe to turn history into hands-on investigation.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative">
          <div className="absolute top-1/2 left-0 w-full h-px bg-primary/20 hidden md:block -z-10" />
          
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center w-full md:w-1/5 bg-background p-4">
              <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center font-serif text-primary font-bold mb-4 bg-background z-10">
                {i + 1}
              </div>
              <div className="text-center text-sm font-bold text-foreground/80">{step}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}