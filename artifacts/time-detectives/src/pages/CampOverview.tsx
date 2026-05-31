import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Nav from "@/components/Nav";

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} className={className} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, delay }}>
      {children}
    </motion.div>
  );
}

const dayData = {
  a: {
    label: "Day A",
    subtitle: "Story + Math",
    color: "#C9A23E",
    bg: "rgba(201,162,62,0.12)",
    border: "rgba(201,162,62,0.3)",
    subjects: ["History & archaeology", "Geometry & mathematics", "Reading & writing (primary sources)", "Scientific observation"],
    activities: ["Hear the civilization's mystery story", "Map-reading and timeline work", "Geometric investigation (compass, ruler, rope)", "Discussion: 'What did they know and how did they know it?'"],
  },
  b: {
    label: "Day B",
    subtitle: "Build + Create",
    color: "#0E7C8C",
    bg: "rgba(14,124,140,0.12)",
    border: "rgba(14,124,140,0.3)",
    subjects: ["Engineering & design", "Visual art & geometry", "Collaborative problem-solving", "Presentation & documentation"],
    activities: ["Build the invention using period-appropriate constraints", "Decorate the artifact with its civilization's geometric motif", "Present the built object and explain the geometry inside it", "Write a 'field note' as an archaeologist who found it"],
  },
};

const weekExamples = [
  {
    civ: "Mesopotamia",
    theme: "The Wheel That Counts the Sky",
    color: "#C97A3E",
    grade: "Grades 3–5",
    days: [
      { day: "Mon", label: "A", title: "The God Stops the Wheels", activity: "Students learn how Inanna's rosette is constructed by stepping a compass around a circle. Investigate: how many steps, how do the petals form?" },
      { day: "Mon", label: "B", title: "Spin & Mark", activity: "Make a clay disc on a turntable. Use a compass to score the 6-petal rosette. Fire-dry and gloss. This IS the Inanna seal." },
      { day: "Tue", label: "A", title: "The Babylonian Sky Tablet", activity: "Study Plimpton 322: a list of Pythagorean triples in base-60. Can we find the pattern? What does base-60 mean for a circle?" },
      { day: "Tue", label: "B", title: "Sexagesimal Builder", activity: "Build a sexagesimal abacus. Mark out 360 degrees on a rope circle. Discover why 60 divides so evenly (2, 3, 4, 5, 6, 10, 12…)." },
      { day: "Wed", label: "A", title: "The Ziggurat's Secret", activity: "How do you build a stepped pyramid so each terrace is exactly proportional? Measure and sketch Ur's ziggurat proportions." },
      { day: "Wed", label: "B", title: "Build the Ziggurat", activity: "Cardboard engineering challenge: three-terrace stepped pyramid with each level exactly 3/4 the size of the one below." },
      { day: "Thu", label: "A", title: "Canal Geometry", activity: "How do Mesopotamian canals stay level across miles? Introduction to gradient, slope, and the plumb line as an engineering tool." },
      { day: "Thu", label: "B", title: "Level the Canal", activity: "Build a 2-meter model canal channel that routes water around an obstacle using constant slope. Test it with actual water." },
      { day: "Fri", label: "A", title: "The Mystery Solved", activity: "What was the mathematical idea that connected Inanna's rosette, the sexagesimal system, the ziggurat, and the canal? The circle unifies them all." },
      { day: "Fri", label: "B", title: "Market Day Exhibition", activity: "Students set up a Mesopotamian market. Each student presents their built artifact, explains the geometry inside it, and teaches one visitor." },
    ],
  },
  {
    civ: "Islamic Golden Age",
    theme: "The Star That Tiles Forever",
    color: "#B84E7A",
    grade: "Grades 4–6",
    days: [
      { day: "Mon", label: "A", title: "Baghdad's House of Wisdom", activity: "Who was Al-Khwarizmi? What is 'algebra'? Read the original geometric proof from his manuscript. Math as picture." },
      { day: "Mon", label: "B", title: "The Completing Square", activity: "Prove 'completing the square' — not with symbols, but with actual cardboard squares and rectangles. Al-Khwarizmi's original method." },
      { day: "Tue", label: "A", title: "The Five Tiles", activity: "Introduce the five girih tiles. Why only five? Measure their angles. Discover: they all have angles that are multiples of 36°." },
      { day: "Tue", label: "B", title: "Tile the Wall", activity: "Laser-cut (or pre-cut) girih tile sets. Students tile an A3 sheet with no gaps and no overlaps, then trace the strapwork lines." },
      { day: "Wed", label: "A", title: "The Star That Repeats", activity: "How does a 10-pointed star tile? Study the Alhambra pattern. Find the repeating unit. What angle appears at every junction point?" },
      { day: "Wed", label: "B", title: "Strapwork Panel", activity: "Using the tiled sheet from Tuesday, students fill in the strapwork lines with gold and lapis, producing an Alhambra-style panel." },
      { day: "Thu", label: "A", title: "The Astrolabe's Circle", activity: "What is stereographic projection? How does the Islamic astrolabe map the entire sky onto one flat disc?" },
      { day: "Thu", label: "B", title: "Build a Paper Astrolabe", activity: "Printed template astrolabe: students cut, assemble, and use it to find the altitude of the sun at noon." },
      { day: "Fri", label: "A", title: "The Mystery of the Lost Light", activity: "What was the Islamic Golden Age? What was lost when Baghdad fell in 1258? The thread from all eight civilizations comes together here." },
      { day: "Fri", label: "B", title: "Culminating Exhibition", activity: "Museum-style showcase. Every built artifact from all eight weeks displayed together. Students act as docents explaining each civilization's geometric contribution." },
    ],
  },
];

