export type UniversalShape = 'point' | 'line' | 'triangle' | 'circle' | 'square' | 'spiral' | 'arch';

export interface CivilizationNode {
  id: string;
  name: string;
  era: string;
  permutation: string;
  mathExposed: string;
  mathLatex: string;
  scientificTruth: string;
  inventionEnabled: string;
  accentColor: string;
  accentHsl: string;
  deityBadge?: {
    symbol: string;
    deity: string;
    role: string;
    culturalUse: string;
  };
}

export interface DimensionalExpansion {
  operation: string;
  from: string;
  to: string;
  description: string;
}

export interface TransformationEntry {
  name: string;
  description: string;
  mathLatex: string;
}

export interface ShapeThroughline {
  id: UniversalShape;
  name: string;
  symbol: string;
  naturalOrigin: string;
  humanAction: string;
  ubiquityExamples: string[];
  civilizations: CivilizationNode[];
  dimensionalExpansions: DimensionalExpansion[];
  transformations: TransformationEntry[];
}

const CIVS = {
  nature: { name: 'Nature / Prehistory', era: '∞ BCE', accentColor: 'green', accentHsl: 'hsl(140, 50%, 40%)' },
  mesopotamia: { name: 'Mesopotamia', era: '~3500 BCE', accentColor: 'red', accentHsl: 'hsl(15, 60%, 45%)' },
  egypt: { name: 'Egypt', era: '~2600 BCE', accentColor: 'orange', accentHsl: 'hsl(35, 70%, 50%)' },
  greece: { name: 'Greece', era: '~500 BCE', accentColor: 'amber', accentHsl: 'hsl(43, 74%, 49%)' },
  islamic: { name: 'Islamic World', era: '~800 CE', accentColor: 'emerald', accentHsl: 'hsl(160, 60%, 40%)' },
  gothic: { name: 'Gothic', era: '~1100 CE', accentColor: 'blue', accentHsl: 'hsl(215, 60%, 50%)' },
  modern: { name: 'Modern / Biomimicry', era: '~1900 CE', accentColor: 'violet', accentHsl: 'hsl(270, 50%, 55%)' },
};

