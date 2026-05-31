import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Layers, GraduationCap, Eye, Map, BookOpen, Compass, Sparkles, ExternalLink, Filter, Maximize2, Minimize2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Nav from "@/components/Nav";

const civilizations = [
  {
    id: "prehistory",
    label: "Prehistory",
    title: "The First Marks",
    era: "30,000 → 3000 BCE",
    region: "Global — Africa, Europe, Near East",
    color: "from-slate-400 to-slate-600",
    dotColor: "#5A6280",
    short: "Spiral, line, circle scratched in stone. Where the geometric primitives are born.",
    concepts: ["spiral", "line", "circle", "tally", "symmetry"],
    essentialQuestion: "How did humans first turn observation into mathematical marks?",
    gradeNote: "Start here for Grades 3–4: hands-on mark-making and counting activities anchor this civilization.",
    artifacts: [
      {
        title: "Ishango Bone",
        date: "c. 20,000 BCE",
        region: "Central Africa",
        institution: "Royal Belgian Institute of Natural Sciences",
        license: "CC BY-SA 3.0",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/62/Os_d%27Ishango_IRSNB.JPG",
        source: "https://commons.wikimedia.org/wiki/File:Os_d%27Ishango_IRSNB.JPG",
        geometry: "Tally marks, grouping, numerical sequence",
        note: "A powerful entry point: a simple line becomes a mathematical record. Ask students — what is being counted?",
      },
      {
        title: "Cueva de las Manos Hand Stencils",
        date: "c. 7300 BCE → 700 CE",
        region: "Patagonia, Argentina",
        institution: "Wikimedia Commons / Santa Cruz Province",
        license: "Public Domain",
        image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Cuevamanos1.JPG",
        source: "https://commons.wikimedia.org/wiki/File:Cuevamanos1.JPG",
        geometry: "Outline, contour, negative space, repeated forms",
        note: "Connects body, mark, repetition, and early spatial awareness. What is the geometry of a hand?",
      },
      {
        title: "Newgrange Triple Spiral",
        date: "c. 3200 BCE",
        region: "Ireland",
        institution: "Wikimedia Commons",
        license: "Public Domain SVG",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/60/Triple-Spiral-Symbol.svg",
        source: "https://commons.wikimedia.org/wiki/File:Triple-Spiral-Symbol.svg",
        geometry: "Spiral, rotation, radial motion, growth",
        note: "A clean vector source for studying curves, growth, and symbolic pattern across cultures.",
      },
    ],
  },
  {
    id: "egypt",
    label: "Egypt",
    title: "Rope & Pyramid",
    era: "3100 → 30 BCE",
    region: "Nile Valley",
    color: "from-amber-400 to-yellow-600",
    dotColor: "#B8862F",
    short: "Rope-stretchers and the seked slope: geometry as land-surveying and monumental construction.",
    concepts: ["triangle", "slope", "proportion", "alignment", "seked"],
    essentialQuestion: "How do you build something perfectly square and perfectly aligned without modern tools?",
    gradeNote: "Grades 4–5 favorite: the rope-triangle activity produces an immediate 'aha' for right angles.",
    artifacts: [
      {
        title: "Giza Pyramid Complex",
        date: "Old Kingdom, c. 2560 BCE",
        region: "Egypt",
        institution: "Wikimedia Commons",
        license: "CC BY-SA / Public Domain",
        image: "https://upload.wikimedia.org/wikipedia/commons/a/af/All_Gizah_Pyramids.jpg",
        source: "https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg",
        geometry: "Triangle, slope, alignment, axial planning",
        note: "Bridges early line and triangle thinking into monumental construction. Base ≈ 230m, nearly perfect cardinal alignment.",
      },
      {
        title: "Rhind Mathematical Papyrus",
        date: "c. 1550 BCE (copy of earlier work)",
        region: "Egypt",
        institution: "British Museum",
        license: "Public Domain",
        image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Rhind_Mathematical_Papyrus.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Rhind_Mathematical_Papyrus.jpg",
        geometry: "Seked (slope ratio), area, volume, fractions",
        note: "Primary source for Egyptian mathematics. The seked formula is a real proportional slope ratio still used in architecture.",
      },
      {
        title: "Eye of Horus / Djed Pillar Medallion",
        date: "New Kingdom period",
        region: "Egypt",
        institution: "Wikimedia Commons",
        license: "Public Domain",
        image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Eye_of_Horus_bw.svg",
        source: "https://commons.wikimedia.org/wiki/File:Eye_of_Horus_bw.svg",
        geometry: "Fractions, eye-parts as unit fractions summing to 63/64",
        note: "The Eye of Horus as a fraction system — each part represents a different power of 1/2. Math embedded in symbolism.",
      },
    ],
  },
  {
    id: "mesopotamia",
    label: "Mesopotamia",
    title: "Wheel & Rosette",
    era: "3500 → 539 BCE",
    region: "Tigris-Euphrates — Sumer, Akkad, Babylon",
    color: "from-orange-400 to-red-600",
    dotColor: "#C97A3E",
    short: "The potter's wheel, the rosette of Inanna, and the sexagesimal number system that gave us 360°.",
    concepts: ["circle", "rotation", "rosette", "sexagesimal", "cylinder"],
    essentialQuestion: "What does a rotating circle teach us about number, time, and beauty?",
    gradeNote: "Pilot civilization for the camp — deepest content. Full week of clay tablets, wheel-making, and canal design.",
    artifacts: [
      {
        title: "Rosette of Inanna (Cylinder Seal)",
        date: "c. 3000–2500 BCE",
        region: "Mesopotamia",
        institution: "The Metropolitan Museum of Art",
        license: "CC0 Public Domain",
        image: "https://collectionapi.metmuseum.org/api/collection/v1/iiif/321621/full/843,/0/default.jpg",
        source: "https://www.metmuseum.org/art/collection/search/321621",
        geometry: "Radial symmetry, petal rotation, 6-fold circle division",
        note: "The rosette is constructed by stepping a compass around a circle — Inanna's emblem is a geometry lesson.",
      },
      {
        title: "Plimpton 322 Cuneiform Tablet",
        date: "c. 1800 BCE",
        region: "Mesopotamia (Old Babylonian)",
        institution: "Columbia University / Wikimedia",
        license: "Public Domain",
        image: "https://upload.wikimedia.org/wikipedia/commons/7/72/Plimpton_322.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Plimpton_322.jpg",
        geometry: "Pythagorean triples, sexagesimal numerals, right triangles",
        note: "A list of Pythagorean triples — Babylonians knew the theorem 1,200 years before Pythagoras.",
      },
      {
        title: "Ur Ziggurat",
        date: "c. 2100 BCE",
        region: "Ur, Mesopotamia",
        institution: "Wikimedia Commons",
        license: "CC BY-SA 3.0",
        image: "https://upload.wikimedia.org/wikipedia/commons/5/50/Ancient_ziggurat_at_Ali_Air_Base_Iraq_2005.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Ancient_ziggurat_at_Ali_Air_Base_Iraq_2005.jpg",
        geometry: "Stepped pyramid, rectangular terraces, axial planning",
        note: "Three stepped platforms on a rectangular base — each level a deliberate proportional reduction.",
      },
    ],
  },
  {
    id: "india",
    label: "India",
    title: "Zero & the Grid",
    era: "2600 → 550 BCE",
    region: "Indus & Gangetic plains",
    color: "from-yellow-500 to-amber-700",
    dotColor: "#9C6B1F",
    short: "Altar cords, the bindu, and the number that holds a place: zero. The Sulba Sutras are the world's first geometry textbook.",
    concepts: ["zero", "square", "diagonal", "altar", "√2"],
    essentialQuestion: "How do you transform a square into a circle of equal area using only a rope?",
    gradeNote: "Strong STEM thread: the Sulba Sutra altar-cord challenge is the most hands-on activity in the full curriculum.",
    artifacts: [
      {
        title: "Mohenjo-daro Grid Plan",
        date: "c. 2600–1900 BCE",
        region: "Indus Valley",
        institution: "Wikimedia Commons",
        license: "Public Domain",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Mohenjodaro_Sindh.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Mohenjodaro_Sindh.jpg",
        geometry: "Orthogonal city grid, standardized brick ratios (4:2:1), great bath planning",
        note: "The grid city as a geometric argument: standardized bricks imply abstract proportional thinking.",
      },
      {
        title: "Sulba Sutra Fire Altar Diagram",
        date: "c. 800–500 BCE",
        region: "India (Vedic period)",
        institution: "Wikimedia Commons",
        license: "Public Domain",
        image: "https://upload.wikimedia.org/wikipedia/commons/9/93/Sulbasutras_Satapatha_Brahmana.svg",
        source: "https://commons.wikimedia.org/wiki/File:Sulbasutras_Satapatha_Brahmana.svg",
        geometry: "Square↔circle equivalence, diagonal of a square = √2, Pythagorean theorem",
        note: "The earliest known statement of what we call the Pythagorean theorem — in a geometry of fire-altar construction.",
      },
      {
        title: "Bakhshali Manuscript (Zero)",
        date: "c. 3rd–4th century CE (oldest zero symbol)",
        region: "India (Gandhara)",
        institution: "Bodleian Library, Oxford",
        license: "CC BY 4.0",
        image: "https://upload.wikimedia.org/wikipedia/commons/3/38/Bakhshali_manuscript.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Bakhshali_manuscript.jpg",
        geometry: "Positional notation, place value, the dot as zero",
        note: "The oldest known written zero — the mathematical invention that makes all large-number geometry possible.",
      },
    ],
  },
  {
    id: "china",
    label: "China",
    title: "Circle & Square",
    era: "1600 BCE → 220 CE",
    region: "Shang, Zhou, Han dynasties",
    color: "from-teal-400 to-emerald-700",
    dotColor: "#1B6E6B",
    short: "Heaven as circle, Earth as square — jade cosmology and the gnomon. Zhang Heng's seismoscope divides a circle into 8.",
    concepts: ["gnomon", "circle", "square", "jade", "shadow"],
    essentialQuestion: "How do you measure the height of a tree — or the sun — using only a stick and its shadow?",
    gradeNote: "The gnomon shadow-measurement is a perfect outdoor STEM activity for any grade level.",
    artifacts: [
      {
        title: "Jade Bi Disc",
        date: "Neolithic → Han Dynasty",
        region: "China",
        institution: "Wikimedia Commons",
        license: "CC BY-SA 4.0",
        image: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Chinese_-_Bi_Disc_-_Walters_71202.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Chinese_-_Bi_Disc_-_Walters_71202.jpg",
        geometry: "Circle with central hole, radial symmetry, circle-in-square cosmology",
        note: "Heaven (circle) over Earth (square) — the bi disc encodes the Chinese cosmological geometry in stone.",
      },
      {
        title: "Zhang Heng's Seismoscope Reconstruction",
        date: "132 CE (original), modern reconstruction",
        region: "China (Han Dynasty)",
        institution: "Wikimedia Commons",
        license: "CC BY-SA",
        image: "https://upload.wikimedia.org/wikipedia/commons/5/50/Seismoscope_zhang_heng.JPG",
        source: "https://commons.wikimedia.org/wiki/File:Seismoscope_zhang_heng.JPG",
        geometry: "Circle of 8 directions, rotational mechanism, angular division",
        note: "Eight dragons in a ring, one ball drops to show earthquake direction — geometry as detection instrument.",
      },
      {
        title: "Chinese Lattice Window",
        date: "Traditional",
        region: "China",
        institution: "Wikimedia Commons",
        license: "CC BY-SA",
        image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Chinese_lattice_window_in_Dunedin_Chinese_Garden.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Chinese_lattice_window_in_Dunedin_Chinese_Garden.jpg",
        geometry: "Lattice, repetition, negative space, modular design",
        note: "Identify the repeating module — can students tile a surface with just this one unit?",
      },
    ],
  },
  {
    id: "persia",
    label: "Persia",
    title: "Garden & Arch",
    era: "550 → 330 BCE",
    region: "Iranian Plateau, Achaemenid Empire",
    color: "from-purple-400 to-violet-700",
    dotColor: "#7A3E8E",
    short: "The fourfold garden and the vault — Persia's qanat water system and chahar-bagh garden encode proportion into landscape.",
    concepts: ["arch", "slope", "vault", "garden", "proportion"],
    essentialQuestion: "How do you move water uphill without a pump — using only slope, ratio, and geometry?",
    gradeNote: "The qanat challenge (slope and constant gradient) is the strongest engineering problem-solving activity in the curriculum.",
    artifacts: [
      {
        title: "Persepolis Hall of 100 Columns",
        date: "c. 515–330 BCE",
        region: "Persepolis, Iran",
        institution: "Wikimedia Commons",
        license: "CC BY-SA 3.0",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/81/Persepolis-Apadana.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Persepolis-Apadana.jpg",
        geometry: "Grid of columns, spacing rhythm, proportional column shafts",
        note: "100 columns on a regular grid — students can measure the spacing relationship and derive the module.",
      },
      {
        title: "Persian Chahar-Bagh Garden (Fin Garden)",
        date: "c. 16th century CE",
        region: "Kashan, Iran",
        institution: "Wikimedia Commons",
        license: "CC BY-SA",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Fin_garden_02.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Fin_garden_02.jpg",
        geometry: "Fourfold symmetry, axial canals, chahar-bagh (four-part garden)",
        note: "The garden as a geometric argument: four quadrants, two axes, water as the organizing principle.",
      },
      {
        title: "Boteh Paisley Textile",
        date: "Sasanian → Qajar period",
        region: "Persia",
        institution: "Wikimedia Commons",
        license: "Public Domain",
        image: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Paisley_motif.svg",
        source: "https://commons.wikimedia.org/wiki/File:Paisley_motif.svg",
        geometry: "Teardrop curve, reflective symmetry, organic repeat motif",
        note: "The boteh (paisley) as a repeated surface motif — can students tile a surface with this irregular shape?",
      },
    ],
  },
  {
    id: "greece",
    label: "Greece",
    title: "Proof & Order",
    era: "800 → 31 BCE",
    region: "Aegean, Ionian, Magna Graecia",
    color: "from-blue-400 to-indigo-700",
    dotColor: "#2A3F8F",
    short: "Euclid turns shapes into proof. The meander, proportion, the column — geometry becomes a philosophical project.",
    concepts: ["proof", "proportion", "golden ratio", "compass", "theorem"],
    essentialQuestion: "Can you prove something is true without measuring it — using only logic and a drawing?",
    gradeNote: "Grades 5–6 pinnacle: compass-and-straightedge constructions are the culminating geometry activity.",
    artifacts: [
      {
        title: "Parthenon West Facade",
        date: "c. 447–432 BCE",
        region: "Athens, Greece",
        institution: "Wikimedia Commons",
        license: "Creative Commons",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/86/Sideview_of_the_Parthenon_from_the_West_Facade_on_March_5%2C_2020.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Sideview_of_the_Parthenon_from_the_West_Facade_on_March_5,_2020.jpg",
        geometry: "Column spacing, vertical rhythm, proportion, entasis correction",
        note: "The columns bulge slightly to appear straight — optical geometry correcting for human perception.",
      },
      {
        title: "Euclid's Elements — Opening Propositions",
        date: "c. 300 BCE",
        region: "Alexandria, Egypt",
        institution: "Wikimedia Commons / Oxford Bodleian",
        license: "Public Domain",
        image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Euclid%27s_Elements%2C_1482.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Euclid%27s_Elements,_1482.jpg",
        geometry: "Point, line, circle, polygon — axiomatic system of geometry",
        note: "The first printed edition of the most influential geometry textbook ever written. Proposition I.1 constructs an equilateral triangle.",
      },
      {
        title: "Greek Meander Pattern",
        date: "c. 600–400 BCE",
        region: "Greece",
        institution: "Wikimedia Commons",
        license: "Public Domain SVG",
        image: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Greek_meander.svg",
        source: "https://commons.wikimedia.org/wiki/File:Greek_meander.svg",
        geometry: "Stepped spiral, rotation, translation, border pattern",
        note: "The meander as a single repeated unit — students design their own interlocking meander tile.",
      },
    ],
  },
  {
    id: "islamic",
    label: "Islamic Golden Age",
    title: "Mystery of the Lost Light",
    era: "750 → 1300 CE",
    region: "Baghdad, Córdoba, Granada",
    color: "from-rose-400 to-red-700",
    dotColor: "#B84E7A",
    short: "The culminating civilization. Eight civilizations' threads gather here: girih tiling, algebra, the astrolabe, the ten-point star.",
    concepts: ["girih", "star", "tessellation", "algebra", "astrolabe"],
    essentialQuestion: "How do you tile an infinite surface with five-sided shapes — with no gaps and no overlaps?",
    gradeNote: "The culminating week for all grade tracks. The girih tile construction is the most visually spectacular activity in the curriculum.",
    artifacts: [
      {
        title: "Alhambra Girih Star Pattern",
        date: "13th–14th century CE",
        region: "Granada, Spain",
        institution: "Wikimedia Commons",
        license: "CC0 Public Domain SVG",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Alhambra_pajarita.svg",
        source: "https://commons.wikimedia.org/wiki/File:Alhambra_pajarita.svg",
        geometry: "Tessellation, 8-pointed star, interlocking polygons, transformation",
        note: "Ideal for layer analysis: the pattern can be decomposed into its repeating unit step by step.",
      },
      {
        title: "Al-Khwarizmi Algebra Manuscript Page",
        date: "c. 820 CE",
        region: "Baghdad (House of Wisdom)",
        institution: "Wikimedia Commons",
        license: "Public Domain",
        image: "https://upload.wikimedia.org/wikipedia/commons/2/27/Image-Al-Kitab_al-mukhtasar_fi_hisab_al-jabr_wa-al-muqabala.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Image-Al-Kitab_al-mukhtasar_fi_hisab_al-jabr_wa-al-muqabala.jpg",
        geometry: "Algebraic proof by geometric diagram — completing the square, literally",
        note: "Al-Khwarizmi proves algebra with squares drawn in the margin. The word 'algebra' comes from the title of this book.",
      },
      {
        title: "Astrolabe (Islamic, Brass)",
        date: "c. 9th–13th century CE",
        region: "Islamic world",
        institution: "Wikimedia Commons",
        license: "CC BY-SA 3.0",
        image: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Astrolabe_-_2.jpg",
        source: "https://commons.wikimedia.org/wiki/File:Astrolabe_-_2.jpg",
        geometry: "Stereographic projection, circle, arc, angular division, rete",
        note: "A complete geometric instrument: the sky projected onto a flat disc using stereographic geometry.",
      },
    ],
  },
];