const swarmNodes = [
  { id: "coherence", label: "Coherence Agent", color: "#C9A23E", desc: "Reads existing lesson content and current framework requirements. Identifies mismatches — 'this section references observational astronomy; current framework requires intrinsic geometry.' Does NOT fix. Identifies only.", icon: "🔍" },
  { id: "writing", label: "Writing Agent", color: "#0E7C8C", desc: "Reads mismatch reports. Translates each into an actionable task spec with real search vocabulary. Converts internal jargon into museum-database-ready terms: not 'GEA crescent' but 'lunate doorway Ur III temple'.", icon: "✍️" },
  { id: "sourcing", label: "Image Sourcing Agent", color: "#7A3E8E", desc: "Reads task specs. Searches museum APIs (Met, British Museum, Louvre, Wikimedia), academic databases, and AI generation platforms. Tags every asset: MISSING → SEARCHING → CANDIDATES_READY → QC_IN_PROGRESS → COMPLETE.", icon: "🖼️" },
];

const marketability = [
  { school: "Elementary School (Grades 3–6)", fit: "★★★★★", reason: "STEM + humanities integration, project-based, meets math and social studies standards", pricing: "Per-student or full-program licensing" },
  { school: "After-School Enrichment Programs", fit: "★★★★★", reason: "1-week or 3-week modules available, no prerequisite knowledge required", pricing: "Module-by-module subscription" },
  { school: "Gifted & Talented Programs", fit: "★★★★☆", reason: "Grades 5–6 track goes deep: Euclid, algebra, quasi-crystalline geometry. Serious math.", pricing: "Per-student premium track" },
  { school: "Summer Camps (General)", fit: "★★★★☆", reason: "Indiana-Jones frame, hands-on making, no homework — designed for summer energy", pricing: "Full 8-week camp program" },
  { school: "International Schools", fit: "★★★★☆", reason: "Multi-civilization frame — no single culture is centered. Connects to every student's ancestry", pricing: "Localized civilization add-ons" },
  { school: "Museum Education Programs", fit: "★★★☆☆", reason: "Strong artifact and provenance focus. Every lesson references a real museum collection", pricing: "Co-branded institutional license" },
];