export const SHAPE_THROUGHLINES: ShapeThroughline[] = [
  {
    id: 'triangle',
    name: 'Triangle',
    symbol: '△',
    naturalOrigin: 'Mountain peaks, tree silhouettes, crystal structures, bilateral folds',
    humanAction: 'Three sticks leaned together; ropes knotted at 3-4-5 intervals',
    ubiquityExamples: ['Mountain silhouettes', 'Roof trusses', 'Road signs', 'Bridge frameworks', 'Pyramids', 'Tangram puzzles'],
    civilizations: [
      { id: 'nature', ...CIVS.nature, permutation: 'Mountain peaks and crystal faces form naturally rigid triangular shapes', mathExposed: 'Structural rigidity', mathLatex: '\\text{Only polygon that resists deformation}', scientificTruth: 'Triangular arrangements are inherently stable', inventionEnabled: 'Natural crystal growth, erosion-resistant formations' },
      { id: 'mesopotamia', ...CIVS.mesopotamia, permutation: 'Rotate triangles 6× around a center point to create rosettes', mathExposed: '360° ÷ 6 = 60° angles; base-60 system', mathLatex: '\\theta = \\frac{360°}{6} = 60°', scientificTruth: 'Rotational symmetry and angular division', inventionEnabled: 'Cylinder seals, base-60 timekeeping, circular astronomy', deityBadge: { symbol: '⛰', deity: 'Ziggurat / Sacred Mountain', role: 'E-kur ("Mountain House") — stepped triangle connecting earth to heaven', culturalUse: '6 triangles rotated 60° around a center produce the rosette — the same 360°/6 = 60° that gave Sumer its base-60 system for time and angle' } },
      { id: 'egypt', ...CIVS.egypt, permutation: 'Stack triangles vertically to create pyramids; knot ropes at 3-4-5', mathExposed: 'Pythagorean triples, area calculation, similar triangles', mathLatex: 'a^2 + b^2 = c^2 \\quad (3^2+4^2=5^2)', scientificTruth: 'Right angles, proportional scaling, structural stability', inventionEnabled: 'Monumental architecture, rope geometry surveying' },
      { id: 'greece', ...CIVS.greece, permutation: 'Prove that ALL triangle angles sum to 180°', mathExposed: 'Angle sum theorem, similarity, congruence, irrational numbers', mathLatex: '\\alpha + \\beta + \\gamma = 180°', scientificTruth: 'Logical proof, abstract reasoning, mathematical certainty', inventionEnabled: 'Euclidean geometry, architectural proportion' },
      { id: 'islamic', ...CIVS.islamic, permutation: 'Tessellate triangles through rotation + reflection into infinite patterns', mathExposed: 'Symmetry groups, wallpaper patterns, algebraic relationships', mathLatex: '\\sum_{\\text{vertex}} \\theta_i = 360°', scientificTruth: 'Transformation geometry, group theory foundations', inventionEnabled: 'Girih tiles, muqarnas vaults, algebraic notation' },
      { id: 'gothic', ...CIVS.gothic, permutation: 'Point arches to redirect thrust; intersect arches into ribbed vaults', mathExposed: 'Force vectors, structural geometry, geometric optimization', mathLatex: 'F_{\\text{thrust}} = \\frac{W}{2\\tan\\theta}', scientificTruth: 'Load distribution, compression/tension, engineering mechanics', inventionEnabled: 'Flying buttresses, soaring cathedrals, rose windows' },
      { id: 'modern', ...CIVS.modern, permutation: 'Array triangles in spherical pattern to create geodesic domes', mathExposed: 'Spherical geometry, fractal dimensions, optimization', mathLatex: 'V - E + F = 2 \\quad \\text{(Euler)}', scientificTruth: 'Structural efficiency, geodesic mathematics', inventionEnabled: 'Geodesic structures, biomimetic architecture' },
    ],
    dimensionalExpansions: [
      { operation: 'Rotate', from: 'Triangle (2D)', to: 'Cone (3D)', description: 'Rotating a triangle around one edge creates a cone' },
      { operation: 'Extrude', from: 'Triangle (2D)', to: 'Prism (3D)', description: 'Pushing a triangle perpendicular creates a triangular prism' },
      { operation: 'Array spherically', from: 'Triangles (2D)', to: 'Geodesic sphere (3D)', description: 'Arranging triangles on a sphere creates the strongest enclosure' },
      { operation: 'Fold', from: '4 Triangles (2D)', to: 'Tetrahedron (3D)', description: 'Folding 4 triangles creates the simplest Platonic solid' },
    ],
    transformations: [
      { name: 'Rotate', description: 'Creates rosettes, mandalas, rose windows', mathLatex: 'R(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}' },
      { name: 'Translate', description: 'Creates friezes, borders, zigzag patterns', mathLatex: 'T(d) = P + \\vec{d}' },
      { name: 'Reflect', description: 'Creates bilateral symmetry, mirror patterns', mathLatex: 'M_x(x,y) = (x, -y)' },
      { name: 'Scale', description: 'Creates similar figures, nested triangles, fractals (Sierpinski)', mathLatex: 'S(k) = k \\cdot P' },
      { name: 'Combine', description: 'Rotate + translate creates frieze patterns; rotate + scale creates fractal trees', mathLatex: 'T \\circ R(\\theta) \\circ S(k)' },
    ],
  },
  {
    id: 'circle',
    name: 'Circle',
    symbol: '○',
    naturalOrigin: 'Ripples in water, full moon, cross-section of tree trunks, pupils',
    humanAction: 'Stake in ground + rope pulled taut and rotated',
    ubiquityExamples: ['Wheels', 'Clock faces', 'Coins', 'Manhole covers', 'Planetary orbits', 'Tree rings'],
    civilizations: [
      { id: 'nature', ...CIVS.nature, permutation: 'Ripples radiate outward equally in all directions from a disturbance', mathExposed: 'Equal distance from center — the definition of a circle', mathLatex: 'x^2 + y^2 = r^2', scientificTruth: 'Isotropic radiation from a point source', inventionEnabled: 'Natural containment, cell membranes' },
      { id: 'mesopotamia', ...CIVS.mesopotamia, permutation: 'Divide the circle into 360° using base-60 arithmetic', mathExposed: '360 = 6 × 60; each degree subdivided sexagesimally', mathLatex: '360° = 6 \\times 60°', scientificTruth: 'Angular measurement, celestial tracking', inventionEnabled: 'Astronomical observation, zodiac system, potter\'s wheel', deityBadge: { symbol: '☀', deity: 'Shamash', role: 'God of the sun and equal justice — his solar disc divides the sky', culturalUse: 'The 360° circle tracks Shamash\'s daily path; equal radii from center = equal justice under law; the potter\'s wheel — a rotating circle — is the first machine' } },
      { id: 'egypt', ...CIVS.egypt, permutation: 'Use circular rope loops to survey land and define right angles', mathExposed: 'Circumference ≈ 3.16 × diameter (papyrus approximation)', mathLatex: 'A = \\left(\\frac{8d}{9}\\right)^2 \\approx \\pi r^2', scientificTruth: 'Area approximation by squared fraction', inventionEnabled: 'Land surveying after Nile floods, grain storage calculation' },
      { id: 'greece', ...CIVS.greece, permutation: 'Prove π is a ratio relating circumference to diameter; inscribe/circumscribe polygons', mathExposed: 'π as a constant; Archimedes\' bounds 3 10/71 < π < 3 1/7', mathLatex: 'C = 2\\pi r, \\quad A = \\pi r^2', scientificTruth: 'Irrational constants, method of exhaustion', inventionEnabled: 'Precise engineering, optics, conic sections' },
      { id: 'islamic', ...CIVS.islamic, permutation: 'Overlap circles systematically to generate tessellation scaffolds', mathExposed: 'Flower of Life, vesica piscis, construction grids', mathLatex: '\\text{Vesica: } w = r, \\; h = r\\sqrt{3}', scientificTruth: 'Circle packing, intersection geometry', inventionEnabled: 'Arabesque design systems, dome construction' },
      { id: 'gothic', ...CIVS.gothic, permutation: 'Intersect circular arcs to create pointed arches and rose windows', mathExposed: 'Arc intersection geometry, cusp formation', mathLatex: 'R_{\\text{arch}} = \\frac{s}{2\\sin(\\theta/2)}', scientificTruth: 'Force redirection through curved geometry', inventionEnabled: 'Rose windows, tracery, ribbed vaults' },
      { id: 'modern', ...CIVS.modern, permutation: 'Model orbital mechanics, circular economy, feedback loops', mathExposed: 'Fourier analysis decomposes any signal into circular components', mathLatex: 'f(x) = \\sum_{n=0}^{\\infty} a_n \\cos(nx) + b_n \\sin(nx)', scientificTruth: 'Harmonic analysis, wave-particle duality', inventionEnabled: 'Signal processing, MRI, wireless communications' },
    ],
    dimensionalExpansions: [
      { operation: 'Extrude', from: 'Circle (2D)', to: 'Cylinder (3D)', description: 'Pushing a circle along an axis creates a cylinder' },
      { operation: 'Rotate', from: 'Circle (2D)', to: 'Sphere (3D)', description: 'Rotating a circle around its diameter creates a sphere' },
      { operation: 'Revolve offset', from: 'Circle (2D)', to: 'Torus (3D)', description: 'Rotating a circle around an external axis creates a torus' },
    ],
    transformations: [
      { name: 'Rotate', description: 'Creates mandalas, clock faces, compass roses', mathLatex: 'e^{i\\theta} = \\cos\\theta + i\\sin\\theta' },
      { name: 'Translate', description: 'Creates bead chains, dotted lines, orbits', mathLatex: 'C(t) = C_0 + t\\vec{v}' },
      { name: 'Reflect', description: 'Creates vesica piscis, yin-yang, overlapping regions', mathLatex: '\\text{Intersection area} = 2r^2 \\cos^{-1}\\left(\\frac{d}{2r}\\right) - \\frac{d}{2}\\sqrt{4r^2-d^2}' },
      { name: 'Scale', description: 'Creates concentric circles, target patterns, tree rings', mathLatex: 'r_n = r_0 \\cdot k^n' },
      { name: 'Combine', description: 'Translate + scale creates Apollonian gaskets; rotate + reflect creates rose windows', mathLatex: 'R(\\theta) \\circ M \\circ S(k)' },
    ],
  },
  {
    id: 'square',
    name: 'Square',
    symbol: '□',
    naturalOrigin: 'Salt crystals, basalt columns (cross-section), pyrite cubes',
    humanAction: 'Right angles from rope + stakes; plumb lines creating perpendiculars',
    ubiquityExamples: ['City grids', 'Windows', 'Tiles', 'Pixel displays', 'Chess boards', 'Shipping containers'],
    civilizations: [
      { id: 'nature', ...CIVS.nature, permutation: 'Cubic crystal systems form naturally perfect right angles', mathExposed: 'Orthogonal axes, 90° angles', mathLatex: '\\theta = 90°, \\; \\text{4-fold symmetry}', scientificTruth: 'Crystallographic symmetry', inventionEnabled: 'Natural mineral cleavage planes' },
      { id: 'mesopotamia', ...CIVS.mesopotamia, permutation: 'Use square grids for city planning and field measurement', mathExposed: 'Area = side², systematic land division', mathLatex: 'A = s^2', scientificTruth: 'Orthogonal coordinate systems', inventionEnabled: 'Ur city planning, agricultural land division', deityBadge: { symbol: '🔷', deity: 'Marduk', role: 'Supreme god of Babylon; creator of cosmic order from primordial chaos', culturalUse: 'Babylon\'s streets form an orthogonal square grid — the physical embodiment of Marduk\'s ordered cosmos; field area = s² gave scribes a formula for taxing and distributing agricultural land' } },
      { id: 'egypt', ...CIVS.egypt, permutation: 'Square bases for pyramids; unit grid system for canonical proportions', mathExposed: 'Right angles via 3-4-5 method; proportional grids', mathLatex: '\\text{Grid: } 18 \\text{ units = human figure}', scientificTruth: 'Standardized measurement, canonical proportion', inventionEnabled: 'Pyramid bases, tomb painting grids' },
      { id: 'greece', ...CIVS.greece, permutation: 'Squaring the circle problem; Pythagorean area proofs', mathExposed: 'Relationship between diagonal and side (√2 is irrational)', mathLatex: 'd = s\\sqrt{2}', scientificTruth: 'Incommensurability, irrational numbers', inventionEnabled: 'Formal proof methods, geometric algebra' },
      { id: 'islamic', ...CIVS.islamic, permutation: 'Overlay two squares at 45° to create 8-pointed stars; squinch transitions', mathExposed: 'Octagonal geometry, square-to-circle transitions', mathLatex: '\\text{Star}_{8} = \\Box \\oplus R_{45°}(\\Box)', scientificTruth: 'Rotation superposition, geometric transformation', inventionEnabled: '8-pointed star motifs, dome-on-cube architecture' },
      { id: 'gothic', ...CIVS.gothic, permutation: 'Ad quadratum design — rotate squares to generate proportional systems', mathExposed: 'Successive √2 proportions from nested rotated squares', mathLatex: 's_{n+1} = s_n \\cdot \\sqrt{2}', scientificTruth: 'Geometric proportion sequences', inventionEnabled: 'Cathedral floor plans, pinnacle proportions' },
      { id: 'modern', ...CIVS.modern, permutation: 'Pixel grids, QR codes, voxels — digital square tessellation', mathExposed: 'Discrete sampling, Nyquist theorem, resolution', mathLatex: '\\text{Resolution} = w \\times h \\text{ px}', scientificTruth: 'Digital representation of continuous information', inventionEnabled: 'Computer displays, digital imaging, 3D printing' },
    ],
    dimensionalExpansions: [
      { operation: 'Extrude', from: 'Square (2D)', to: 'Cube (3D)', description: 'Pushing a square perpendicular creates a cube' },
      { operation: 'Fold', from: '6 Squares (2D)', to: 'Cube (3D)', description: 'Folding 6 connected squares creates the most familiar 3D form' },
      { operation: 'Rotate', from: 'Square (2D)', to: 'Cylinder (3D)', description: 'Rotating a square around one edge creates a cylinder' },
    ],
    transformations: [
      { name: 'Rotate', description: 'Creates pinwheel patterns, overlapping star motifs', mathLatex: 'R_{45°}(\\Box) \\to \\text{8-pointed star}' },
      { name: 'Translate', description: 'Creates grids, graph paper, city blocks', mathLatex: 'T_{(s,0)} \\circ T_{(0,s)} \\to \\text{grid}' },
      { name: 'Reflect', description: 'Creates checkerboard patterns, alternating fills', mathLatex: 'M \\circ T \\to \\text{glide reflection}' },
      { name: 'Scale', description: 'Creates nested squares, Mondrian compositions', mathLatex: 's_n = s_0 / 2^n' },
      { name: 'Combine', description: 'Rotate + reflect creates Islamic 8-star tessellations; translate + rotate creates pinwheel tiling', mathLatex: 'R_{45°} \\circ M \\circ T \\to p4m' },
    ],
  },
  {
    id: 'spiral',
    name: 'Spiral',
    symbol: '🌀',
    naturalOrigin: 'Nautilus shells, galaxy arms, hurricanes, DNA helix, sunflower seeds',
    humanAction: 'Winding rope around a post; coiling clay for pottery',
    ubiquityExamples: ['Snail shells', 'Galaxy arms', 'Fern fiddleheads', 'Staircases', 'Springs', 'DNA double helix'],
    civilizations: [
      { id: 'nature', ...CIVS.nature, permutation: 'Growth that simultaneously expands and rotates — logarithmic spiral', mathExposed: 'Self-similar growth: shape preserved at every scale', mathLatex: 'r = ae^{b\\theta}', scientificTruth: 'Growth by constant angular proportion', inventionEnabled: 'Shell formation, phyllotaxis in plants' },
      { id: 'mesopotamia', ...CIVS.mesopotamia, permutation: 'Spiral motifs on cylinder seals; coiled serpent symbols', mathExposed: 'Periodic revolution, cyclical time', mathLatex: 'r(\\theta) = r_0 + k\\theta', scientificTruth: 'Linear vs. logarithmic growth distinction', inventionEnabled: 'Cylinder seals (rolling spiral), coiled pottery', deityBadge: { symbol: '🐉', deity: 'Tiamat', role: 'Primordial dragon of salt waters; her coiled body embodies the first spiral', culturalUse: 'Cylinder seals roll Tiamat\'s coiled-serpent form across clay tablets; the spiral = cyclical, undying primordial time before Marduk imposed the linear cosmos' } },
      { id: 'egypt', ...CIVS.egypt, permutation: 'Spiral ramps around pyramid cores; Fibonacci patterns in lotus', mathExposed: 'Gradual elevation gain through helical path', mathLatex: 'h = \\frac{\\theta}{2\\pi} \\cdot \\text{pitch}', scientificTruth: 'Mechanical advantage of spiral incline', inventionEnabled: 'Pyramid construction ramps, scroll design' },
      { id: 'greece', ...CIVS.greece, permutation: 'Archimedes\' spiral — constant radial velocity + rotation', mathExposed: 'Archimedean spiral: equal spacing between turns', mathLatex: 'r = a + b\\theta', scientificTruth: 'Constant addition vs. constant multiplication', inventionEnabled: 'Archimedes\' screw (water lifting), volute capitals' },
      { id: 'islamic', ...CIVS.islamic, permutation: 'Arabesque tendrils — spiral vegetal motifs symbolizing infinite growth', mathExposed: 'Continuous curves filling space without self-intersection', mathLatex: '\\text{Space-filling curve}', scientificTruth: 'Infinite line in finite area', inventionEnabled: 'Arabesque ornamentation, calligraphic flourishes' },
      { id: 'gothic', ...CIVS.gothic, permutation: 'Spiral staircases in towers; volutes in column capitals', mathExposed: 'Helical geometry: spiral + linear translation', mathLatex: '\\vec{r}(t) = (r\\cos t, r\\sin t, ct)', scientificTruth: '3D spiral as combination of circular + linear motion', inventionEnabled: 'Stone spiral staircases, helical tower access' },
      { id: 'modern', ...CIVS.modern, permutation: 'Fibonacci spiral in design; spiral antennas; DNA double helix', mathExposed: 'Golden ratio spiral, fractal dimensions', mathLatex: '\\phi = \\frac{1+\\sqrt{5}}{2} \\approx 1.618', scientificTruth: 'Optimal packing, information encoding', inventionEnabled: 'Spiral antennas, MRI coils, DNA sequencing' },
    ],
    dimensionalExpansions: [
      { operation: 'Translate along axis', from: 'Spiral (2D)', to: 'Helix (3D)', description: 'Adding linear motion to a spiral creates a helix (spring, DNA)' },
      { operation: 'Revolve', from: 'Spiral (2D)', to: 'Spiral shell (3D)', description: 'Revolving a growing spiral creates a conical helix like a nautilus' },
      { operation: 'Stack', from: 'Spirals (2D)', to: 'Vortex (3D)', description: 'Layering spirals creates tornado-like vortex structures' },
    ],
    transformations: [
      { name: 'Rotate', description: 'Creates double/triple spirals, triskele, galaxy arms', mathLatex: 'r_k = ae^{b(\\theta + 2\\pi k/n)}' },
      { name: 'Translate', description: 'Creates wave patterns, meanders, serpentine forms', mathLatex: 'y = A\\sin(\\omega x + \\phi)' },
      { name: 'Reflect', description: 'Creates S-curves, yin-yang, double helix', mathLatex: 'r_1 = ae^{b\\theta}, \\; r_2 = ae^{-b\\theta}' },
      { name: 'Scale', description: 'Creates fractal spirals, self-similar growth patterns', mathLatex: 'r_n = \\phi^n' },
      { name: 'Combine', description: 'Rotate + translate creates helices; reflect + scale creates double spirals (DNA)', mathLatex: '\\vec{r}(t) = (r\\cos t, r\\sin t, ct)' },
    ],
  },
  {
    id: 'line',
    name: 'Line',
    symbol: '─',
    naturalOrigin: 'Horizon, tree trunks, stalactites, light rays, spider silk strands',
    humanAction: 'Pulling a rope taut between two stakes',
    ubiquityExamples: ['Roads', 'Fence posts', 'Laser beams', 'Plumb lines', 'Power lines', 'Meridians'],
    civilizations: [
      { id: 'nature', ...CIVS.nature, permutation: 'Light travels in straight lines; plant stems grow toward sunlight', mathExposed: 'Shortest distance between two points', mathLatex: 'd = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}', scientificTruth: 'Geodesic in flat space', inventionEnabled: 'Natural structural columns (tree trunks)' },
      { id: 'mesopotamia', ...CIVS.mesopotamia, permutation: 'Straight canal systems; cuneiform wedge marks as line combinations', mathExposed: 'Direction, distance, parallel alignment', mathLatex: 'y = mx + b', scientificTruth: 'Linear measurement and proportion', inventionEnabled: 'Irrigation canals, cuneiform writing system', deityBadge: { symbol: '🌬', deity: 'Enlil', role: 'God of wind, storms, and the horizon — the line dividing heaven from earth', culturalUse: 'Straight irrigation canals carry Enlil\'s life-giving waters across the flood plain; cuneiform wedge-lines pressed in clay record his divine decrees and measurements' } },
      { id: 'egypt', ...CIVS.egypt, permutation: 'Stretched ropes for surveying; plumb lines for vertical alignment', mathExposed: 'Perpendicular lines, horizontal vs. vertical', mathLatex: 'm_1 \\cdot m_2 = -1 \\implies \\perp', scientificTruth: 'Orthogonality, gravitational alignment', inventionEnabled: 'Pyramid edge alignment, agricultural surveying' },
      { id: 'greece', ...CIVS.greece, permutation: 'Euclid: "A line is breadthless length" — abstraction from physical', mathExposed: 'Parallel postulate, infinite extension, axiom systems', mathLatex: '\\text{Given: line } \\ell \\text{ and point } P \\notin \\ell', scientificTruth: 'Axiomatic reasoning, non-Euclidean possibilities', inventionEnabled: 'Formal geometry, perspective drawing foundations' },
      { id: 'islamic', ...CIVS.islamic, permutation: 'Interlacing lines create strapwork — lines weaving over/under', mathExposed: 'Knot theory precursors, planar graph crossings', mathLatex: '\\text{Crossing number}', scientificTruth: 'Topological entanglement', inventionEnabled: 'Geometric strapwork, interlaced lattices' },
      { id: 'gothic', ...CIVS.gothic, permutation: 'Structural ribs as lines of force through vaulting', mathExposed: 'Force vectors, thrust lines, structural analysis', mathLatex: '\\vec{F} = F_x\\hat{i} + F_y\\hat{j}', scientificTruth: 'Vectorial decomposition of forces', inventionEnabled: 'Ribbed vaults, flying buttresses' },
      { id: 'modern', ...CIVS.modern, permutation: 'Laser beams, fiber optics, vector graphics — precision lines', mathExposed: 'Parametric curves, Bezier lines, ray tracing', mathLatex: '\\vec{r}(t) = \\vec{a} + t\\vec{b}', scientificTruth: 'Linear algebra, ray optics', inventionEnabled: 'Laser technology, fiber optics, GPS triangulation' },
    ],
    dimensionalExpansions: [
      { operation: 'Sweep perpendicular', from: 'Line (1D)', to: 'Plane (2D)', description: 'Sweeping a line perpendicular to itself creates a plane' },
      { operation: 'Rotate', from: 'Line (1D)', to: 'Circle/Cylinder (2D/3D)', description: 'Rotating a line around one end creates a circle or cylinder' },
      { operation: 'Extrude', from: 'Line (1D)', to: 'Rectangle (2D)', description: 'Pushing a line perpendicular creates a rectangle' },
    ],
    transformations: [
      { name: 'Rotate', description: 'Creates radial spoke patterns, asterisks, compass roses', mathLatex: '\\theta_k = \\frac{2\\pi k}{n}' },
      { name: 'Translate', description: 'Creates hatching, parallel lines, ruled surfaces', mathLatex: 'y_k = y_0 + kd' },
      { name: 'Reflect', description: 'Creates crosses, X shapes, bilateral axes', mathLatex: 'L \\cup M_y(L) = \\text{cross}' },
      { name: 'Scale', description: 'Creates perspective convergence, vanishing points', mathLatex: 'l_n = l_0 \\cdot r^n \\to 0' },
      { name: 'Combine', description: 'Rotate + translate creates helical paths; reflect + translate creates herringbone patterns', mathLatex: 'T_{\\vec{d}} \\circ R(\\theta) \\to \\text{helix}' },
    ],
  },
  {
    id: 'point',
    name: 'Point',
    symbol: '•',
    naturalOrigin: 'Stars in the sky, seeds, pollen grains, atomic nuclei',
    humanAction: 'Pressing a stick into clay; dropping a stone in water',
    ubiquityExamples: ['Stars', 'Map markers', 'Decimal points', 'Bullet holes', 'Pixels', 'Atoms'],
    civilizations: [
      { id: 'nature', ...CIVS.nature, permutation: 'Stars appear as points of light; seeds contain all future growth', mathExposed: 'Position without dimension', mathLatex: 'P = (x, y)', scientificTruth: 'Location as fundamental concept', inventionEnabled: 'Celestial navigation by star positions' },
      { id: 'mesopotamia', ...CIVS.mesopotamia, permutation: 'Wedge tip pressed into clay creates cuneiform marks from points', mathExposed: 'Discrete symbols for counting', mathLatex: 'n = \\sum_{i} d_i \\cdot 60^i', scientificTruth: 'Positional notation from point marks', inventionEnabled: 'Cuneiform number system, clay tablet records', deityBadge: { symbol: '⭐', deity: 'Anu', role: 'Father of the gods; god of the heavens — every star is a divine point of light', culturalUse: 'The wedge tip pressed into clay is the ur-point from which cuneiform writing emerges; the stars above — Anu\'s realm — tracked as discrete fixed points to regulate the agricultural calendar' } },
      { id: 'egypt', ...CIVS.egypt, permutation: 'Center point for circle drawing; alignment points for pyramids', mathExposed: 'Center of rotation, reference datum', mathLatex: '\\text{Center} = (0,0)', scientificTruth: 'Coordinate reference systems', inventionEnabled: 'Pyramid apex alignment with Polaris' },
      { id: 'greece', ...CIVS.greece, permutation: 'Euclid: "A point is that which has no part" — pure abstraction', mathExposed: 'Dimensionless entity, foundational axiom', mathLatex: '\\dim(\\text{point}) = 0', scientificTruth: 'Axiomatic foundation of geometry', inventionEnabled: 'Formal mathematics, coordinate systems' },
      { id: 'islamic', ...CIVS.islamic, permutation: 'Construction points as scaffold for complex geometric patterns', mathExposed: 'Compass-and-straightedge construction from center points', mathLatex: '\\text{Construct: } \\cap(C_1, C_2)', scientificTruth: 'Constructibility, intersection theory', inventionEnabled: 'Precise geometric pattern construction' },
      { id: 'gothic', ...CIVS.gothic, permutation: 'Pivot points for compass-drawn tracery; structural keystone points', mathExposed: 'Centers of curvature for compound arcs', mathLatex: 'R = \\frac{1}{\\kappa}', scientificTruth: 'Curvature defined by center point', inventionEnabled: 'Tracery design, keystone engineering' },
      { id: 'modern', ...CIVS.modern, permutation: 'Data points, pixels, nodes in networks — discrete representation', mathExposed: 'Point clouds, coordinate geometry, graph theory', mathLatex: 'G = (V, E), \\; |V| = n', scientificTruth: 'Discrete mathematics, digital representation', inventionEnabled: 'GPS, LiDAR scanning, neural networks' },
    ],
    dimensionalExpansions: [
      { operation: 'Sweep', from: 'Point (0D)', to: 'Line (1D)', description: 'Moving a point traces a line' },
      { operation: 'Rotate', from: 'Point (0D)', to: 'Circle (1D/2D)', description: 'Rotating a point around another creates a circle' },
      { operation: 'Radiate', from: 'Point (0D)', to: 'Sphere (3D)', description: 'Equal expansion in all directions creates a sphere' },
    ],
    transformations: [
      { name: 'Rotate', description: 'Creates circular orbits, clock hands, radar sweeps', mathLatex: 'P(t) = (r\\cos\\omega t, r\\sin\\omega t)' },
      { name: 'Translate', description: 'Creates trajectories, particle paths, dotted lines', mathLatex: 'P(t) = P_0 + \\vec{v}t' },
      { name: 'Reflect', description: 'Creates symmetric pairs, dipoles', mathLatex: 'P\' = 2M - P' },
      { name: 'Scale', description: 'Creates concentric point sets, Cantor dust, fractals', mathLatex: '\\text{Cantor set: remove middle } 1/3' },
      { name: 'Combine', description: 'Rotate + translate creates lattice patterns; all four create wallpaper groups', mathLatex: '\\text{17 wallpaper groups}' },
    ],
  },
  {
    id: 'arch',
    name: 'Arch',
    symbol: '⌒',
    naturalOrigin: 'Rainbows, cave openings, bent branches, eggshell curvature',
    humanAction: 'Bending a flexible branch; stacking stones to span a gap',
    ubiquityExamples: ['Doorways', 'Bridges', 'Rainbows', 'Tunnels', 'Aqueducts', 'McDonald\'s logo'],
    civilizations: [
      { id: 'nature', ...CIVS.nature, permutation: 'Eggshells and caves form natural arches through material stress', mathExposed: 'Catenary curve — shape of hanging chain inverted', mathLatex: 'y = a\\cosh\\left(\\frac{x}{a}\\right)', scientificTruth: 'Optimal compression curve under gravity', inventionEnabled: 'Natural bridges, erosion arches' },
      { id: 'mesopotamia', ...CIVS.mesopotamia, permutation: 'Corbelled arches — stack bricks with progressive overhang', mathExposed: 'Step function approximation of curve', mathLatex: '\\text{Overhang}_n = \\sum_{k=1}^{n} \\frac{1}{2k}', scientificTruth: 'Harmonic series, center of gravity', inventionEnabled: 'Corbelled gates, drainage tunnels', deityBadge: { symbol: '☽', deity: 'Nanna / Sin', role: 'God of the moon; his crescent is the prototype of every arch', culturalUse: 'Corbelled vaults in Ur\'s Royal Tombs mimic the arc of the moon; passing through the arched city gate means entering under Nanna\'s crescent blessing. Each stepped overhang = 1/(2k) harmonic series convergence' } },
      { id: 'egypt', ...CIVS.egypt, permutation: 'Flat lintels and corbelled arches in tombs and temples', mathExposed: 'Beam strength proportional to depth squared', mathLatex: '\\sigma = \\frac{M \\cdot c}{I}', scientificTruth: 'Bending stress distribution', inventionEnabled: 'Temple gateways, tomb vaults' },
      { id: 'greece', ...CIVS.greece, permutation: 'Semicircular Roman arch — pure half-circle with keystone', mathExposed: 'Semicircle: all radii equal, symmetrical thrust', mathLatex: 'R = \\frac{\\text{span}}{2}', scientificTruth: 'Radial compression, thrust line theory', inventionEnabled: 'Aqueducts, triumphal arches, Colosseum' },
      { id: 'islamic', ...CIVS.islamic, permutation: 'Pointed arches and horseshoe arches — asymmetric curves', mathExposed: 'Compound curves from multiple center points', mathLatex: 'R_1 \\neq R_2 \\implies \\text{pointed arch}', scientificTruth: 'Multi-centered curve geometry', inventionEnabled: 'Mosque arches, Alhambra horseshoe arches' },
      { id: 'gothic', ...CIVS.gothic, permutation: 'Pointed arches intersect to form ribbed vaults and flying buttresses', mathExposed: 'Thrust redirection — vertical > horizontal force', mathLatex: '\\tan\\alpha = \\frac{F_v}{F_h}', scientificTruth: 'Vector decomposition of structural forces', inventionEnabled: 'Cathedrals, flying buttresses, fan vaults' },
      { id: 'modern', ...CIVS.modern, permutation: 'Parabolic arches for maximum efficiency; shell structures', mathExposed: 'Parabola: optimal for uniform loads; catenary: for self-weight', mathLatex: 'y = \\frac{x^2}{4f}', scientificTruth: 'Structural optimization through curve selection', inventionEnabled: 'Gateway Arch (catenary), shell roofs, suspension bridges' },
    ],
    dimensionalExpansions: [
      { operation: 'Revolve', from: 'Arch (2D)', to: 'Dome (3D)', description: 'Revolving an arch around its vertical axis creates a dome' },
      { operation: 'Extrude', from: 'Arch (2D)', to: 'Barrel vault (3D)', description: 'Pushing an arch along its length creates a barrel vault' },
      { operation: 'Intersect two', from: 'Arch × Arch (2D)', to: 'Groin vault (3D)', description: 'Two arches crossing at right angles create a groin vault' },
    ],
    transformations: [
      { name: 'Rotate', description: 'Creates domes, rotundas, cupolas', mathLatex: '\\text{Revolve}(\\text{arch}) \\to \\text{dome}' },
      { name: 'Translate', description: 'Creates arcades, aqueducts, repeated arches', mathLatex: 'A_k = A_0 + k \\cdot \\text{span}' },
      { name: 'Reflect', description: 'Creates ogee arches, vesica piscis openings', mathLatex: 'A \\cup M_x(A) = \\text{ogee}' },
      { name: 'Scale', description: 'Creates nested arches, diminishing perspective arcades', mathLatex: 'R_k = R_0 \\cdot \\rho^k' },
      { name: 'Combine', description: 'Translate + reflect creates gothic arcades; rotate creates domed intersections', mathLatex: 'T \\circ M \\circ R \\to \\text{fan vault}' },
    ],
  },
];

export function getShapeThroughline(shapeId: UniversalShape): ShapeThroughline | undefined {
  return SHAPE_THROUGHLINES.find(s => s.id === shapeId);
}