const allArtifacts = civilizations.flatMap((civ) =>
  civ.artifacts.map((a) => ({ ...a, civLabel: civ.label, civTitle: civ.title, civId: civ.id, civColor: civ.color }))
);

type CivType = typeof civilizations[0];
type ArtifactType = typeof allArtifacts[0];

function cn(...items: (string | boolean | undefined)[]) {
  return items.filter(Boolean).join(" ");
}

const PLACEHOLDER_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%230C1330'/%3E%3Ccircle cx='200' cy='150' r='50' fill='none' stroke='%23C9A23E' stroke-width='1.5' stroke-dasharray='6 4'/%3E%3Cline x1='200' y1='100' x2='200' y2='200' stroke='%23C9A23E' stroke-width='1.5'/%3E%3Cline x1='150' y1='150' x2='250' y2='150' stroke='%23C9A23E' stroke-width='1.5'/%3E%3Ctext x='200' y='265' text-anchor='middle' fill='%23C9A23E' font-size='13' font-family='Georgia%2Cserif' opacity='0.5'%3EArtifact image unavailable%3C%2Ftext%3E%3C%2Fsvg%3E";

export default function CourseCatalogue() {
  const [selectedCiv, setSelectedCiv] = useState(civilizations[0]);
  const [selectedArtifact, setSelectedArtifact] = useState<typeof allArtifacts[0] | null>(null);
  const [query, setQuery] = useState("");
  const [teacherMode, setTeacherMode] = useState(true);
  const [view, setView] = useState<"map" | "gallery">("map");
  const [selectedConcept, setSelectedConcept] = useState("all");
  const [overlayOn, setOverlayOn] = useState(true);
  const [focusMode, setFocusMode] = useState(false);

  const concepts = useMemo(() => {
    const values = new Set<string>();
    civilizations.forEach((c) => c.concepts.forEach((concept) => values.add(concept)));
    return ["all", ...Array.from(values).sort()];
  }, []);

  const filteredArtifacts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allArtifacts.filter((a) => {
      const text = `${a.title} ${a.region} ${a.geometry} ${a.institution} ${a.civTitle}`.toLowerCase();
      const conceptMatch = selectedConcept === "all" || text.includes(selectedConcept);
      const queryMatch = !q || text.includes(q);
      return conceptMatch && queryMatch;
    });
  }, [query, selectedConcept]);

  const currentArtifacts = view === "gallery" ? filteredArtifacts : selectedCiv.artifacts;

  return (
    <div className={cn("min-h-screen overflow-hidden text-stone-100", focusMode ? "bg-black" : "bg-[#0C1330]")}>
      <Nav />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,162,62,0.18),transparent_40%),linear-gradient(135deg,#0C1330,#16265E_50%,#0C1330)] pointer-events-none" />
      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="border-b-4 border-amber-400/60 bg-black/60 px-5 py-4 shadow-2xl backdrop-blur mt-[56px]">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.35em] text-amber-300" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Project EUCLID · Course Catalogue · The Islamic Golden Age
              </p>
              <h1 className="text-2xl font-black text-amber-300 md:text-4xl" style={{ fontFamily: "'Cinzel', serif" }}>
                Eight Civilizations, One Mystery
              </h1>
              <p className="mt-1 max-w-3xl text-sm text-stone-200 md:text-base" style={{ fontFamily: "'Outfit', sans-serif" }}>
                One set of geometric threads, traced from the first mark in stone to its golden synthesis in Baghdad, Córdoba, and Granada.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => setView("map")} className={cn("rounded-full", view === "map" ? "bg-amber-400 text-black" : "bg-stone-800 text-white hover:bg-stone-700")}>
                <Map className="mr-2 h-4 w-4" /> Map
              </Button>
              <Button onClick={() => setView("gallery")} className={cn("rounded-full", view === "gallery" ? "bg-amber-400 text-black" : "bg-stone-800 text-white hover:bg-stone-700")}>
                <Layers className="mr-2 h-4 w-4" /> Gallery
              </Button>
              <Button onClick={() => setTeacherMode((v) => !v)} className="rounded-full bg-stone-800 text-white hover:bg-stone-700">
                {teacherMode ? <GraduationCap className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                {teacherMode ? "Teacher" : "Student"}
              </Button>
              <Button onClick={() => setFocusMode((v) => !v)} className="rounded-full bg-stone-800 text-white hover:bg-stone-700">
                {focusMode ? <Minimize2 className="mr-2 h-4 w-4" /> : <Maximize2 className="mr-2 h-4 w-4" />} Focus
              </Button>
            </div>
          </div>
        </header>

        <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-5 overflow-hidden p-5 lg:grid-cols-[360px_1fr]">
          {!focusMode && (
            <aside className="space-y-4 overflow-auto rounded-3xl border border-amber-300/30 bg-black/45 p-4 shadow-2xl backdrop-blur" style={{ maxHeight: "calc(100vh - 200px)" }}>
              <div className="rounded-2xl bg-gradient-to-br from-amber-300/20 to-blue-900/30 p-4">
                <div className="flex items-center gap-2 text-amber-300">
                  <Compass className="h-5 w-5" />
                  <h2 className="text-lg font-black" style={{ fontFamily: "'Cinzel', serif" }}>Civilization Thread</h2>
                </div>
                <p className="mt-2 text-sm text-stone-200" style={{ fontFamily: "'Outfit', sans-serif" }}>Follow one set of geometric ideas across eight civilizations to the Islamic Golden Age.</p>
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search artifact, region, concept..." className="w-full rounded-2xl border border-amber-300/30 bg-stone-950/70 py-3 pl-10 pr-4 text-sm outline-none ring-amber-300/40 placeholder:text-stone-500 focus:ring-4" style={{ fontFamily: "'Outfit', sans-serif" }} />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-200" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  <Filter className="h-4 w-4" /> Concept Filter
                </div>
                <select value={selectedConcept} onChange={(e) => setSelectedConcept(e.target.value)} className="w-full rounded-2xl border border-amber-300/30 bg-stone-950/70 p-3 text-sm outline-none" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {concepts.map((c) => <option key={c} value={c}>{c === "all" ? "All concepts" : c}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                {civilizations.map((civ, i) => (
                  <button key={civ.id} onClick={() => { setSelectedCiv(civ); setView("map"); }} className={cn("w-full rounded-2xl border p-3 text-left transition hover:scale-[1.01]", selectedCiv.id === civ.id ? "border-amber-300 bg-amber-300/20" : "border-white/10 bg-black/30 hover:border-amber-300/50")}>
                    <div className="flex items-center justify-between gap-3">
                      <span className={cn("rounded-full bg-gradient-to-r px-3 py-1 text-xs font-black text-white", civ.color)}>{civ.label}</span>
                      <span className="text-xs text-stone-400" style={{ fontFamily: "'Outfit', sans-serif" }}>{civ.era.split(" ")[0]}</span>
                    </div>
                    <h3 className="mt-2 font-bold text-stone-100 text-sm" style={{ fontFamily: "'Cinzel', serif" }}>{civ.title}</h3>
                    <p className="mt-1 text-xs text-stone-300" style={{ fontFamily: "'Outfit', sans-serif" }}>{civ.short.substring(0, 70)}…</p>
                  </button>
                ))}
              </div>
            </aside>
          )}

          <section className="overflow-auto rounded-3xl border border-amber-300/30 bg-stone-950/35 p-4 shadow-2xl backdrop-blur" style={{ maxHeight: focusMode ? "calc(100vh - 180px)" : undefined }}>
            {view === "map" ? (
              <CivMap civilizations={civilizations} selectedCiv={selectedCiv} setSelectedCiv={setSelectedCiv} setSelectedArtifact={setSelectedArtifact} teacherMode={teacherMode} />
            ) : (
              <ArtifactGallery artifacts={currentArtifacts} setSelectedArtifact={setSelectedArtifact} teacherMode={teacherMode} />
            )}
          </section>
        </main>
      </div>

      <AnimatePresence>
        {selectedArtifact && (
          <ArtifactModal artifact={selectedArtifact} onClose={() => setSelectedArtifact(null)} teacherMode={teacherMode} overlayOn={overlayOn} setOverlayOn={setOverlayOn} />
        )}
      </AnimatePresence>
    </div>
  );
}

function CivMap({ civilizations, selectedCiv, setSelectedCiv, setSelectedArtifact, teacherMode }: {
  civilizations: CivType[];
  selectedCiv: CivType;
  setSelectedCiv: (civ: CivType) => void;
  setSelectedArtifact: (artifact: ArtifactType | null) => void;
  teacherMode: boolean;
}) {
  return (
    <div className="min-h-full space-y-5">
      <div className="rounded-3xl border border-amber-300/20 bg-black/35 p-5">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300" style={{ fontFamily: "'Outfit', sans-serif" }}>One Thread · Eight Civilizations</p>
            <h2 className="mt-1 text-3xl font-black text-white" style={{ fontFamily: "'Cinzel', serif" }}>Geometry Across Time & Culture</h2>
          </div>
          <div className="rounded-2xl border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm text-amber-100" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Click a civilization, then explore its artifacts below.
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_center,rgba(255,214,102,0.1),transparent_60%)] p-6">
        <div className="absolute left-10 right-10 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-amber-300/40 via-rose-300/40 to-amber-300/40 md:block" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {civilizations.map((civ, idx) => (
            <motion.button key={civ.id} whileHover={{ y: -6, scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={() => setSelectedCiv(civ)} className="relative z-10 text-left">
              <div className={cn("relative min-h-28 overflow-hidden rounded-2xl border p-3 shadow-xl transition", selectedCiv.id === civ.id ? "border-amber-300 bg-white text-stone-950" : "border-white/15 bg-black/60 text-white hover:border-amber-300/70")}>
                <svg className="absolute right-1 bottom-1 opacity-20" style={{ animation: "spin 18s linear infinite" }} viewBox="0 0 40 40" width="38" height="38">
                  {civ.id === "prehistory" && <path d="M20 20 m0-12 a12 12 0 1 1-.1 0 M20 20 m0-7 a7 7 0 1 1-.1 0 M20 20 m0-3 a3 3 0 1 1-.1 0" fill="none" stroke={civ.dotColor} strokeWidth="1.5" />}
                  {civ.id === "egypt" && <polygon points="20,4 36,34 4,34" fill="none" stroke={civ.dotColor} strokeWidth="1.5" />}
                  {civ.id === "mesopotamia" && <><circle cx="20" cy="20" r="14" fill="none" stroke={civ.dotColor} strokeWidth="1.2" /><circle cx="20" cy="20" r="7" fill="none" stroke={civ.dotColor} strokeWidth="1.2" /><circle cx="20" cy="20" r="2" fill={civ.dotColor} /></>}
                  {civ.id === "india" && <><rect x="8" y="8" width="24" height="24" fill="none" stroke={civ.dotColor} strokeWidth="1.5" /><line x1="8" y1="8" x2="32" y2="32" stroke={civ.dotColor} strokeWidth="1.2" /></>}
                  {civ.id === "china" && <><circle cx="20" cy="20" r="14" fill="none" stroke={civ.dotColor} strokeWidth="1.5" /><circle cx="20" cy="20" r="4" fill="none" stroke={civ.dotColor} strokeWidth="1.5" /></>}
                  {civ.id === "persia" && <path d="M8 32 Q20 8 32 32" fill="none" stroke={civ.dotColor} strokeWidth="1.5" />}
                  {civ.id === "greece" && <polygon points="20,6 24,15 34,15 26,21 29,31 20,25 11,31 14,21 6,15 16,15" fill="none" stroke={civ.dotColor} strokeWidth="1.2" />}
                  {civ.id === "islamic" && <><polygon points="20,5 23,14 32,14 25,20 28,29 20,23 12,29 15,20 8,14 17,14" fill="none" stroke={civ.dotColor} strokeWidth="1" /><circle cx="20" cy="20" r="5" fill="none" stroke={civ.dotColor} strokeWidth="1" /></>}
                </svg>
                <div className={cn("mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-black text-white", civ.color)}>{idx + 1}</div>
                <h3 className="text-xs font-black leading-tight" style={{ fontFamily: "'Cinzel', serif" }}>{civ.label}</h3>
                <p className={cn("mt-1 text-[10px]", selectedCiv.id === civ.id ? "text-stone-600" : "text-stone-400")} style={{ fontFamily: "'Outfit', sans-serif" }}>{civ.era.split("→")[0].trim()}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <Card className="border-amber-300/20 bg-black/45 text-white">
          <CardContent className="p-5">
            <div className={cn("mb-4 inline-flex rounded-full bg-gradient-to-r px-4 py-2 text-sm font-black text-white", selectedCiv.color)}>{selectedCiv.label}</div>
            <h2 className="text-2xl font-black text-amber-200" style={{ fontFamily: "'Cinzel', serif" }}>{selectedCiv.title}</h2>
            <p className="mt-1 text-xs text-stone-400" style={{ fontFamily: "'Outfit', sans-serif" }}>{selectedCiv.era} · {selectedCiv.region}</p>
            <p className="mt-3 text-stone-200" style={{ fontFamily: "'Outfit', sans-serif" }}>{selectedCiv.short}</p>
            <div className="mt-4 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4">
              <div className="flex items-center gap-2 font-bold text-amber-200" style={{ fontFamily: "'Outfit', sans-serif" }}>
                <BookOpen className="h-4 w-4" /> Essential Question
              </div>
              <p className="mt-2 text-sm text-stone-100 italic" style={{ fontFamily: "'Spectral', serif" }}>{selectedCiv.essentialQuestion}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedCiv.concepts.map((c) => <span key={c} className="rounded-full bg-stone-800 px-3 py-1 text-xs text-amber-100" style={{ fontFamily: "'Outfit', sans-serif" }}>{c}</span>)}
            </div>
            {teacherMode && (
              <div className="mt-5 rounded-2xl border border-cyan-300/30 bg-cyan-300/10 p-4 text-sm text-cyan-50" style={{ fontFamily: "'Outfit', sans-serif" }}>
                <strong>Grade note:</strong> {selectedCiv.gradeNote}
              </div>
            )}
          </CardContent>
        </Card>
        <ArtifactGallery artifacts={selectedCiv.artifacts} setSelectedArtifact={setSelectedArtifact} teacherMode={teacherMode} compact />
      </div>

      <WeeklyTable />
      <GradeTrackCards />
      <CatalogueCTA />
    </div>
  );
}

function GradeTrackCards() {
  const tracks = [
    {
      band: "bg-gradient-to-r from-emerald-600 to-teal-500",
      label: "Grades 3–4",
      title: "Hands-On Builders",
      tagline: "Every proof begins with a mark in the dirt.",
      topics: ["Tallying & counting", "Rope geometry", "Symmetry in nature", "Circle & spiral", "Shadow measurement"],
      skills: ["Fine motor via clay & cord", "Pattern recognition", "Comparative observation", "Spatial vocabulary"],
      civs: "Prehistory → Egypt → Mesopotamia",
    },
    {
      band: "bg-gradient-to-r from-amber-500 to-orange-500",
      label: "Grades 4–5",
      title: "Pattern Detectives",
      tagline: "The same idea keeps appearing — in different languages, different centuries.",
      topics: ["Pythagorean theorem", "√2 & the altar cord", "The Gnomon & shadow", "Ratios & proportion", "Compass-straightedge"],
      skills: ["Mathematical conjecture", "Cross-cultural comparison", "Geometric proof sketching", "Reading primary sources"],
      civs: "India → China → Persia → Greece",
    },
    {
      band: "bg-gradient-to-r from-violet-600 to-blue-500",
      label: "Grades 5–6",
      title: "Mathematical Thinkers",
      tagline: "Al-Khwarizmi asked: what if we named the unknown?",
      topics: ["Girih tessellation", "Algebra as language", "Star polygon angles", "Golden ratio", "The Elements — Book I"],
      skills: ["Formal proof structure", "Algebraic notation", "Synthesising 8 civilizations", "Independent research brief"],
      civs: "Islamic Golden Age synthesis",
    },
  ];

  return (
    <div className="rounded-3xl border border-amber-300/20 bg-black/60 p-6">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>Differentiated by Grade</p>
      <h2 className="text-2xl font-black text-white mb-1" style={{ fontFamily: "'Cinzel', serif" }}>Three Grade Tracks</h2>
      <p className="text-sm text-stone-300 mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>All tracks move through the same 8 civilizations and the same essential question. The difference is depth of abstraction, not access to the material.</p>
      <div className="grid gap-5 lg:grid-cols-3">
        {tracks.map((t) => (
          <div key={t.label} className="rounded-2xl border border-white/10 bg-stone-950/60 overflow-hidden">
            <div className={`${t.band} px-5 py-3`}>
              <p className="text-xs font-black uppercase tracking-widest text-white/90" style={{ fontFamily: "'Outfit', sans-serif" }}>{t.label}</p>
              <h3 className="text-lg font-black text-white" style={{ fontFamily: "'Cinzel', serif" }}>{t.title}</h3>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm text-amber-100 italic" style={{ fontFamily: "'Spectral', serif" }}>"{t.tagline}"</p>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-300 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>Topics</p>
                <ul className="space-y-1">
                  {t.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2 text-xs text-stone-200" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      <span className="h-1 w-4 rounded-full bg-amber-400 shrink-0" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-300 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>Skills</p>
                <ul className="space-y-1">
                  {t.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-xs text-stone-300" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      <span className="h-1 w-4 rounded-full bg-cyan-400 shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-white/5 px-4 py-2 text-[10px] text-stone-400" style={{ fontFamily: "'Outfit', sans-serif" }}>
                {t.civs}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CatalogueCTA() {
  return (
    <div className="rounded-3xl border border-amber-300/40 bg-gradient-to-br from-amber-300/10 to-blue-900/20 p-8 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-300 mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>Project EUCLID · Summer Camp</p>
      <h2 className="text-3xl font-black text-white mb-3" style={{ fontFamily: "'Cinzel', serif" }}>Eight Civilizations. One Summer.</h2>
      <p className="text-stone-200 max-w-2xl mx-auto mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
        Every artifact in this catalogue can be touched, rebuilt, and interrogated by a child. The Islamic Golden Age is not a terminus — it is a beginning. Where will your students take it?
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <a href="#" className="inline-flex items-center rounded-full bg-amber-400 px-8 py-3 text-sm font-black text-black hover:bg-amber-300 transition" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Request a Pilot Week
        </a>
        <a href="#" className="inline-flex items-center rounded-full border border-amber-300/60 px-8 py-3 text-sm font-bold text-amber-200 hover:bg-amber-300/10 transition" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Download Full Catalogue
        </a>
      </div>
    </div>
  );
}

function ArtifactGallery({ artifacts, setSelectedArtifact, teacherMode, compact = false }: { artifacts: any[]; setSelectedArtifact: (a: any) => void; teacherMode: boolean; compact?: boolean }) {
  return (
    <div className={cn("grid gap-4", compact ? "xl:grid-cols-3" : "md:grid-cols-2 xl:grid-cols-3")}>
      {artifacts.map((a) => (
        <motion.button key={`${a.title}-${a.source}`} whileHover={{ y: -5 }} onClick={() => setSelectedArtifact(a)} className="group overflow-hidden rounded-3xl border border-white/10 bg-black/45 text-left shadow-xl transition hover:border-amber-300/80">
          <div className="relative h-52 overflow-hidden bg-stone-900">
            <img src={a.image} alt={a.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER_IMG; }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-300" style={{ fontFamily: "'Outfit', sans-serif" }}>{a.civLabel || a.region}</p>
              <h3 className="text-base font-black text-white leading-tight" style={{ fontFamily: "'Cinzel', serif" }}>{a.title}</h3>
            </div>
          </div>
          <div className="space-y-2 p-4">
            <p className="text-sm text-stone-200" style={{ fontFamily: "'Outfit', sans-serif" }}>{a.geometry}</p>
            {teacherMode && <p className="rounded-2xl bg-amber-300/10 p-3 text-xs text-amber-100" style={{ fontFamily: "'Outfit', sans-serif" }}>{a.note}</p>}
            <div className="flex items-center justify-between text-xs text-stone-400" style={{ fontFamily: "'Outfit', sans-serif" }}>
              <span>{a.date}</span>
              <span>{a.license}</span>
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}

function WeeklyTable() {
  const weeks = [
    { week: 1, civ: "Prehistory", bloom: "The first mark becomes mathematics", geometry: "Spiral, line, tally", math: "Counting, grouping, sequence" },
    { week: 2, civ: "Egypt", bloom: "The rope that builds a right angle", geometry: "Triangle, slope, seked", math: "Pythagorean triple (3-4-5), fractions" },
    { week: 3, civ: "Mesopotamia", bloom: "The wheel that counts the sky", geometry: "Circle, rosette, cylinder", math: "Sexagesimal, 360°, area of circle" },
    { week: 4, civ: "India", bloom: "The fire that squares the circle", geometry: "Square, diagonal, altar cord", math: "√2, Pythagorean theorem, zero" },
    { week: 5, civ: "China", bloom: "The shadow that measures the sun", geometry: "Gnomon, circle of 8, jade disc", math: "Similar triangles, gou-gu rule, π≈3" },
    { week: 6, civ: "Persia", bloom: "The water that climbs the hill", geometry: "Arch, slope, fourfold garden", math: "Gradient, ratio, proportion" },
    { week: 7, civ: "Greece", bloom: "The proof that needs no measuring", geometry: "Compass-straightedge, golden ratio", math: "Euclid Elements, deductive proof" },
    { week: 8, civ: "Islamic Golden Age", bloom: "The star that tiles forever", geometry: "Girih, 10-point star, tessellation", math: "Angles around a point, algebra" },
  ];

  return (
    <div className="rounded-3xl border border-amber-300/20 bg-black/60 p-6">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>8-Week Arc</p>
      <h2 className="text-2xl font-black text-white mb-1" style={{ fontFamily: "'Cinzel', serif" }}>Weekly Options</h2>
      <p className="text-sm text-stone-300 mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>Administrators may mix, shorten, or double any week — the catalogue is sized to possibility, not to a fixed calendar.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-amber-300/30">
              {["Week", "Civilization", "The Bloom", "Core Geometry", "Mathematics"].map((h) => (
                <th key={h} className="text-left py-3 px-4 text-xs font-bold uppercase tracking-widest text-amber-300" style={{ fontFamily: "'Outfit', sans-serif" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((row, i) => (
              <tr key={i} className="border-b border-white/8 hover:bg-white/4 transition-colors">
                <td className="py-4 px-4 text-amber-200 font-black text-xl" style={{ fontFamily: "'Cinzel', serif" }}>{String(row.week).padStart(2, "0")}</td>
                <td className="py-4 px-4 font-bold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>{row.civ}</td>
                <td className="py-4 px-4 text-stone-200 italic" style={{ fontFamily: "'Spectral', serif" }}>{row.bloom}</td>
                <td className="py-4 px-4 text-stone-300 text-xs" style={{ fontFamily: "'Outfit', sans-serif" }}>{row.geometry}</td>
                <td className="py-4 px-4 text-stone-300 text-xs" style={{ fontFamily: "'Outfit', sans-serif" }}>{row.math}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ArtifactModal({ artifact, onClose, teacherMode, overlayOn, setOverlayOn }: {
  artifact: ArtifactType;
  onClose: () => void;
  teacherMode: boolean;
  overlayOn: boolean;
  setOverlayOn: (v: boolean) => void;
}) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur">
      <motion.div initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, scale: 0.96 }} className="grid max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-3xl border border-amber-300/40 bg-[#0C1330] shadow-2xl lg:grid-cols-[1.25fr_0.75fr]">
        <div className="relative min-h-[380px] bg-black">
          <img src={artifact.image} alt={artifact.title} className="h-full max-h-[92vh] w-full object-contain" onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER_IMG; }} />
          {overlayOn && (
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(201,162,62,0.7)" strokeWidth="0.4" strokeDasharray="2 1" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(201,162,62,0.7)" strokeWidth="0.4" strokeDasharray="2 1" />
              <circle cx="50" cy="50" r="28" fill="none" stroke="rgba(14,124,140,0.7)" strokeWidth="0.5" />
              <path d="M20 78 C35 20, 65 20, 80 78" fill="none" stroke="rgba(255,105,180,0.6)" strokeWidth="0.6" />
            </svg>
          )}
          <div className="absolute left-4 top-4 rounded-full bg-black/75 px-3 py-2 text-xs font-bold text-amber-200" style={{ fontFamily: "'Outfit', sans-serif" }}>{artifact.geometry}</div>
        </div>
        <div className="overflow-auto p-6 text-white">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300" style={{ fontFamily: "'Outfit', sans-serif" }}>Artifact Viewer</p>
              <h2 className="mt-1 text-2xl font-black text-white" style={{ fontFamily: "'Cinzel', serif" }}>{artifact.title}</h2>
              <p className="mt-1 text-sm text-stone-300" style={{ fontFamily: "'Outfit', sans-serif" }}>{artifact.date} · {artifact.region}</p>
            </div>
            <Button onClick={onClose} className="rounded-full bg-stone-800 hover:bg-stone-700"><X className="h-5 w-5" /></Button>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4">
              <h3 className="font-bold text-amber-200" style={{ fontFamily: "'Outfit', sans-serif" }}>Geometric Reading</h3>
              <p className="mt-2 text-sm text-stone-100" style={{ fontFamily: "'Outfit', sans-serif" }}>{artifact.geometry}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
              <h3 className="font-bold text-stone-100" style={{ fontFamily: "'Outfit', sans-serif" }}>Curriculum Note</h3>
              <p className="mt-2 text-sm text-stone-200" style={{ fontFamily: "'Outfit', sans-serif" }}>{artifact.note}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => setOverlayOn(!overlayOn)} className="rounded-full bg-amber-400 text-black hover:bg-amber-300">
                <Sparkles className="mr-2 h-4 w-4" /> {overlayOn ? "Hide" : "Show"} overlay
              </Button>
              <a href={artifact.source} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-stone-800 px-4 py-2 text-sm font-bold text-white hover:bg-stone-700">
                <ExternalLink className="mr-2 h-4 w-4" /> Open source
              </a>
            </div>
            {teacherMode && (
              <div className="rounded-2xl border border-cyan-300/30 bg-cyan-300/10 p-4 text-sm text-cyan-50">
                <h3 className="font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>Teacher Prompt</h3>
                <p className="mt-2" style={{ fontFamily: "'Outfit', sans-serif" }}>Have students describe what they can prove from the image, what they can infer, and what they would need a source note to verify.</p>
              </div>
            )}
            <div className="rounded-2xl border border-white/10 bg-black/35 p-4 text-xs text-stone-300" style={{ fontFamily: "'Outfit', sans-serif" }}>
              <p><strong>Institution:</strong> {artifact.institution}</p>
              <p className="mt-1"><strong>License:</strong> {artifact.license}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
