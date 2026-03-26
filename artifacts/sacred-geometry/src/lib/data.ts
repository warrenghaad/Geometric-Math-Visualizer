export interface Tradition {
  id: string;
  name: string;
  description: string;
  image: string;
  color: string;
}

export interface PatternParam {
  id: string;
  name: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  description: string;
}

export interface Pattern {
  id: string;
  traditionId: string;
  name: string;
  description: string;
  formula: string;
  params: PatternParam[];
}

export const traditions: Tradition[] = [
  {
    id: "greek",
    name: "Hellenic Proportions",
    description: "Exploring the Golden Ratio, Platonic Solids, and the mathematical harmony that ancient Greeks believed ordered the cosmos.",
    image: "greek-thumb.png",
    color: "from-amber-600/20 to-orange-900/20"
  },
  {
    id: "islamic",
    name: "Islamic Tessellations",
    description: "The infinite geometry of wallpaper groups, arabesques, and the mathematical pursuit of unity (Tawhid) through unbreaking patterns.",
    image: "islamic-thumb.png",
    color: "from-emerald-600/20 to-teal-900/20"
  },
  {
    id: "persian",
    name: "Persian Girih",
    description: "Complex star polygons and strapwork based on five-fold and ten-fold symmetries, predating modern Penrose tiling by centuries.",
    image: "persian-thumb.png",
    color: "from-blue-600/20 to-indigo-900/20"
  },
  {
    id: "mesopotamian",
    name: "Mesopotamian Roots",
    description: "The base-60 (sexagesimal) number system and early algorithmic geometry found on cuneiform clay tablets like YBC 7289.",
    image: "meso-thumb.png",
    color: "from-red-800/20 to-rose-950/20"
  }
];

export const patterns: Pattern[] = [
  {
    id: "golden-spiral",
    traditionId: "greek",
    name: "The Golden Spiral",
    description: "A logarithmic spiral whose growth factor is φ, the golden ratio. It is approximated by the Fibonacci sequence.",
    formula: "r = a e^{\\theta \\cot \\phi} \\quad \\text{where} \\quad \\phi = \\frac{1 + \\sqrt{5}}{2}",
    params: [
      { id: "iterations", name: "Iterations", min: 1, max: 12, step: 1, defaultValue: 8, description: "Number of Fibonacci squares to generate" }
    ]
  },
  {
    id: "seed-of-life",
    traditionId: "islamic",
    name: "Seed of Life",
    description: "A universal pattern forming the basis of many Islamic geometric designs. It consists of seven overlapping circles with the same radius.",
    formula: "(x - x_i)^2 + (y - y_i)^2 = r^2 \\quad \\text{for} \\quad i \\in \\{0..6\\}",
    params: [
      { id: "layers", name: "Expansion Layers", min: 1, max: 4, step: 1, defaultValue: 2, description: "Number of concentric layers of circles" },
      { id: "radius", name: "Circle Radius", min: 20, max: 100, step: 5, defaultValue: 40, description: "Base radius of each circle" }
    ]
  },
  {
    id: "star-polygon",
    traditionId: "persian",
    name: "Girih Star Polygon",
    description: "A regular star polygon {n/k} is created by connecting every k-th point out of n points spaced equally on a circle.",
    formula: "\\theta_i = \\frac{2\\pi \\cdot k \\cdot i}{n} \\pmod{2\\pi}",
    params: [
      { id: "points", name: "Points (n)", min: 5, max: 24, step: 1, defaultValue: 10, description: "Total number of points on the circle" },
      { id: "step", name: "Step (k)", min: 1, max: 12, step: 1, defaultValue: 3, description: "Interval between connected points" }
    ]
  },
  {
    id: "babylonian-root",
    traditionId: "mesopotamian",
    name: "YBC 7289: Root 2",
    description: "Visualization of the famous Babylonian clay tablet demonstrating an incredibly accurate base-60 approximation of the square root of 2.",
    formula: "\\sqrt{2} \\approx 1 + \\frac{24}{60} + \\frac{51}{60^2} + \\frac{10}{60^3}",
    params: [
      { id: "precision", name: "Sexagesimal Terms", min: 1, max: 4, step: 1, defaultValue: 3, description: "Number of terms used in the approximation" }
    ]
  }
];
