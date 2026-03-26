export type SVGGeometry = {
  type: string;
  elements: string;
  viewBox: string;
};

export function generateResultSVG(
  primitive: string,
  operation: string,
  duration: string,
  _vectorDim: string
): SVGGeometry {
  const cx = 150, cy = 150, r = 100;
  const gold = "hsl(43, 74%, 49%)";
  const goldFaint = "hsla(43, 74%, 49%, 0.3)";
  const teal = "hsl(180, 60%, 35%)";

  if (primitive === "point" && operation === "sweep") {
    return {
      type: "line",
      viewBox: "0 0 300 300",
      elements: `
        <circle cx="50" cy="${cy}" r="4" fill="${gold}" opacity="0.5"/>
        <line x1="50" y1="${cy}" x2="250" y2="${cy}" stroke="${gold}" stroke-width="2">
          <animate attributeName="x2" from="50" to="250" dur="1.5s" fill="freeze"/>
        </line>
        <circle cx="250" cy="${cy}" r="4" fill="${gold}"/>
      `,
    };
  }

  if (primitive === "point" && operation === "rotate") {
    return {
      type: "circle",
      viewBox: "0 0 300 300",
      elements: `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="628" stroke-dashoffset="628">
          <animate attributeName="stroke-dashoffset" from="628" to="0" dur="2s" fill="freeze"/>
        </circle>
        <circle cx="${cx}" cy="${cy}" r="4" fill="${teal}"/>
        <circle cx="${cx}" cy="${cy - r}" r="5" fill="${gold}">
          <animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="2s" fill="freeze"/>
        </circle>
      `,
    };
  }

  if (primitive === "line" && operation === "rotate") {
    return {
      type: "cylinder",
      viewBox: "0 0 300 300",
      elements: `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${goldFaint}" stroke-width="1" stroke-dasharray="4 4"/>
        <line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${gold}" stroke-width="2" opacity="0.3">
          <animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="3s" repeatCount="indefinite"/>
        </line>
        <circle cx="${cx}" cy="${cy}" r="3" fill="${teal}"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${gold}" stroke-width="2"/>
      `,
    };
  }

  if (primitive === "line" && operation === "extrude") {
    return {
      type: "rectangle",
      viewBox: "0 0 300 300",
      elements: `
        <line x1="60" y1="220" x2="240" y2="220" stroke="${goldFaint}" stroke-width="1" stroke-dasharray="4 4"/>
        <rect x="60" y="80" width="180" height="140" fill="none" stroke="${gold}" stroke-width="2" opacity="0">
          <animate attributeName="opacity" from="0" to="1" dur="1.5s" fill="freeze"/>
        </rect>
      `,
    };
  }

  if (primitive === "line" && operation === "sweep") {
    return {
      type: "rectangle",
      viewBox: "0 0 300 300",
      elements: `
        <line x1="60" y1="220" x2="240" y2="220" stroke="${goldFaint}" stroke-width="2"/>
        <rect x="60" y="80" width="180" height="140" fill="none" stroke="${gold}" stroke-width="2">
          <animate attributeName="height" from="0" to="140" dur="1.5s" fill="freeze"/>
          <animate attributeName="y" from="220" to="80" dur="1.5s" fill="freeze"/>
        </rect>
      `,
    };
  }

  if (primitive === "angle" && operation === "close" && duration === "partial") {
    const pts = [0, 1, 2].map((i) => {
      const a = (i * 2 * Math.PI) / 3 - Math.PI / 2;
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    }).join(" ");
    return {
      type: "triangle",
      viewBox: "0 0 300 300",
      elements: `
        <polygon points="${pts}" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="600" stroke-dashoffset="600">
          <animate attributeName="stroke-dashoffset" from="600" to="0" dur="2s" fill="freeze"/>
        </polygon>
      `,
    };
  }

  if (primitive === "angle" && operation === "close") {
    const n = 6;
    const pts = Array.from({ length: n }, (_, i) => {
      const a = (i * 2 * Math.PI) / n - Math.PI / 2;
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    }).join(" ");
    return {
      type: "polygon",
      viewBox: "0 0 300 300",
      elements: `
        <polygon points="${pts}" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="600" stroke-dashoffset="600">
          <animate attributeName="stroke-dashoffset" from="600" to="0" dur="2s" fill="freeze"/>
        </polygon>
      `,
    };
  }

  if (primitive === "angle" && operation === "rotate") {
    return {
      type: "cone",
      viewBox: "0 0 300 300",
      elements: `
        <ellipse cx="${cx}" cy="220" rx="${r}" ry="30" fill="none" stroke="${goldFaint}" stroke-width="1" stroke-dasharray="4 4"/>
        <line x1="${cx - r}" y1="220" x2="${cx}" y2="60" stroke="${gold}" stroke-width="2"/>
        <line x1="${cx + r}" y1="220" x2="${cx}" y2="60" stroke="${gold}" stroke-width="2"/>
        <ellipse cx="${cx}" cy="220" rx="${r}" ry="30" fill="none" stroke="${gold}" stroke-width="2"/>
        <circle cx="${cx}" cy="60" r="4" fill="${teal}"/>
      `,
    };
  }

  if (primitive === "curve" && operation === "close") {
    return {
      type: "circle",
      viewBox: "0 0 300 300",
      elements: `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="628" stroke-dashoffset="628">
          <animate attributeName="stroke-dashoffset" from="628" to="0" dur="2s" fill="freeze"/>
        </circle>
        <circle cx="${cx}" cy="${cy}" r="3" fill="${teal}"/>
      `,
    };
  }

  if (primitive === "curve" && operation === "sweep") {
    const spiralPath = Array.from({ length: 200 }, (_, i) => {
      const t = (i / 200) * 4 * Math.PI;
      const sr = 10 + t * 8;
      const x = cx + sr * Math.cos(t);
      const y = cy + sr * Math.sin(t);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
    return {
      type: "spiral",
      viewBox: "0 0 300 300",
      elements: `
        <path d="${spiralPath}" fill="none" stroke="${gold}" stroke-width="1.5" stroke-dasharray="2000" stroke-dashoffset="2000">
          <animate attributeName="stroke-dashoffset" from="2000" to="0" dur="3s" fill="freeze"/>
        </path>
      `,
    };
  }

  if (primitive === "curve" && operation === "rotate") {
    return {
      type: "sphere",
      viewBox: "0 0 300 300",
      elements: `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${gold}" stroke-width="2"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="30" fill="none" stroke="${goldFaint}" stroke-width="1"/>
        <ellipse cx="${cx}" cy="${cy}" rx="30" ry="${r}" fill="none" stroke="${goldFaint}" stroke-width="1"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${r * 0.7}" ry="${r * 0.7}" fill="none" stroke="${goldFaint}" stroke-width="0.5" transform="rotate(45 ${cx} ${cy})"/>
      `,
    };
  }

  if (primitive === "plane" && operation === "extrude") {
    return {
      type: "prism",
      viewBox: "0 0 300 300",
      elements: `
        <polygon points="80,200 220,200 250,160 110,160" fill="none" stroke="${goldFaint}" stroke-width="1" stroke-dasharray="4 4"/>
        <polygon points="80,200 220,200 220,100 80,100" fill="none" stroke="${gold}" stroke-width="2"/>
        <polygon points="220,200 250,160 250,60 220,100" fill="none" stroke="${gold}" stroke-width="1.5" opacity="0.7"/>
        <polygon points="80,100 110,60 250,60 220,100" fill="none" stroke="${gold}" stroke-width="1.5" opacity="0.7"/>
      `,
    };
  }

  if (primitive === "plane" && operation === "fold") {
    return {
      type: "polyhedron",
      viewBox: "0 0 300 300",
      elements: `
        <polygon points="80,220 220,220 180,120" fill="none" stroke="${gold}" stroke-width="2"/>
        <polygon points="220,220 260,160 180,120" fill="none" stroke="${gold}" stroke-width="1.5" opacity="0.7"/>
        <polygon points="80,220 40,160 180,120" fill="none" stroke="${gold}" stroke-width="1.5" opacity="0.7"/>
        <line x1="180" y1="120" x2="180" y2="60" stroke="${teal}" stroke-width="1" stroke-dasharray="4 4"/>
      `,
    };
  }

  if (primitive === "plane" && operation === "tile") {
    const lines: string[] = [];
    for (let i = 0; i <= 6; i++) {
      const x = 30 + i * 40;
      const y = 30 + i * 40;
      lines.push(`<line x1="${x}" y1="30" x2="${x}" y2="270" stroke="${gold}" stroke-width="0.8" opacity="0.6"/>`);
      lines.push(`<line x1="30" y1="${y}" x2="270" y2="${y}" stroke="${gold}" stroke-width="0.8" opacity="0.6"/>`);
    }
    return {
      type: "grid",
      viewBox: "0 0 300 300",
      elements: lines.join("\n"),
    };
  }

  if (primitive === "triangle" && operation === "extrude") {
    return {
      type: "prism",
      viewBox: "0 0 300 300",
      elements: `
        <polygon points="150,60 60,220 240,220" fill="none" stroke="${gold}" stroke-width="2"/>
        <polygon points="180,40 270,200 90,200" fill="none" stroke="${gold}" stroke-width="1.5" opacity="0.5"/>
        <line x1="150" y1="60" x2="180" y2="40" stroke="${gold}" stroke-width="1.5" opacity="0.5"/>
        <line x1="60" y1="220" x2="90" y2="200" stroke="${gold}" stroke-width="1.5" opacity="0.5"/>
        <line x1="240" y1="220" x2="270" y2="200" stroke="${gold}" stroke-width="1.5" opacity="0.5"/>
      `,
    };
  }

  if (primitive === "triangle" && operation === "rotate") {
    return {
      type: "cone",
      viewBox: "0 0 300 300",
      elements: `
        <ellipse cx="${cx}" cy="220" rx="${r}" ry="30" fill="none" stroke="${gold}" stroke-width="2"/>
        <line x1="${cx - r}" y1="220" x2="${cx}" y2="60" stroke="${gold}" stroke-width="2"/>
        <line x1="${cx + r}" y1="220" x2="${cx}" y2="60" stroke="${gold}" stroke-width="2"/>
        <circle cx="${cx}" cy="60" r="4" fill="${teal}"/>
        <polygon points="${cx - 30},220 ${cx + 30},220 ${cx},120" fill="none" stroke="${goldFaint}" stroke-width="1" stroke-dasharray="4 4"/>
      `,
    };
  }

  if (primitive === "triangle" && operation === "tile") {
    const tris: string[] = [];
    const s = 50;
    const h = s * Math.sqrt(3) / 2;
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 6; col++) {
        const xOff = col * s + (row % 2 === 0 ? 0 : s / 2) + 25;
        const yOff = row * h + 50;
        tris.push(`<polygon points="${xOff},${yOff} ${xOff + s},${yOff} ${xOff + s / 2},${yOff + h}" fill="none" stroke="${gold}" stroke-width="0.8" opacity="0.7"/>`);
        tris.push(`<polygon points="${xOff + s / 2},${yOff - h} ${xOff},${yOff} ${xOff + s},${yOff}" fill="none" stroke="${goldFaint}" stroke-width="0.5" opacity="0.4"/>`);
      }
    }
    return {
      type: "triangular-grid",
      viewBox: "0 0 380 300",
      elements: tris.join("\n"),
    };
  }

  if (primitive === "triangle" && operation === "fold") {
    return {
      type: "tetrahedron",
      viewBox: "0 0 300 300",
      elements: `
        <polygon points="150,50 60,230 240,230" fill="none" stroke="${gold}" stroke-width="2"/>
        <line x1="150" y1="50" x2="150" y2="140" stroke="${gold}" stroke-width="2"/>
        <line x1="60" y1="230" x2="150" y2="140" stroke="${gold}" stroke-width="1.5" opacity="0.6"/>
        <line x1="240" y1="230" x2="150" y2="140" stroke="${gold}" stroke-width="1.5" opacity="0.6"/>
        <circle cx="150" cy="140" r="3" fill="${teal}"/>
      `,
    };
  }

  if (primitive === "square" && operation === "extrude") {
    return {
      type: "cube",
      viewBox: "0 0 300 300",
      elements: `
        <rect x="70" y="100" width="140" height="140" fill="none" stroke="${gold}" stroke-width="2"/>
        <polygon points="70,100 110,60 250,60 210,100" fill="none" stroke="${gold}" stroke-width="1.5" opacity="0.7"/>
        <polygon points="210,100 250,60 250,200 210,240" fill="none" stroke="${gold}" stroke-width="1.5" opacity="0.7"/>
      `,
    };
  }

  if (primitive === "square" && operation === "overlay") {
    const sq1 = Array.from({ length: 4 }, (_, i) => {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    }).join(" ");
    const sq2 = Array.from({ length: 4 }, (_, i) => {
      const a = (i * Math.PI) / 2;
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    }).join(" ");
    return {
      type: "8-pointed-star",
      viewBox: "0 0 300 300",
      elements: `
        <polygon points="${sq1}" fill="none" stroke="${gold}" stroke-width="2"/>
        <polygon points="${sq2}" fill="none" stroke="${teal}" stroke-width="2" opacity="0.8"/>
      `,
    };
  }

  if (primitive === "square" && operation === "tile") {
    const rects: string[] = [];
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        rects.push(`<rect x="${30 + col * 50}" y="${30 + row * 50}" width="48" height="48" fill="none" stroke="${gold}" stroke-width="0.8" opacity="0.6"/>`);
      }
    }
    return {
      type: "square-grid",
      viewBox: "0 0 300 300",
      elements: rects.join("\n"),
    };
  }

  if (primitive === "square" && operation === "fold") {
    return {
      type: "cube",
      viewBox: "0 0 300 300",
      elements: `
        <rect x="70" y="100" width="140" height="140" fill="none" stroke="${gold}" stroke-width="2"/>
        <polygon points="70,100 110,60 250,60 210,100" fill="none" stroke="${gold}" stroke-width="1.5" opacity="0.7"/>
        <polygon points="210,100 250,60 250,200 210,240" fill="none" stroke="${gold}" stroke-width="1.5" opacity="0.7"/>
      `,
    };
  }

  const primPts: Record<string, string> = {
    point: `<circle cx="${cx}" cy="${cy}" r="6" fill="${gold}"/>`,
    line: `<line x1="70" y1="${cy}" x2="230" y2="${cy}" stroke="${gold}" stroke-width="2"/>`,
    angle: `<polyline points="70,220 150,80 230,220" fill="none" stroke="${gold}" stroke-width="2"/>`,
    curve: `<path d="M70,${cy} Q${cx},${cy - 100} 230,${cy}" fill="none" stroke="${gold}" stroke-width="2"/>`,
    plane: `<rect x="70" y="100" width="160" height="100" fill="none" stroke="${gold}" stroke-width="2"/>`,
    triangle: (() => {
      const pts = [0, 1, 2].map((i) => {
        const a = (i * 2 * Math.PI) / 3 - Math.PI / 2;
        return `${cx + 80 * Math.cos(a)},${cy + 80 * Math.sin(a)}`;
      }).join(" ");
      return `<polygon points="${pts}" fill="none" stroke="${gold}" stroke-width="2"/>`;
    })(),
    square: `<rect x="90" y="90" width="120" height="120" fill="none" stroke="${gold}" stroke-width="2"/>`,
  };

  return {
    type: "generic",
    viewBox: "0 0 300 300",
    elements: primPts[primitive] || `<circle cx="${cx}" cy="${cy}" r="6" fill="${gold}"/>`,
  };
}
