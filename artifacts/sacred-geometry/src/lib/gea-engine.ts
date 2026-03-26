export interface PrimitiveDef {
  name: string;
  dim: number;
  type: string;
  symbol: string;
  physics: string;
  canDo: string[];
  cannotDo: string[];
}

export interface OperationDef {
  name: string;
  desc: string;
  icon: string;
}

export interface DurationDef {
  name: string;
  desc: string;
  factor: number;
}

export interface VectorDimDef {
  name: string;
  dim: number;
}

export interface GEAResult {
  inputPrimitive: PrimitiveDef;
  operation: OperationDef;
  duration: DurationDef;
  vector: VectorDimDef;
  outputDim: number;
  forceVecDim: number;
  constructionVectors: number;
  cogLevel: number;
  cogLabel: string;
  results: string[];
  functionalities: string[];
  simpleMachines: string[];
  emanations: string[];
  isParallel: boolean;
}

export interface KnownCombination {
  a: string;
  aOp: string;
  b: string;
  name: string;
  desc: string;
  complexity: number;
  machine: string;
}

export const PRIMITIVES: Record<string, PrimitiveDef> = {
  point: {
    name: "Point", dim: 0, type: "GEA.Sh", symbol: "•",
    physics: "Center of mass. Where force converges.",
    canDo: ["Locate position", "Balance forces", "Anchor rotation"],
    cannotDo: ["Extend", "Enclose", "Distribute"],
  },
  line: {
    name: "Line", dim: 1, type: "GEA.Sh", symbol: "─",
    physics: "Force vector. Direction + magnitude.",
    canDo: ["Transmit force", "Define direction", "Connect two points", "Measure distance"],
    cannotDo: ["Enclose area", "Distribute pressure", "Rotate without anchor"],
  },
  angle: {
    name: "Angle", dim: 1, type: "GEA.Sh", symbol: "∠",
    physics: "Force resolution. Where directions meet.",
    canDo: ["Split force into components", "Determine mechanical advantage", "Create rigidity when closed"],
    cannotDo: ["Enclose without closure", "Roll", "Distribute evenly"],
  },
  curve: {
    name: "Curve", dim: 1, type: "GEA.Sh", symbol: "⌢",
    physics: "Continuous force. Force that doesn't stop acting.",
    canDo: ["Redirect force smoothly", "Contain pressure evenly", "Enable rotation", "Create periodic motion"],
    cannotDo: ["Create straight-line translation alone", "Grip or hold (no edges)", "Tile a plane"],
  },
  plane: {
    name: "Plane", dim: 2, type: "GEA.Sh", symbol: "▱",
    physics: "Field. A value at every point in flat space.",
    canDo: ["Distribute pressure", "Constrain motion to 2 directions", "Tile space", "Map positions"],
    cannotDo: ["Enclose volume alone", "Create rigidity", "Focus force"],
  },
  triangle: {
    name: "Triangle", dim: 2, type: "GEA.Sh", symbol: "△",
    physics: "Load distribution. Only rigid polygon.",
    canDo: ["Resist deformation", "Decompose force", "Create structural stability", "Reduce required force (as ramp)"],
    cannotDo: ["Roll", "Distribute evenly (concentrates at vertices)", "Contain pressure evenly"],
  },
  square: {
    name: "Square", dim: 2, type: "GEA.Sh", symbol: "□",
    physics: "Tessellation + measurement. Perfect tiling.",
    canDo: ["Tile plane with zero gaps", "Create orthogonal channels", "Measure area", "Distribute to 4 neighbors"],
    cannotDo: ["Resist shear", "Roll", "Contain pressure efficiently (corner stress)"],
  },
};

