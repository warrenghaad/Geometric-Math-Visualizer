import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Nav from "@/components/Nav";

const PALETTE = {
  ink: "#14110B",
  paper: "#F6F0E2",
  paper2: "#EFE6D2",
  line: "#D8C9A8",
  terra: "#C9512E",
  gold: "#B8860B",
  teal: "#1C7293",
  deep: "#14110B",
};

const entries = [
  {
    num: "01",
    civ: "Mesopotamia",
    civColor: "#C97A3E",
    invention: "Potter's Wheel → The Wheel",
    date: "c. 3500 BCE",
    blurb: "A clay disc spins, and from its rotation, the world's first machine is born — and with it, the circle becomes mechanical.",
    geometry: "Circle, radial symmetry, fixed center, rotation",
    aesthetic: "Rosette of Inanna — six-petaled flower made by stepping a compass around its own radius",
    math: "Rotation; mechanical advantage; sexagesimal counting (base-60 circle = 360°). Babylonian Plimpton 322 tablet.",
    learning: "Radial symmetry; fine-motor compass work; understanding fixed center vs. moving edge",
    lens: "Irkalla, goddess of the underworld, has stopped all wheels from turning. The city's water cannot be raised, the grain cannot be ground, the clay cannot be thrown. Your campers are Inanna's emissaries — they must rediscover rotation itself, build a working wheel from a disc and axle, and inscribe the rosette of her temple before the wheel turns again.",
    groundedIn: "Rosette seal, Met Museum 2011.60; Plimpton 322 tablet, Columbia University RBML",
    image: "https://collectionapi.metmuseum.org/api/collection/v1/iiif/321621/full/843,/0/default.jpg",
  },
  {
    num: "02",
    civ: "Mesopotamia / Rome",
    civColor: "#5C6076",
    invention: "The True Arch",
    date: "c. 3000 BCE → 300 BCE",
    blurb: "A row of wedge-shaped stones leans inward, and at the peak — a keystone locks it all into permanent compression.",
    geometry: "Arc, voussoir wedge, keystone, semicircle, compression curve",
    aesthetic: "Guilloche — interlocking circular bands, the aesthetic echo of the arch's curve in surface decoration",
    math: "Load → compression along a curve; the semicircle as the optimal compression path; structural geometry",
    learning: "Understanding compression vs. tension; spatial reasoning about wedge forces; cardboard arch construction",
    lens: "Vulcan, god of fire and forge, has shattered every arch in the empire. Every doorway, every aqueduct, every vault has collapsed. Your campers are the last engineers who remember the wedge's secret — they build a freestanding cardboard arch that holds a textbook, and then must explain why the keystone cannot fall.",
    groundedIn: "Arch of Titus, Rome, c. 81 CE; Roman aqueduct voussoir analysis, Vitruvius De Architectura, Book I",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Arch_of_Titus_Menorah.png",
  },
  {
    num: "03",
    civ: "Persia",
    civColor: "#7A3E8E",
    invention: "The Qanat",
    date: "c. 1000 BCE",
    blurb: "An invisible river runs underground — a gently sloping tunnel that moves water thirty miles uphill, using only gravity and geometry.",
    geometry: "Inclined plane, constant slope, linear proportion, surveying",
    aesthetic: "Boteh (paisley) and chahar-bagh — the fourfold Persian garden as a geometric map of water distribution",
    math: "Slope as rise/run; ratio and proportion; the gradient equation; Persian qanat surveying by plumb bob",
    learning: "Understanding gradient; proportional measurement; slope as a constant ratio; engineering problem-solving",
    lens: "Anahita, goddess of water, has sealed every qanat in Persia. The desert is advancing. Your campers are apprentice water engineers — they must survey a slope using only string and a plumb bob, calculate the gradient needed to move water one meter for every thousand meters of tunnel, and draw the garden that will bloom when the water arrives.",
    groundedIn: "Qanat of Gonabad, Iran (UNESCO World Heritage, 700 BCE still running); Achaemenid water engineering, Persepolis excavation records",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/76/Qanat_Mechanism.svg",
  },
  {
    num: "04",
    civ: "Islamic Golden Age",
    civColor: "#B84E7A",
    invention: "Girih Tiling",
    date: "c. 1200 CE",
    blurb: "Five polygons — a decagon, a hexagon, a bowtie, a butterfly, and a pentagon — tile an infinite plane with no gaps, no overlaps, and hidden star-points that shimmer at every junction.",
    geometry: "Polygons, ten-point star, tessellation, aperiodic order",
    aesthetic: "Girih strapwork — the lines connecting midpoints of tile edges form the star-and-stripe pattern of the Alhambra",
    math: "Tiling the plane; angles around a point sum to 360°; aperiodic order (discovered by Western math in 1974; Islamic artists built it in 1200)",
    learning: "Angle measurement; understanding that 360° is the constraint of plane tiling; visual pattern analysis",
    lens: "Al-Khidr, the Green Prophet, has hidden the last star pattern in a locked vault. The great mosque cannot be completed — its walls are blank stone where the light-through-pattern should be. Your campers must reconstruct the girih tile set, understand why these five shapes (and only these five) can tile without gaps, and lay the final panel of the vault.",
    groundedIn: "Darb-i Imam shrine, Isfahan, 1453 CE; Alhambra palace, Granada, 13th c.; Lu & Steinhardt, 'Decagonal and Quasi-Crystalline Tilings,' Science 2007",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Alhambra_pajarita.svg",
  },
  {
    num: "05",
    civ: "India",
    civColor: "#9C6B1F",
    invention: "Sulba Sutra Fire-Altar",
    date: "c. 800–500 BCE",
    blurb: "To build a fire-altar, a priest must construct a square and a circle of exactly equal area — using only rope, pegs, and geometry.",
    geometry: "Square ↔ circle equivalence, the diagonal of a square equals √2 times the side, Pythagorean theorem",
    aesthetic: "Mandala and yantra — the geometric diagram of the cosmos, built on the same square-circle relationships as the altar",
    math: "Squaring the circle (to Vedic precision); √2 ≈ 577/408 (Sulba Sutras give this to 5 decimal places); Pythagorean theorem stated 300 years before Pythagoras",
    learning: "Square roots as lengths; the relationship between area and side; Pythagorean triples in rope construction",
    lens: "Agni, god of fire, has refused to accept any altar that is not geometrically perfect. The ritual cannot proceed. Your campers are Vedic priests — they must use a rope of known length to construct first a square, then a circle of equal area, proving their work at every step. When the altar is laid, Agni may return.",
    groundedIn: "Baudhayana Sulba Sutra, c. 800 BCE; Sulbasutras, Thibaut translation (1875); Indus Valley standardized bricks, Mohenjo-daro excavations",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/93/Sulbasutras_Satapatha_Brahmana.svg",
  },
  {
    num: "06",
    civ: "China",
    civColor: "#1B6E6B",
    invention: "Zhang Heng's Seismoscope",
    date: "132 CE",
    blurb: "Eight bronze dragons circle a bronze urn. An earthquake shakes the earth — one dragon's mouth opens and a ball falls into a toad's mouth below, pointing in the direction the earthquake came from.",
    geometry: "Circle of 8 angular divisions (every 45°), the gnomon, inscribed angles, shadow-to-height ratio",
    aesthetic: "Leiwen spiral, jade bi disc (circle in square), taotie mask — all geometric organizations of the circle and its divisions",
    math: "Dividing a circle into 8 equal parts (45° each); gou-gu rule (Zhoubi Suanjing, c. 100 BCE); similar triangles in gnomon surveying; π ≈ 3.1547 (Liu Hui, 263 CE)",
    learning: "Dividing circles; angular measurement; compass work; shadow measurement and similar triangles",
    lens: "Gong Gong, the flood dragon, has silenced Zhang Heng's seismoscope. Earthquakes come without warning. Your campers must rebuild the instrument from its geometric principles: divide a circle into 8 directions, build a balance mechanism, and test it. Then they take the gnomon outside and measure the height of the school building using only a stick and its shadow.",
    groundedIn: "Hou Han Shu (Book of Later Han), Fan Ye, c. 445 CE; Zhoubi Suanjing (Arithmetical Classic of the Gnomon), c. 100 BCE; Zhang Heng's original instrument reconstructed by Wang Zhenduo, 1936",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/50/Seismoscope_zhang_heng.JPG",
  },
  {
    num: "07",
    civ: "Egypt",
    civColor: "#B8862F",
    invention: "Pyramid Surveying — The Seked",
    date: "c. 2560 BCE",
    blurb: "The seked is a slope ratio — how many palms does the wall move inward for every cubit it rises? It is the world's first trigonometry.",
    geometry: "Right triangle, slope ratio, the 3-4-5 rope triangle, axial alignment",
    aesthetic: "Ankh, djed pillar, sun disk — geometric symbols derived from the same proportional systems as the pyramid",
    math: "Seked (Rhind Papyrus, Problem 56): slope = horizontal run / vertical rise. π ≈ 3.16 embedded in Great Pyramid proportions. Frustum volume (Moscow Papyrus, Problem 14).",
    learning: "Ratio as slope; the 3-4-5 right triangle from a rope with 12 equally spaced knots; proportional scaling of drawings",
    lens: "Thoth, god of mathematics, has erased every measurement from the quarry walls. The pyramid cannot be raised — no one remembers the seked. Your campers are the last surveyors: they use a 12-knot rope to build a perfect right angle, then calculate the seked they need to build a pyramid whose base angle matches the Great Pyramid exactly.",
    groundedIn: "Rhind Mathematical Papyrus, Problem 56, c. 1550 BCE (British Museum EA 10057); Moscow Mathematical Papyrus, Problem 14, c. 1850 BCE (Pushkin Museum)",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/af/All_Gizah_Pyramids.jpg",
  },
  {
    num: "08",
    civ: "Greece",
    civColor: "#2A3F8F",
    invention: "Compass-and-Straightedge Construction",
    date: "c. 300 BCE",
    blurb: "With two tools and no measuring, Euclid constructs a world — every regular polygon, every proportion, every proof reducible to circle and line.",
    geometry: "Point, line, circle, polygon, the golden ratio, axiomatic proof",
    aesthetic: "Greek meander (stepped spiral); Doric column entasis; palmette — all derived from proportional relationships of circle and rectangle",
    math: "Euclid's Elements, Book I: five postulates, 48 propositions. Proposition I.1: equilateral triangle. Proposition VI.30: golden section. The golden ratio φ = (1+√5)/2.",
    learning: "Compass technique; understanding what 'proof' means without measurement; the distinction between drawing and construction",
    lens: "Apollo has broken every measuring stick in Greece. No ruler may be used. Your campers must reconstruct geometry from nothing — using only compass and straightedge, they must bisect an angle, construct a perpendicular, draw a regular hexagon, and finally construct the golden rectangle that Euclid described in the Elements. Each step must be proved, not measured.",
    groundedIn: "Euclid, Elements, Book I, c. 300 BCE (first printed edition: Venice, Ratdolt, 1482); Parthenon proportional analysis, Hambidge (1924); golden ratio in Penrose tiling",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Euclid%27s_Elements%2C_1482.jpg",
  },
];

