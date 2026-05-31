import React from "react";
import Hero from "@/components/sections/Hero";
import Concept from "@/components/sections/Concept";
import Formula from "@/components/sections/Formula";
import Civilizations from "@/components/sections/Civilizations";
import MesopotamiaFeature from "@/components/sections/MesopotamiaFeature";
import MathVisible from "@/components/sections/MathVisible";
import Inventions from "@/components/sections/Inventions";
import Skills from "@/components/sections/Skills";
import Pipeline from "@/components/sections/Pipeline";
import CTA from "@/components/sections/CTA";
import { BackgroundPattern } from "@/components/ui/svg-icons";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <Nav />
      <BackgroundPattern />
      <Hero />
      <Concept />
      <Formula />
      <Civilizations />
      <MesopotamiaFeature />
      <MathVisible />
      <Inventions />
      <Skills />
      <Pipeline />
      <CTA />
    </div>
  );
}