export const OPERATIONS: Record<string, OperationDef> = {
  sweep: { name: "Sweep", desc: "Translate along a path", icon: "→" },
  rotate: { name: "Rotate", desc: "Spin around an axis", icon: "↻" },
  extrude: { name: "Extrude", desc: "Push perpendicular to surface", icon: "⬆" },
  close: { name: "Close", desc: "Connect end to start", icon: "○" },
  tile: { name: "Tile", desc: "Repeat to fill space", icon: "▦" },
  fold: { name: "Fold", desc: "Bend along a line", icon: "⌐" },
  overlay: { name: "Overlay", desc: "Stack with rotation offset", icon: "⊕" },
  intersect: { name: "Intersect", desc: "Cut with another form", icon: "✕" },
  project: { name: "Project", desc: "Flatten to lower dimension", icon: "⤓" },
};

export const DURATIONS: Record<string, DurationDef> = {
  zero: { name: "Zero / Instant", desc: "Frozen. No motion.", factor: 0 },
  partial: { name: "Partial", desc: "Ghost visible. Incomplete form.", factor: 0.5 },
  full: { name: "Full (single axis)", desc: "Complete revolution or closure.", factor: 1 },
  full_all: { name: "Full (all axes)", desc: "Every orientation visited.", factor: 2 },
  infinite_minus: { name: "∞ − 1", desc: "Sphere with symmetry memory.", factor: 3 },
};

export const VECTOR_DIMS: Record<string, VectorDimDef> = {
  "0d": { name: "0D (stationary)", dim: 0 },
  "1d_straight": { name: "1D straight", dim: 1 },
  "1d_curved": { name: "1D curved", dim: 1 },
  "2d": { name: "2D (surface)", dim: 2 },
  "3d": { name: "3D (volume)", dim: 3 },
  screw: { name: "Screw (translate + rotate)", dim: 2 },
};

export const KNOWN_COMBINATIONS: KnownCombination[] = [
  { a: "curve", aOp: "close", b: "line", name: "Wheel & Axle", desc: "Circle rotation → linear translation. Locomotion.", complexity: 2, machine: "Wheel and Axle" },
  { a: "curve", aOp: "close", b: "curve", name: "Pulley", desc: "Circle + rope curve. Force redirection.", complexity: 2, machine: "Pulley" },
  { a: "triangle", aOp: "close", b: "triangle", name: "Wedge", desc: "Two inclined planes back-to-back. Material splitting.", complexity: 2, machine: "Wedge" },
  { a: "line", aOp: "sweep", b: "point", name: "Lever", desc: "Line pivoting at point. Force multiplication.", complexity: 2, machine: "Lever" },
  { a: "curve", aOp: "close", b: "triangle", name: "Screw", desc: "Triangle wrapped around circle. Rotation → linear advance.", complexity: 3, machine: "Screw" },
  { a: "square", aOp: "overlay", b: "square", name: "8-Pointed Star", desc: "Two squares rotated 45°. 8-fold directional symmetry.", complexity: 2, machine: "Compass Rose (navigational)" },
  { a: "triangle", aOp: "tile", b: "triangle", name: "Hexagon", desc: "6 triangles sharing a vertex. Maximum efficient tiling.", complexity: 3, machine: "Honeycomb / Gear teeth" },
  { a: "curve", aOp: "close", b: "angle", name: "Cam / Gear", desc: "Circle with angular teeth. Converts smooth rotation to stepped output.", complexity: 3, machine: "Gear train" },
  { a: "plane", aOp: "fold", b: "triangle", name: "Pyramid", desc: "4 triangular planes meeting at apex. Maximum gravitational stability.", complexity: 4, machine: "Buttressed structure" },
];

const COG_LABELS = [
  "",
  "Unary (recognition)",
  "Binary (shape + property)",
  "Ternary (shape + property + application)",
  "Quaternary (shape + property + material + mechanism)",
  "Quinary (full integration)",
];