const pillars = [
  { num: "1", title: "Narrative as engine", body: "A god disables an invention; restoring it pulls every lesson forward. Children learn because the story needs them to." },
  { num: "2", title: "Math in art, art in math", body: "The rosette is a circle; the tessellation is a theorem. Decoration and mathematics are never separated — each is the other made visible." },
  { num: "3", title: "Problem-solving in fantasy", body: "Real historical engineering wrapped in adventure and design. The problem is ancient; the solution the child discovers is real." },
  { num: "4", title: "Design as understanding", body: "Making is the assessment; the artifact a child builds proves the concept they grasped. Geometry is not learned until it is made." },
];

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay }}>
      {children}
    </motion.div>
  );
}

export default function AdministratorCompanion() {
  return (
    <div style={{ background: PALETTE.paper, color: PALETTE.ink, fontFamily: "'Spectral', Georgia, serif", lineHeight: 1.65 }}>
      <Nav />

      <header style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", color: "#F6F0E2", overflow: "hidden", background: PALETTE.deep }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 40%, rgba(20,17,11,0.4), rgba(20,17,11,0.92))", zIndex: 1 }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(https://picsum.photos/seed/ancientmanuscript/1600/900)`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.35, mixBlendMode: "luminosity" }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1180, margin: "0 auto", padding: "80px 28px 60px" }}>
          <p style={{ fontFamily: "'Archivo', sans-serif", fontSize: 13, letterSpacing: "5px", textTransform: "uppercase", color: PALETTE.gold, fontWeight: 600, marginBottom: 16 }}>
            EUCLID Summer Camp · Administrator's Research Companion
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(52px, 9vw, 108px)", fontWeight: 600, lineHeight: 0.96, letterSpacing: "-1px", margin: "0 0 20px" }}>
            The Catalogue of<br /><em style={{ color: "#E8C97A" }}>Efflorescent</em> Learning
          </h1>
          <p style={{ fontSize: "clamp(18px, 2.2vw, 24px)", maxWidth: 680, color: "#E4DAC4", fontWeight: 400, marginBottom: 0 }}>
            A guide for building a summer program where children rebuild the inventions of the ancient world — and discover that mathematics and beauty were never separate things.
          </p>
          <p style={{ fontFamily: "'Archivo', sans-serif", marginTop: 46, fontSize: 12, letterSpacing: "2px", textTransform: "uppercase", color: "#B9AE96", borderTop: `1px solid rgba(255,255,255,.18)`, paddingTop: 18, display: "inline-block" }}>
            Curriculum Design Companion · For Program Administrators · Volume I
          </p>
        </div>
        <motion.div
          style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", zIndex: 2, color: "#B9AE96", fontFamily: "'Archivo', sans-serif", fontSize: 11, letterSpacing: "2px", textTransform: "uppercase" }}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          Scroll to begin ↓
        </motion.div>
      </header>

      <section style={{ background: PALETTE.paper2, padding: "90px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 28px" }}>
          <Reveal>
            <p style={{ fontFamily: "'Archivo', sans-serif", fontSize: 12, letterSpacing: "4px", textTransform: "uppercase", color: PALETTE.terra, fontWeight: 600 }}>The Philosophy</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 600, lineHeight: 1.02, margin: "10px 0 14px", letterSpacing: "-.5px" }}>
              What is <em style={{ color: PALETTE.terra }}>efflorescent</em> learning?
            </h2>
            <div style={{ height: 2, width: 64, background: PALETTE.terra, marginBottom: 26 }} />
            <p style={{ fontSize: 20, maxWidth: 760, color: "#4a3f30" }}>
              Efflorescence is the moment a hidden structure blooms into visible form — salt crystallizing on stone, a pattern surfacing from an equation. Efflorescent learning is teaching built so that understanding <em>blooms</em> from a story, rather than being handed over as fact.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2px", marginTop: 60, background: PALETTE.line, border: `1px solid ${PALETTE.line}` }}>
              {pillars.map((p) => (
                <div key={p.num} style={{ background: PALETTE.paper, padding: "34px 30px" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 600, color: PALETTE.gold, opacity: 0.55, lineHeight: 1 }}>{p.num}</div>
                  <h4 style={{ fontFamily: "'Archivo', sans-serif", fontSize: 17, fontWeight: 800, margin: "6px 0 8px", letterSpacing: "-.2px" }}>{p.title}</h4>
                  <p style={{ fontSize: 15, color: "#4a3f30" }}>{p.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "90px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 28px" }}>
          <Reveal>
            <p style={{ fontFamily: "'Archivo', sans-serif", fontSize: 12, letterSpacing: "4px", textTransform: "uppercase", color: PALETTE.terra, fontWeight: 600 }}>The Catalogue</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(34px, 5vw, 58px)", fontWeight: 600, lineHeight: 1.02, margin: "10px 0 14px", letterSpacing: "-.5px" }}>
              Eight inventions, <em style={{ color: PALETTE.terra }}>five lenses</em>
            </h2>
            <div style={{ height: 2, width: 64, background: PALETTE.terra, marginBottom: 26 }} />
            <p style={{ fontSize: 19, maxWidth: 760, color: "#4a3f30" }}>
              Every catalogue entry pairs a real ancient invention with the geometry beneath it, the art it produced, the mathematics it demands, the learning it builds — and the efflorescent story that turns it into a week of camp.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginTop: 36 }}>
              {[["Geometry", "The pure shapes & operations at the invention's core."], ["Aesthetic geometry", "The decorative motif born from the same shape."], ["Mathematics", "The formal reasoning, tied to a real ancient text."], ["Learning required", "The spatial-reasoning & fine-motor skill it develops."], ["Efflorescent lens", "The narrative/design quest that makes it a week of camp."]].map(([k, v]) => (
                <div key={k} style={{ background: PALETTE.paper, border: `1px solid ${PALETTE.line}`, padding: 20, borderRadius: 4 }}>
                  <p style={{ fontFamily: "'Archivo', sans-serif", fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", fontWeight: 600, color: PALETTE.teal }}>{k}</p>
                  <p style={{ fontSize: 14, color: "#4a3f30", marginTop: 8 }}>{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <div style={{ display: "flex", flexDirection: "column", gap: 60, maxWidth: 1180, margin: "0 auto", padding: "0 28px 90px" }}>
        {entries.map((entry, i) => {
          const isEven = i % 2 === 0;
          return (
            <Reveal key={entry.num} delay={0.05}>
              <div style={{ display: "grid", gridTemplateColumns: isEven ? "0.82fr 1.18fr" : "1.18fr 0.82fr", gap: 0, background: PALETTE.paper, border: `1px solid ${PALETTE.line}`, borderRadius: 6, overflow: "hidden", boxShadow: "0 14px 40px rgba(33,26,18,.12)" }}>
                <div style={{ order: isEven ? 0 : 1, position: "relative", minHeight: 420, backgroundImage: `url(${entry.image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(20,17,11,.12), rgba(20,17,11,.6))" }} />
                  <div style={{ position: "absolute", top: 24, left: 26, zIndex: 2, fontFamily: "'Cormorant Garamond', serif", fontSize: 64, fontWeight: 600, color: "#F6F0E2", lineHeight: 1, textShadow: "0 2px 14px rgba(0,0,0,.5)" }}>{entry.num}</div>
                  <div style={{ position: "absolute", bottom: 26, left: 26, zIndex: 2, fontFamily: "'Archivo', sans-serif", fontSize: 13, letterSpacing: "3px", textTransform: "uppercase", color: "#fff", fontWeight: 600, background: entry.civColor, padding: "7px 16px", borderRadius: 2 }}>{entry.civ}</div>
                </div>
                <div style={{ order: isEven ? 1 : 0, padding: "40px 42px" }}>
                  <p style={{ fontFamily: "'Archivo', sans-serif", fontSize: 12, letterSpacing: "2px", textTransform: "uppercase", color: entry.civColor, fontWeight: 600 }}>{entry.date}</p>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 600, lineHeight: 1.04, margin: "6px 0 12px", letterSpacing: "-.5px" }}>{entry.invention}</h3>
                  <p style={{ fontSize: 18, color: "#3c3225", fontStyle: "italic", marginBottom: 22 }}>{entry.blurb}</p>
                  <div style={{ background: PALETTE.deep, color: "#EDE3CC", borderRadius: 5, padding: "22px 24px", marginBottom: 24, position: "relative", overflow: "hidden" }}>
                    <span style={{ position: "absolute", top: -6, right: 14, fontSize: 60, color: entry.civColor, opacity: 0.4, pointerEvents: "none" }}>❧</span>
                    <span style={{ fontFamily: "'Archivo', sans-serif", fontSize: 11, letterSpacing: "3px", textTransform: "uppercase", color: entry.civColor, fontWeight: 600, display: "block", marginBottom: 8 }}>Efflorescent Lens</span>
                    <p style={{ fontSize: 15, lineHeight: 1.6 }}>{entry.lens}</p>
                  </div>
                  {[["Geometry", entry.geometry], ["Aesthetic geometry", entry.aesthetic], ["Mathematics", entry.math], ["Learning required", entry.learning], ["Grounded in", entry.groundedIn]].map(([k, v]) => (
                    <div key={k} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 18, padding: "12px 0", borderTop: `1px solid ${PALETTE.line}` }}>
                      <span style={{ fontFamily: "'Archivo', sans-serif", fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: PALETTE.teal, fontWeight: 600, paddingTop: 2 }}>{k}</span>
                      <span style={{ fontSize: 14.5, color: "#3c3225" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <section style={{ background: PALETTE.deep, color: "#EDE3CC", padding: "90px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 28px" }}>
          <Reveal>
            <p style={{ fontFamily: "'Archivo', sans-serif", fontSize: 12, letterSpacing: "4px", textTransform: "uppercase", color: PALETTE.gold, fontWeight: 600 }}>8-Week Arc</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 4.5vw, 52px)", fontWeight: 600, lineHeight: 1.05, margin: "10px 0 12px" }}>
              Weekly <em style={{ color: "#E8C97A" }}>Options</em>
            </h2>
            <div style={{ height: 2, width: 64, background: PALETTE.gold, marginBottom: 16 }} />
            <p style={{ color: "#C9BCA0", fontSize: 17, maxWidth: 700, marginBottom: 36 }}>Administrators may mix, shorten, or double any week. The catalogue is sized to possibility, not to a fixed calendar.</p>
          </Reveal>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
              <thead>
                <tr style={{ borderBottom: "2px solid rgba(232,201,122,.4)" }}>
                  {["Week", "Civilization", "The Bloom", "Core Geometry", "Mathematics"].map((h) => (
                    <th key={h} style={{ fontFamily: "'Archivo', sans-serif", fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", textAlign: "left", padding: "14px 16px", color: "#E8C97A", fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["01", "Prehistory", "The first mark becomes mathematics", "Spiral, line, tally", "Counting, grouping, sequence"],
                  ["02", "Egypt", "The rope that builds a right angle", "Triangle, slope, seked", "Pythagorean triple (3-4-5), fractions"],
                  ["03", "Mesopotamia", "The wheel that counts the sky", "Circle, rosette, cylinder", "Sexagesimal, 360°, area of circle"],
                  ["04", "India", "The fire that squares the circle", "Square, diagonal, altar cord", "√2, Pythagorean theorem, zero"],
                  ["05", "China", "The shadow that measures the sun", "Gnomon, circle of 8, jade disc", "Similar triangles, gou-gu rule, π≈3"],
                  ["06", "Persia", "The water that climbs the hill", "Arch, slope, fourfold garden", "Gradient, ratio, proportion"],
                  ["07", "Greece", "The proof that needs no measuring", "Compass-straightedge, golden ratio", "Euclid Elements, deductive proof"],
                  ["08", "Islamic Golden Age", "The star that tiles forever", "Girih, 10-point star, tessellation", "Angles around a point, algebra"],
                ].map(([wk, civ, bloom, geo, math]) => (
                  <tr key={wk} style={{ borderBottom: "1px solid rgba(255,255,255,.1)" }}>
                    <td style={{ padding: "16px", fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, color: "#E8C97A", whiteSpace: "nowrap" }}>{wk}</td>
                    <td style={{ padding: "16px", fontFamily: "'Archivo', sans-serif", fontWeight: 600, color: "#F6F0E2" }}>{civ}</td>
                    <td style={{ padding: "16px", color: "#C9BCA0", fontStyle: "italic", fontFamily: "'Spectral', serif" }}>{bloom}</td>
                    <td style={{ padding: "16px", color: "#C9BCA0", fontFamily: "'Archivo', sans-serif", fontSize: 13 }}>{geo}</td>
                    <td style={{ padding: "16px", color: "#C9BCA0", fontFamily: "'Archivo', sans-serif", fontSize: 13 }}>{math}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ textAlign: "center", background: PALETTE.paper2, padding: "90px 28px" }}>
        <Reveal>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 600, fontStyle: "italic", maxWidth: 820, margin: "0 auto 18px", lineHeight: 1.1 }}>
            The mathematics is never announced. It is embedded in the rope they stretch, the tile they cut, the altar they lay out.
          </h2>
          <p style={{ fontSize: 18, color: "#4a3f30", maxWidth: 620, margin: "0 auto" }}>
            Each efflorescent week ends in something a child made with their hands — and can explain with their mind.
          </p>
          <p style={{ fontFamily: "'Archivo', sans-serif", fontSize: 12, letterSpacing: "1px", color: "#8a7a5e", marginTop: 40, borderTop: `1px solid ${PALETTE.line}`, paddingTop: 24, display: "inline-block" }}>
            EUCLID Summer Camp · Administrator's Research Companion · Volume I · Project EUCLID
          </p>
        </Reveal>
      </section>
    </div>
  );
}