export default function CampOverview() {
  return (
    <div style={{ background: "#0C1330", color: "#F5EEDD", minHeight: "100vh", fontFamily: "'Outfit', sans-serif" }}>
      <Nav />

      <section style={{ position: "relative", minHeight: "90vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "120px 28px 80px" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 50%, rgba(201,162,62,0.15), transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(14,124,140,0.1), transparent 50%)", pointerEvents: "none" }} />
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.05, pointerEvents: "none" }} viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
          <circle cx="500" cy="300" r="280" fill="none" stroke="#C9A23E" strokeWidth="1" strokeDasharray="6 12" />
          <circle cx="500" cy="300" r="200" fill="none" stroke="#0E7C8C" strokeWidth="1" strokeDasharray="3 6" />
          <polygon points="500,50 900,280 740,580 260,580 100,280" fill="none" stroke="#C9A23E" strokeWidth="0.8" />
        </svg>
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ textAlign: "center", maxWidth: 900, position: "relative", zIndex: 2 }}>
          <div style={{ display: "inline-block", marginBottom: 20, padding: "6px 18px", border: "1px solid rgba(201,162,62,0.4)", color: "#C9A23E", fontSize: 12, letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 700 }}>
            Project EUCLID · Summer Camp Overview
          </div>
          <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(38px, 7vw, 80px)", fontWeight: 800, lineHeight: 1.05, marginBottom: 20, background: "linear-gradient(135deg, #C9A23E, #E6CB7A, #C9A23E)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Where Ancient History Becomes<br />a Live Investigation
          </h1>
          <p style={{ fontSize: "clamp(16px, 2vw, 21px)", color: "rgba(245,238,221,0.8)", maxWidth: 680, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Eight civilizations. One thread. Children become time detectives — rebuilding the inventions of the ancient world and discovering that mathematics and beauty were never separate things.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {[["8 Civilizations", "#C9A23E"], ["3 Grade Tracks", "#0E7C8C"], ["10 Built Artifacts", "#7A3E8E"], ["Grades 3–6", "#B8862F"]].map(([label, color]) => (
              <div key={label} style={{ padding: "10px 20px", border: `1px solid ${color}40`, background: `${color}15`, borderRadius: 30, fontSize: 14, fontWeight: 600, color }}>◆ {label}</div>
            ))}
          </div>
        </motion.div>
      </section>

      <section style={{ padding: "90px 28px", background: "rgba(255,255,255,0.03)", borderTop: "1px solid rgba(201,162,62,0.1)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: 12, letterSpacing: "4px", textTransform: "uppercase", color: "#C9A23E", fontWeight: 700, marginBottom: 8 }}>Daily Structure</p>
            <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(28px, 4vw, 46px)", marginBottom: 14 }}>A Day at Camp</h2>
            <p style={{ color: "rgba(245,238,221,0.7)", fontSize: 17, maxWidth: 680, marginBottom: 40, lineHeight: 1.7 }}>Every day alternates between two modes. Day A opens the mystery — through story, primary sources, and geometric investigation. Day B closes it — through building, making, and explaining.</p>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 24 }}>
            {(["a", "b"] as const).map((key) => {
              const d = dayData[key];
              return (
                <Reveal key={key} delay={key === "b" ? 0.1 : 0}>
                  <div style={{ border: `1px solid ${d.border}`, background: d.bg, borderRadius: 16, padding: 32, height: "100%" }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 6 }}>
                      <span style={{ fontFamily: "'Cinzel', serif", fontSize: 32, fontWeight: 800, color: d.color }}>{d.label}</span>
                      <span style={{ fontSize: 14, color: d.color, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>{d.subtitle}</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 20 }}>
                      <div>
                        <p style={{ fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: d.color, fontWeight: 700, marginBottom: 10 }}>Subjects</p>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                          {d.subjects.map((s) => <li key={s} style={{ fontSize: 14, paddingLeft: 14, position: "relative", color: "rgba(245,238,221,0.85)" }}><span style={{ position: "absolute", left: 0, color: d.color }}>▸</span>{s}</li>)}
                        </ul>
                      </div>
                      <div>
                        <p style={{ fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: d.color, fontWeight: 700, marginBottom: 10 }}>Activities</p>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                          {d.activities.map((a) => <li key={a} style={{ fontSize: 14, paddingLeft: 14, position: "relative", color: "rgba(245,238,221,0.85)" }}><span style={{ position: "absolute", left: 0, color: d.color }}>◆</span>{a}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {weekExamples.map((week, wi) => (
        <section key={week.civ} style={{ padding: "80px 28px", background: wi % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <Reveal>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 10 }}>
                <div style={{ width: 4, height: 40, background: week.color, borderRadius: 2 }} />
                <div>
                  <p style={{ fontSize: 11, letterSpacing: "3px", textTransform: "uppercase", color: week.color, fontWeight: 700 }}>Full Week Example · {week.grade}</p>
                  <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(22px, 3.5vw, 36px)", color: "#F5EEDD" }}>{week.civ}: <em style={{ color: week.color, fontStyle: "italic" }}>{week.theme}</em></h2>
                </div>
              </div>
            </Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14, marginTop: 24 }}>
              {week.days.map((d, di) => (
                <Reveal key={di} delay={di * 0.04}>
                  <div style={{ border: `1px solid ${d.label === "A" ? "rgba(201,162,62,0.25)" : "rgba(14,124,140,0.25)"}`, background: d.label === "A" ? "rgba(201,162,62,0.07)" : "rgba(14,124,140,0.07)", borderRadius: 12, padding: "18px 20px" }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                      <span style={{ fontFamily: "'Cinzel', serif", fontSize: 11, fontWeight: 700, color: "rgba(245,238,221,0.5)" }}>{d.day}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "2px", color: d.label === "A" ? "#C9A23E" : "#0E7C8C", border: `1px solid ${d.label === "A" ? "#C9A23E" : "#0E7C8C"}`, padding: "2px 8px", borderRadius: 20, textTransform: "uppercase" }}>Day {d.label}</span>
                    </div>
                    <h4 style={{ fontFamily: "'Cinzel', serif", fontSize: 14, fontWeight: 700, color: "#F5EEDD", marginBottom: 8, lineHeight: 1.3 }}>{d.title}</h4>
                    <p style={{ fontSize: 13, color: "rgba(245,238,221,0.7)", lineHeight: 1.6 }}>{d.activity}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section style={{ padding: "90px 28px", background: "rgba(201,162,62,0.05)", borderTop: "1px solid rgba(201,162,62,0.15)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: 12, letterSpacing: "4px", textTransform: "uppercase", color: "#C9A23E", fontWeight: 700, marginBottom: 8 }}>How the Camp Runs</p>
            <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(26px, 4vw, 44px)", marginBottom: 14 }}>Operational Flow</h2>
            <p style={{ color: "rgba(245,238,221,0.7)", fontSize: 16, maxWidth: 680, marginBottom: 48, lineHeight: 1.7 }}>Each civilization uses the same repeatable 5-step structure. The content changes; the architecture stays constant.</p>
          </Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 0, flexWrap: "wrap", justifyContent: "center" }}>
            {[["8 Civilizations", "The thread — one set of geometric ideas traced across time", "#C9A23E"], ["8-Week Arc", "One civilization per week, one mystery per day", "#B8862F"], ["Day A / Day B", "Story+Math alternates with Build+Create every day", "#9C6B1F"], ["10 Artifacts Built", "Each student leaves with 10 handmade geometric objects", "#0E7C8C"], ["1 Exhibition", "Final market day / museum showcase for parents", "#7A3E8E"]].map(([title, desc, color], i, arr) => (
              <React.Fragment key={title}>
                <Reveal delay={i * 0.08}>
                  <div style={{ textAlign: "center", padding: "24px 20px", maxWidth: 180 }}>
                    <div style={{ width: 64, height: 64, borderRadius: "50%", border: `2px solid ${color}`, background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", fontFamily: "'Cinzel', serif", fontSize: 22, fontWeight: 800, color }}>{i + 1}</div>
                    <h4 style={{ fontSize: 15, fontWeight: 700, color: "#F5EEDD", marginBottom: 6, fontFamily: "'Cinzel', serif" }}>{title}</h4>
                    <p style={{ fontSize: 12, color: "rgba(245,238,221,0.6)", lineHeight: 1.5 }}>{desc}</p>
                  </div>
                </Reveal>
                {i < arr.length - 1 && <div style={{ width: 32, height: 2, background: "rgba(201,162,62,0.3)", flexShrink: 0 }} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "90px 28px", background: "#0A1028", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: 12, letterSpacing: "4px", textTransform: "uppercase", color: "#C9A23E", fontWeight: 700, marginBottom: 8 }}>The Research Engine</p>
            <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(26px, 4vw, 44px)", marginBottom: 14 }}>How the EUCLID Swarm Produces Content</h2>
            <p style={{ color: "rgba(245,238,221,0.7)", fontSize: 16, maxWidth: 760, marginBottom: 48, lineHeight: 1.7 }}>
              The EUCLID Research Swarm is a three-agent AI system that produces lesson content, images, and curriculum materials for every new civilization we add. It solves the hardest problem in educational content creation: how do you find real museum images and primary sources for a concept that has an internal curriculum name ("GEA crescent geometry") but no name that a museum database would recognize?
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 0, position: "relative", marginBottom: 48 }}>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom, rgba(201,162,62,0.4), rgba(14,124,140,0.4), rgba(122,62,142,0.4))", transform: "translateX(-50%)" }} />
            {swarmNodes.map((node, i) => (
              <Reveal key={node.id} delay={i * 0.1}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 64px 1fr", alignItems: "center", gap: 24, padding: "24px 0" }}>
                  <div style={{ textAlign: "right", paddingRight: 24 }}>
                    {i % 2 === 0 ? (
                      <div style={{ border: `1px solid ${node.color}40`, background: `${node.color}10`, borderRadius: 12, padding: "20px 24px" }}>
                        <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: 18, color: node.color, marginBottom: 8 }}>{node.icon} {node.label}</h3>
                        <p style={{ fontSize: 14, color: "rgba(245,238,221,0.75)", lineHeight: 1.6 }}>{node.desc}</p>
                      </div>
                    ) : <div />}
                  </div>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", border: `2px solid ${node.color}`, background: `${node.color}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, margin: "0 auto", flexShrink: 0 }}>{node.icon}</div>
                  <div style={{ paddingLeft: 24 }}>
                    {i % 2 === 1 ? (
                      <div style={{ border: `1px solid ${node.color}40`, background: `${node.color}10`, borderRadius: 12, padding: "20px 24px" }}>
                        <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: 18, color: node.color, marginBottom: 8 }}>{node.icon} {node.label}</h3>
                        <p style={{ fontSize: 14, color: "rgba(245,238,221,0.75)", lineHeight: 1.6 }}>{node.desc}</p>
                      </div>
                    ) : <div />}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div style={{ border: "1px solid rgba(201,162,62,0.3)", background: "rgba(201,162,62,0.08)", borderRadius: 12, padding: "24px 28px" }}>
              <p style={{ fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: "#C9A23E", fontWeight: 700, marginBottom: 10 }}>The Core Innovation</p>
              <p style={{ fontSize: 16, color: "rgba(245,238,221,0.85)", lineHeight: 1.7 }}>
                <strong style={{ color: "#C9A23E" }}>Vocabulary translation.</strong> The Writing Agent converts internal curriculum terms into museum-database-ready search vocabulary. "GEA crescent geometry" → "lunate doorway Mesopotamia third dynasty Ur III temple." This is why the swarm can source real, provenance-verified artifacts instead of generic stock images — it speaks the language of the museums.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "90px 28px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontSize: 12, letterSpacing: "4px", textTransform: "uppercase", color: "#C9A23E", fontWeight: 700, marginBottom: 8 }}>Market Fit</p>
            <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(26px, 4vw, 44px)", marginBottom: 14 }}>Why Schools Choose EUCLID</h2>
            <p style={{ color: "rgba(245,238,221,0.7)", fontSize: 16, maxWidth: 680, marginBottom: 40, lineHeight: 1.7 }}>Three grade tracks, eight civilizations, and a modular structure that fits any school's calendar, budget, and curriculum alignment needs.</p>
          </Reveal>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: "2px solid rgba(201,162,62,0.3)" }}>
                  {["School Type", "Fit", "Why It Works", "Licensing"].map((h) => (
                    <th key={h} style={{ textAlign: "left", padding: "14px 16px", fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: "#C9A23E", fontWeight: 700 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {marketability.map((row) => (
                  <tr key={row.school} style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                    <td style={{ padding: "16px", fontWeight: 700, color: "#F5EEDD" }}>{row.school}</td>
                    <td style={{ padding: "16px", fontSize: 16 }}>{row.fit}</td>
                    <td style={{ padding: "16px", color: "rgba(245,238,221,0.75)" }}>{row.reason}</td>
                    <td style={{ padding: "16px", color: "#C9A23E", fontSize: 13 }}>{row.pricing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ padding: "90px 28px", background: "rgba(201,162,62,0.06)", borderTop: "1px solid rgba(201,162,62,0.2)" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(28px, 4.5vw, 50px)", marginBottom: 16, lineHeight: 1.1 }}>
              Ready to Pilot?
            </h2>
            <p style={{ fontSize: 18, color: "rgba(245,238,221,0.75)", marginBottom: 36, lineHeight: 1.7 }}>
              The first pilot program (Mesopotamia, 5-day intensive) is ready to run. Contact us to schedule a demonstration week at your school or camp.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ padding: "16px 36px", background: "#C9A23E", color: "#0C1330", fontFamily: "'Cinzel', serif", fontWeight: 700, fontSize: 15, letterSpacing: "0.05em", border: "none", cursor: "pointer", borderRadius: 0 }}>
                Request a Pilot Week
              </motion.button>
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ padding: "16px 36px", background: "transparent", color: "#C9A23E", fontFamily: "'Cinzel', serif", fontWeight: 700, fontSize: 15, letterSpacing: "0.05em", border: "1px solid rgba(201,162,62,0.5)", cursor: "pointer", borderRadius: 0 }}>
                Download Curriculum Sample
              </motion.button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