export function computeResult(
  primitive: string | null,
  operation: string | null,
  duration: string | null,
  vectorDim: string | null
): GEAResult | null {
  if (!primitive || !operation || !duration || !vectorDim) return null;

  const p = PRIMITIVES[primitive];
  const op = OPERATIONS[operation];
  const dur = DURATIONS[duration];
  const vec = VECTOR_DIMS[vectorDim];
  if (!p || !op || !dur || !vec) return null;

  const isParallel =
    (p.dim === 1 && vectorDim === "1d_straight") ||
    (p.dim === 0 && vectorDim === "0d");
  const outputDim = isParallel ? p.dim : Math.min(3, p.dim + vec.dim);
  const forceVecDim = Math.max(0, vec.dim - 1);

  let constructionVectors = 0;
  if (vec.dim > 0) constructionVectors++;
  if (operation === "rotate" || operation === "overlay") constructionVectors++;
  if (vectorDim === "screw") constructionVectors = 3;
  if (duration === "full_all") constructionVectors = Math.max(constructionVectors, 3);

  const cogLevel = Math.min(5, 1 + constructionVectors);

  const results: string[] = [];
  const functionalities: string[] = [];
  const simpleMachines: string[] = [];
  const emanations: string[] = [];

  if (primitive === "point") {
    if (operation === "sweep" && vectorDim === "1d_straight") {
      results.push("Line");
      functionalities.push("Creates direction and distance");
    }
    if (operation === "sweep" && vectorDim === "1d_curved") {
      results.push("Arc / Curve");
      functionalities.push("Creates trajectory path");
    }
    if (operation === "rotate" && duration !== "zero") {
      results.push("Circle");
      functionalities.push("Creates boundary of equal radius");
      simpleMachines.push("Wheel (if + axle line)");
    }
    if (vectorDim === "2d") {
      results.push("Disc / Surface");
      functionalities.push("Creates area for distribution");
    }
    if (vectorDim === "3d") {
      results.push("Sphere / Volume");
      functionalities.push("Creates containment in all directions");
    }
  }

  if (primitive === "line") {
    if (operation === "sweep" && vectorDim === "1d_straight") {
      if (isParallel) {
        results.push("Longer Line (no dimension gain)");
        functionalities.push("Extends reach but adds no new capability — parallel motion doesn't add dimension");
      } else {
        results.push("Rectangle / Plane");
        functionalities.push("Creates surface area for pressure distribution");
      }
    }
    if (operation === "rotate") {
      results.push(duration === "full" || duration === "full_all" ? "Circle / Cylinder" : "Arc / Partial sweep");
      functionalities.push("Converts linear force to rotational sweep");
      if (duration === "full" || duration === "full_all") {
        simpleMachines.push("Wheel and Axle");
      }
    }
    if (operation === "extrude") {
      results.push("Plane / Rectangle");
      functionalities.push("Creates flat surface for load bearing");
    }
  }

  if (primitive === "angle") {
    if (operation === "close") {
      if (duration === "partial") {
        results.push("Triangle (3 closures)");
        functionalities.push("Minimum rigid structure — resists deformation");
        simpleMachines.push("Inclined Plane (in profile)");
        simpleMachines.push("Wedge (doubled)");
      }
      if (duration === "full") {
        results.push("Regular Polygon (n closures)");
        functionalities.push("Distributes force to n neighbors at equal angles");
      }
    }
    if (operation === "rotate") {
      results.push("Cone");
      functionalities.push("Concentrates/disperses force from point to circle or vice versa");
    }
    if (operation === "tile") {
      results.push("Tessellation (angle-dependent)");
      functionalities.push("Fills plane — valid only if angles sum to 360° at vertex");
    }
  }

  if (primitive === "curve") {
    if (operation === "close") {
      results.push(duration === "full" ? "Circle / Ellipse" : "Arc (open curve)");
      functionalities.push(
        duration === "full"
          ? "Equal-radius containment. Isotropic in-plane emanation"
          : "Partial containment. Force redirection along arc"
      );
      if (duration === "full") {
        simpleMachines.push("Wheel and Axle (if + point center + line axle)");
        simpleMachines.push("Pulley (if + rope curve)");
      }
    }
    if (operation === "sweep" && vectorDim === "1d_straight") {
      results.push("Spiral (if radius expanding) or Helix (if constant radius + translation)");
      functionalities.push("Converts rotation to linear advance (screw principle)");
      simpleMachines.push("Screw (if wrapped around cylinder)");
    }
    if (operation === "rotate" && (duration === "full" || duration === "full_all")) {
      results.push("Sphere / Torus");
      functionalities.push("3D containment. Uniform pressure distribution in all directions");
    }
  }

  if (primitive === "plane") {
    if (operation === "extrude") {
      results.push("Prism / Volume");
      functionalities.push("Creates enclosed 3D space");
    }
    if (operation === "fold") {
      results.push(duration === "partial" ? "Dihedral angle" : "Polyhedron");
      functionalities.push(
        duration === "partial"
          ? "Creates rigid edge where two surfaces meet"
          : "Creates enclosed 3D structure from flat material"
      );
    }
    if (operation === "tile") {
      results.push("Infinite Grid / Lattice");
      functionalities.push("Fills space uniformly. Basis of all measurement systems");
    }
  }

  if (primitive === "triangle") {
    if (operation === "extrude") {
      results.push("Triangular Prism");
      functionalities.push("Rigid 3D structure — Toblerone shape. Structural beam");
    }
    if (operation === "rotate") {
      if (duration === "full_all") {
        results.push("Sphere with tetrahedral symmetry memory");
        functionalities.push("Maximum stability sphere — still carries triangle's symmetry fingerprint");
      } else if (duration === "partial") {
        results.push("Triskelion / Triskele");
        functionalities.push("Partial rotation ghost — rotational symbol with triangular heritage");
      } else if (duration === "full") {
        results.push("Cone");
        functionalities.push("Force concentration from base to apex (funnel)");
      }
    }
    if (operation === "tile") {
      results.push("Triangular Grid");
      functionalities.push("Strongest possible 2D lattice — every vertex is structurally locked");
    }
    if (operation === "fold") {
      results.push("Tetrahedron (4 triangles) → Icosahedron (20)");
      functionalities.push("Minimum 3D enclosure (tetra) → maximum spherical approx (icosa)");
    }
    emanations.push("Force along sides (decomposition)");
    emanations.push("Cannot: uniform distribution, rolling, pressure containment");
    simpleMachines.push("Inclined Plane (profile IS the ramp)");
    simpleMachines.push("Wedge (two triangles back-to-back)");
  }

  if (primitive === "square") {
    if (operation === "extrude") {
      results.push("Cube");
      functionalities.push("Tiles 3D space perfectly. Every brick, room, shipping container");
    }
    if (operation === "rotate") {
      results.push("Cylinder (around edge)");
      functionalities.push("Smooth containment from flat faces");
    }
    if (operation === "overlay") {
      results.push("8-Pointed Star (two squares at 45°)");
      functionalities.push("8-fold directional partition. Compass rose. Navigation basis");
      emanations.push("8 discrete radial directions at 45° intervals");
    }
    if (operation === "tile") {
      results.push("Infinite Square Grid");
      functionalities.push("Orthogonal coordinate system. Graph paper. City grids. Pixel grids");
    }
    if (operation === "fold") {
      results.push("Cube (6 folds)");
      functionalities.push("6 faces = complete rectilinear enclosure");
    }
    emanations.push("Orthogonal force channels (horizontal + vertical)");
    emanations.push("Cannot: resist shear, roll, contain pressure efficiently");
  }

  if (results.length === 0) {
    results.push(`${p.name} + ${op.name} (${dur.name})`);
    functionalities.push("Custom combination — analyze by decomposing into known patterns");
  }

  if (emanations.length === 0) {
    if (primitive === "point") emanations.push("Omnidirectional from center (radiates equally)");
    if (primitive === "line") emanations.push("Along the line (axial). Cannot: perpendicular force alone");
    if (primitive === "angle") emanations.push("Resolves into two component directions along sides");
    if (primitive === "curve") emanations.push("Tangential + centripetal at every point. Continuously varying");
    if (primitive === "plane") emanations.push("Uniform pressure across surface. Constrains to 2D motion");
  }

  return {
    inputPrimitive: p,
    operation: op,
    duration: dur,
    vector: vec,
    outputDim,
    forceVecDim,
    constructionVectors,
    cogLevel,
    cogLabel: COG_LABELS[cogLevel],
    results,
    functionalities,
    simpleMachines,
    emanations,
    isParallel,
  };
}
