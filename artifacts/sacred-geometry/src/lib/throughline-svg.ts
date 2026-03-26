import type { UniversalShape } from './throughline-data';

const gold = 'hsl(43, 74%, 49%)';
const goldFaint = 'hsla(43, 74%, 49%, 0.3)';

export function generateCivSvgAnimated(shape: UniversalShape, civId: string, accentHsl: string): string {
  const color = accentHsl || gold;
  const dashAnim = (len: number, dur: number, delay = 0) =>
    `stroke-dasharray="${len}" stroke-dashoffset="${len}"><animate attributeName="stroke-dashoffset" from="${len}" to="0" dur="${dur}s" begin="${delay}s" fill="freeze"/>`;
  const fadeIn = (dur: number, delay = 0) =>
    `opacity="0"><animate attributeName="opacity" from="0" to="1" dur="${dur}s" begin="${delay}s" fill="freeze"/>`;

  const key = `${shape}:${civId}`;

  switch (key) {
    case 'triangle:nature':
      return `<polygon points="50,15 10,85 90,85" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(250, 1.5)}
        </polygon>
        <polygon points="35,50 20,85 50,85" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.5, 1.2)}
        </polygon>
        <polygon points="65,50 50,85 80,85" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.5, 1.4)}
        </polygon>`;

    case 'triangle:mesopotamia': {
      const tris: string[] = [];
      for (let i = 0; i < 6; i++) {
        const a = (i * 60 - 90) * Math.PI / 180;
        const x = 50 + 30 * Math.cos(a);
        const y = 50 + 30 * Math.sin(a);
        const na = a + Math.PI / 3;
        const x2 = 50 + 30 * Math.cos(na);
        const y2 = 50 + 30 * Math.sin(na);
        tris.push(`<polygon points="50,50 ${x.toFixed(1)},${y.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(120, 0.8, i * 0.2)}></polygon>`);
      }
      tris.push(`<circle cx="50" cy="50" r="2" fill="${color}" ${fadeIn(0.3, 1.4)}></circle>`);
      return tris.join('\n');
    }

    case 'triangle:egypt':
      return `<polygon points="50,10 20,88 80,88" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(220, 1.5)}>
        </polygon>
        <line x1="50" y1="10" x2="50" y2="88" stroke="${color}" stroke-width="1" stroke-dasharray="3 3" ${fadeIn(0.5, 1.2)}>
        </line>
        <line x1="20" y1="88" x2="80" y2="88" stroke="${color}" stroke-width="2" ${fadeIn(0.3, 0.8)}>
        </line>
        <rect x="46" y="84" width="8" height="4" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.3, 1.5)}>
        </rect>`;

    case 'triangle:greece':
      return `<polygon points="50,15 15,85 85,85" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(280, 1.5)}>
        </polygon>
        <path d="M 30,85 A 15 15 0 0 1 40,70" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(30, 0.5, 1.2)}>
        </path>
        <path d="M 72,85 A 15 15 0 0 0 62,70" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(30, 0.5, 1.4)}>
        </path>
        <path d="M 44,28 A 12 12 0 0 0 56,28" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(20, 0.5, 1.6)}>
        </path>
        <text x="50" y="60" text-anchor="middle" fill="${color}" font-size="8" font-family="serif" ${fadeIn(0.5, 1.8)}>180°</text>`;

    case 'triangle:islamic': {
      const tiles: string[] = [];
      const s = 20;
      const h = s * Math.sqrt(3) / 2;
      let idx = 0;
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          const ox = col * s + (row % 2 === 0 ? 0 : s / 2);
          const oy = row * h + 5;
          tiles.push(`<polygon points="${ox},${oy} ${ox + s},${oy} ${ox + s / 2},${oy + h}" fill="none" stroke="${color}" stroke-width="0.8" ${fadeIn(0.3, idx * 0.04)}></polygon>`);
          idx++;
        }
      }
      return tiles.join('\n');
    }

    case 'triangle:gothic':
      return `<path d="M 20,85 Q 35,20 50,85" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(120, 1)}>
        </path>
        <path d="M 50,85 Q 65,20 80,85" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(120, 1, 0.5)}>
        </path>
        <line x1="20" y1="85" x2="80" y2="85" stroke="${color}" stroke-width="1.5" ${dashAnim(60, 0.5, 1)}>
        </line>
        <circle cx="50" cy="25" r="2" fill="${color}" ${fadeIn(0.3, 1.5)}>
        </circle>`;

    case 'triangle:modern': {
      const cx = 50, cy = 50, r = 38;
      const n = 12;
      const pts: [number, number][] = [];
      for (let i = 0; i < n; i++) {
        const a = (i * 2 * Math.PI) / n - Math.PI / 2;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
      let lines = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="0.8" ${dashAnim(240, 1)}>
        </circle>`;
      let lIdx = 0;
      for (let i = 0; i < n; i++) {
        for (let j = i + 2; j < n; j++) {
          if ((i + j) % 3 === 0) {
            lines += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="${color}" stroke-width="0.8" ${fadeIn(0.3, 0.8 + lIdx * 0.05)}>
            </line>`;
            lIdx++;
          }
        }
      }
      pts.forEach(([x, y], i) => {
        lines += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="${color}" ${fadeIn(0.2, 0.5 + i * 0.05)}>
        </circle>`;
      });
      return lines;
    }

    case 'circle:nature':
      return `<circle cx="50" cy="50" r="10" fill="none" stroke="${color}" stroke-width="0.5" ${dashAnim(63, 0.5, 0)}>
        </circle>
        <circle cx="50" cy="50" r="20" fill="none" stroke="${color}" stroke-width="0.8" ${dashAnim(126, 0.7, 0.3)}>
        </circle>
        <circle cx="50" cy="50" r="30" fill="none" stroke="${color}" stroke-width="1" ${dashAnim(189, 0.9, 0.6)}>
        </circle>
        <circle cx="50" cy="50" r="40" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(252, 1.1, 0.9)}>
        </circle>
        <circle cx="50" cy="50" r="2" fill="${color}" ${fadeIn(0.3, 0)}>
        </circle>`;

    case 'circle:mesopotamia': {
      const marks: string[] = [];
      marks.push(`<circle cx="50" cy="50" r="38" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(240, 1.2)}></circle>`);
      for (let i = 0; i < 12; i++) {
        const a = (i * 30) * Math.PI / 180;
        const x1 = 50 + 34 * Math.cos(a);
        const y1 = 50 + 34 * Math.sin(a);
        const x2 = 50 + 38 * Math.cos(a);
        const y2 = 50 + 38 * Math.sin(a);
        marks.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${i % 3 === 0 ? 2 : 1}" ${fadeIn(0.2, 1 + i * 0.05)}></line>`);
      }
      marks.push(`<text x="50" y="53" text-anchor="middle" dominant-baseline="central" fill="${color}" font-size="7" font-family="serif" ${fadeIn(0.5, 1.6)}>360°</text>`);
      return marks.join('\n');
    }

    case 'circle:egypt':
      return `<circle cx="50" cy="50" r="35" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(220, 1.2)}>
        </circle>
        <line x1="50" y1="50" x2="85" y2="50" stroke="${color}" stroke-width="1" stroke-dasharray="3 2" ${fadeIn(0.5, 1)}>
        </line>
        <text x="67" y="46" fill="${color}" font-size="6" font-family="serif" ${fadeIn(0.3, 1.3)}>r</text>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif" ${fadeIn(0.5, 1.5)}>C ≈ 3.16d</text>`;

    case 'circle:greece':
      return `<circle cx="50" cy="50" r="35" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(220, 1.2)}>
        </circle>
        <polygon points="50,15 17,70 83,70" fill="none" stroke="${color}" stroke-width="1" ${dashAnim(200, 1, 0.8)}>
        </polygon>
        <circle cx="50" cy="50" r="20" fill="none" stroke="${color}" stroke-width="1" ${dashAnim(126, 0.8, 1.2)}>
        </circle>
        <text x="50" y="53" text-anchor="middle" dominant-baseline="central" fill="${color}" font-size="9" font-family="serif" ${fadeIn(0.5, 1.5)}>π</text>`;

    case 'circle:islamic': {
      const circles: string[] = [];
      circles.push(`<circle cx="50" cy="50" r="20" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(126, 0.8)}></circle>`);
      for (let i = 0; i < 6; i++) {
        const a = (i * 60) * Math.PI / 180;
        const x = 50 + 20 * Math.cos(a);
        const y = 50 + 20 * Math.sin(a);
        circles.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20" fill="none" stroke="${color}" stroke-width="1" ${dashAnim(126, 0.6, 0.5 + i * 0.15)}></circle>`);
      }
      return circles.join('\n');
    }

    case 'circle:gothic':
      return `<path d="M 20,80 A 40 40 0 0 1 50,20" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(100, 0.8)}>
        </path>
        <path d="M 80,80 A 40 40 0 0 0 50,20" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(100, 0.8, 0.5)}>
        </path>
        <circle cx="50" cy="20" r="2" fill="${color}" ${fadeIn(0.3, 1.2)}>
        </circle>
        <circle cx="50" cy="55" r="15" fill="none" stroke="${color}" stroke-width="1" ${dashAnim(95, 0.6, 1)}>
        </circle>
        <line x1="20" y1="80" x2="80" y2="80" stroke="${color}" stroke-width="1" ${dashAnim(60, 0.4, 1.3)}>
        </line>`;

    case 'circle:modern':
      return `<circle cx="50" cy="50" r="35" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(220, 1)}>
        </circle>
        <path d="M 15,50 Q 30,20 50,50 Q 70,80 85,50" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(120, 1, 0.8)}>
        </path>
        <path d="M 15,50 Q 30,55 50,30 Q 70,5 85,50" fill="none" stroke="${color}" stroke-width="1" ${dashAnim(120, 1, 1.2)}>
        </path>`;

    case 'square:nature':
      return `<rect x="22" y="22" width="56" height="56" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(224, 1.2)}>
        </rect>
        <rect x="30" y="30" width="18" height="18" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.3, 1)}>
        </rect>
        <rect x="52" y="30" width="18" height="18" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.3, 1.1)}>
        </rect>
        <rect x="30" y="52" width="18" height="18" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.3, 1.2)}>
        </rect>
        <rect x="52" y="52" width="18" height="18" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.3, 1.3)}>
        </rect>`;

    case 'square:mesopotamia': {
      const grid: string[] = [];
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          grid.push(`<rect x="${12 + i * 20}" y="${12 + j * 20}" width="18" height="18" fill="none" stroke="${color}" stroke-width="0.8" ${fadeIn(0.3, (i * 4 + j) * 0.05)}></rect>`);
        }
      }
      return grid.join('\n');
    }

    case 'square:egypt':
      return `<rect x="20" y="20" width="60" height="60" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(240, 1.2)}>
        </rect>
        <line x1="20" y1="80" x2="80" y2="20" stroke="${color}" stroke-width="1" stroke-dasharray="3 2" ${fadeIn(0.5, 1)}>
        </line>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif" ${fadeIn(0.5, 1.3)}>A = s²</text>`;

    case 'square:greece':
      return `<rect x="20" y="20" width="60" height="60" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(240, 1.2)}>
        </rect>
        <line x1="20" y1="80" x2="80" y2="20" stroke="${color}" stroke-width="1.5" ${dashAnim(85, 0.6, 1)}>
        </line>
        <text x="50" y="55" text-anchor="middle" fill="${color}" font-size="7" font-family="serif" ${fadeIn(0.5, 1.4)}>√2</text>`;

    case 'square:islamic': {
      const sq1 = [0, 1, 2, 3].map(i => {
        const a = (i * 90 + 45) * Math.PI / 180;
        return `${(50 + 32 * Math.cos(a)).toFixed(1)},${(50 + 32 * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      const sq2 = [0, 1, 2, 3].map(i => {
        const a = (i * 90) * Math.PI / 180;
        return `${(50 + 32 * Math.cos(a)).toFixed(1)},${(50 + 32 * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${sq1}" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(180, 1)}>
        </polygon>
        <polygon points="${sq2}" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(180, 1, 0.6)}>
        </polygon>`;
    }

    case 'square:gothic':
      return `<rect x="25" y="25" width="50" height="50" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(200, 1)}>
        </rect>
        <rect x="25" y="25" width="50" height="50" fill="none" stroke="${color}" stroke-width="1.5" transform="rotate(45 50 50)" ${dashAnim(200, 1, 0.6)}>
        </rect>
        <rect x="25" y="25" width="50" height="50" fill="none" stroke="${color}" stroke-width="0.8" opacity="0.3" transform="rotate(22.5 50 50)" ${fadeIn(0.5, 1.4)}>
        </rect>`;

    case 'square:modern': {
      const cells: string[] = [];
      const opacities = [0.3, 0, 0.5, 0, 0.2, 0, 0.4, 0, 0.15];
      for (let i = 0; i < 9; i++) {
        const x = 15 + (i % 3) * 25;
        const y = 15 + Math.floor(i / 3) * 25;
        if (opacities[i] > 0) {
          cells.push(`<rect x="${x}" y="${y}" width="20" height="20" fill="${color}" opacity="${opacities[i]}" ${fadeIn(0.3, i * 0.08)}></rect>`);
        } else {
          cells.push(`<rect x="${x}" y="${y}" width="20" height="20" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.3, i * 0.08)}></rect>`);
        }
      }
      return cells.join('\n');
    }

    case 'spiral:nature': {
      let path = '';
      for (let i = 0; i < 200; i++) {
        const t = (i / 200) * 4 * Math.PI;
        const r = 3 + t * 3;
        const x = 50 + r * Math.cos(t);
        const y = 50 + r * Math.sin(t);
        path += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
      }
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(800, 2)}>
        </path>`;
    }

    case 'spiral:mesopotamia': {
      let path = '';
      for (let i = 0; i < 150; i++) {
        const t = (i / 150) * 3 * Math.PI;
        const r = 5 + t * 4;
        const x = 50 + r * Math.cos(t);
        const y = 50 + r * Math.sin(t);
        path += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
      }
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(600, 1.8)}>
        </path>
        <circle cx="50" cy="50" r="3" fill="${color}" ${fadeIn(0.3, 0)}>
        </circle>`;
    }

    case 'spiral:egypt': {
      let path = '';
      for (let i = 0; i < 180; i++) {
        const t = (i / 180) * 4 * Math.PI;
        const r = 2 + t * 3.5;
        const x = 50 + r * Math.cos(t);
        const y = 70 - (i / 180) * 40 + r * Math.sin(t) * 0.3;
        path += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
      }
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(700, 2)}>
        </path>`;
    }

    case 'spiral:greece': {
      let path = '';
      for (let i = 0; i < 200; i++) {
        const t = (i / 200) * 4 * Math.PI;
        const r = 5 + 3 * t;
        const x = 50 + r * Math.cos(t);
        const y = 50 + r * Math.sin(t);
        path += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
      }
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(800, 2)}>
        </path>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif" ${fadeIn(0.5, 1.8)}>r = a + bθ</text>`;
    }

    case 'spiral:islamic': {
      let path1 = '', path2 = '';
      for (let i = 0; i < 100; i++) {
        const t = (i / 100) * 3 * Math.PI;
        const r = 5 + t * 3;
        const x = 50 + r * Math.cos(t);
        const y = 50 + r * Math.sin(t);
        path1 += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
        const x2 = 50 + r * Math.cos(t + Math.PI);
        const y2 = 50 + r * Math.sin(t + Math.PI);
        path2 += `${i === 0 ? 'M' : 'L'}${x2.toFixed(1)},${y2.toFixed(1)} `;
      }
      return `<path d="${path1}" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(500, 1.5)}>
        </path>
        <path d="${path2}" fill="none" stroke="${color}" stroke-width="1" ${dashAnim(500, 1.5, 0.5)}>
        </path>`;
    }

    case 'spiral:gothic':
      return `<path d="M 50,90 Q 50,50 50,15" fill="none" stroke="${color}" stroke-width="1" opacity="0.3" ${dashAnim(75, 0.8)}>
        </path>
        <path d="M 30,85 Q 30,40 40,20 Q 50,10 60,20 Q 70,40 70,85" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(200, 1.2, 0.3)}>
        </path>
        <path d="M 38,85 Q 40,55 50,35 Q 60,55 62,85" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(120, 0.8, 1)}>
        </path>`;

    case 'spiral:modern': {
      let path = '';
      for (let i = 0; i < 200; i++) {
        const t = (i / 200) * 4 * Math.PI;
        const phi = (1 + Math.sqrt(5)) / 2;
        const r = 2 * Math.pow(phi, t / (2 * Math.PI)) * 2;
        const x = 50 + Math.min(r, 42) * Math.cos(t);
        const y = 50 + Math.min(r, 42) * Math.sin(t);
        path += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
      }
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(800, 2)}>
        </path>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif" ${fadeIn(0.5, 1.8)}>φ = 1.618…</text>`;
    }

    case 'line:nature':
      return `<circle cx="10" cy="50" r="2" fill="${color}" ${fadeIn(0.3, 0)}>
        </circle>
        <line x1="10" y1="50" x2="90" y2="50" stroke="${color}" stroke-width="2" ${dashAnim(80, 1)}>
        </line>
        <circle cx="90" cy="50" r="2" fill="${color}" ${fadeIn(0.3, 0.8)}>
        </circle>`;

    case 'line:mesopotamia':
      return `<line x1="10" y1="30" x2="90" y2="30" stroke="${color}" stroke-width="2" ${dashAnim(80, 0.8)}>
        </line>
        <line x1="10" y1="50" x2="90" y2="50" stroke="${color}" stroke-width="1.5" ${dashAnim(80, 0.8, 0.3)}>
        </line>
        <line x1="10" y1="70" x2="90" y2="70" stroke="${color}" stroke-width="1.5" ${dashAnim(80, 0.8, 0.6)}>
        </line>`;

    case 'line:egypt':
      return `<line x1="15" y1="50" x2="85" y2="50" stroke="${color}" stroke-width="2" ${dashAnim(70, 0.8)}>
        </line>
        <line x1="50" y1="20" x2="50" y2="80" stroke="${color}" stroke-width="2" ${dashAnim(60, 0.8, 0.5)}>
        </line>
        <rect x="46" y="46" width="8" height="8" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.3, 1.2)}>
        </rect>`;

    case 'line:greece':
      return `<line x1="10" y1="50" x2="90" y2="50" stroke="${color}" stroke-width="2" ${dashAnim(80, 1)}>
        </line>
        <path d="M 85,45 L 90,50 L 85,55" fill="none" stroke="${color}" stroke-width="1.5" ${fadeIn(0.3, 0.8)}>
        </path>
        <path d="M 15,45 L 10,50 L 15,55" fill="none" stroke="${color}" stroke-width="1.5" ${fadeIn(0.3, 0.8)}>
        </path>`;

    case 'line:islamic': {
      const weave: string[] = [];
      for (let i = 0; i < 5; i++) {
        const y = 15 + i * 17;
        weave.push(`<line x1="10" y1="${y}" x2="90" y2="${y}" stroke="${color}" stroke-width="1.5" ${dashAnim(80, 0.6, i * 0.15)}></line>`);
      }
      weave.push(`<line x1="20" y1="10" x2="80" y2="90" stroke="${color}" stroke-width="1.5" ${dashAnim(100, 0.8, 0.8)}></line>`);
      weave.push(`<line x1="80" y1="10" x2="20" y2="90" stroke="${color}" stroke-width="1.5" ${dashAnim(100, 0.8, 1)}></line>`);
      return weave.join('\n');
    }

    case 'line:gothic':
      return `<line x1="25" y1="85" x2="50" y2="15" stroke="${color}" stroke-width="2" ${dashAnim(80, 0.8)}>
        </line>
        <line x1="75" y1="85" x2="50" y2="15" stroke="${color}" stroke-width="2" ${dashAnim(80, 0.8, 0.4)}>
        </line>
        <line x1="25" y1="85" x2="75" y2="85" stroke="${color}" stroke-width="1" ${dashAnim(50, 0.4, 1)}>
        </line>`;

    case 'line:modern':
      return `<line x1="10" y1="50" x2="90" y2="50" stroke="${color}" stroke-width="2" ${dashAnim(80, 1)}>
        </line>
        <circle cx="10" cy="50" r="3" fill="${color}" opacity="0.5" ${fadeIn(0.3, 0)}>
        </circle>
        <circle cx="90" cy="50" r="3" fill="${color}" ${fadeIn(0.3, 0.8)}>
        </circle>`;

    case 'point:nature': {
      const stars: string[] = [];
      const positions: [number, number][] = [[50, 30], [25, 50], [75, 50], [35, 70], [65, 70], [50, 50], [40, 35], [60, 35]];
      positions.forEach(([x, y], i) => {
        const r = 1 + (i % 3);
        stars.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${fadeIn(0.3, i * 0.12)}></circle>`);
      });
      return stars.join('\n');
    }

    case 'point:mesopotamia':
      return `<circle cx="50" cy="50" r="5" fill="${color}" ${fadeIn(0.3, 0)}>
        </circle>
        <circle cx="30" cy="40" r="3" fill="${color}" ${fadeIn(0.3, 0.2)}>
        </circle>
        <circle cx="70" cy="40" r="3" fill="${color}" ${fadeIn(0.3, 0.3)}>
        </circle>
        <circle cx="30" cy="65" r="3" fill="${color}" ${fadeIn(0.3, 0.4)}>
        </circle>
        <circle cx="70" cy="65" r="3" fill="${color}" ${fadeIn(0.3, 0.5)}>
        </circle>
        <text x="50" y="90" text-anchor="middle" fill="${color}" font-size="7" font-family="serif" ${fadeIn(0.5, 0.8)}>𒁹 𒁹 𒁹</text>`;

    case 'point:egypt':
      return `<circle cx="50" cy="30" r="4" fill="${color}" ${fadeIn(0.3, 0)}>
        </circle>
        <line x1="50" y1="34" x2="50" y2="85" stroke="${color}" stroke-width="1" stroke-dasharray="3 2" ${fadeIn(0.5, 0.3)}>
        </line>
        <polygon points="50,15 20,85 80,85" fill="none" stroke="${color}" stroke-width="1" ${dashAnim(200, 1, 0.5)}>
        </polygon>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif" ${fadeIn(0.5, 1.3)}>apex</text>`;

    case 'point:greece':
      return `<circle cx="50" cy="50" r="3" fill="${color}" ${fadeIn(0.5, 0)}>
        </circle>
        <text x="50" y="70" text-anchor="middle" fill="${color}" font-size="6" font-family="serif" ${fadeIn(0.5, 0.5)}>"no part"</text>`;

    case 'point:islamic': {
      const pts: string[] = [];
      pts.push(`<circle cx="50" cy="50" r="3" fill="${color}" ${fadeIn(0.3, 0)}></circle>`);
      for (let i = 0; i < 6; i++) {
        const a = (i * 60) * Math.PI / 180;
        const x = 50 + 30 * Math.cos(a);
        const y = 50 + 30 * Math.sin(a);
        pts.push(`<line x1="50" y1="50" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-width="0.5" ${dashAnim(30, 0.4, 0.2 + i * 0.1)}></line>`);
        pts.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="${color}" ${fadeIn(0.2, 0.5 + i * 0.1)}></circle>`);
      }
      return pts.join('\n');
    }

    case 'point:gothic':
      return `<circle cx="50" cy="50" r="4" fill="${color}" ${fadeIn(0.3, 0)}>
        </circle>
        <path d="M 20,80 A 40 40 0 0 1 50,20" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(100, 0.8, 0.3)}>
        </path>
        <path d="M 80,80 A 40 40 0 0 0 50,20" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(100, 0.8, 0.6)}>
        </path>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif" ${fadeIn(0.5, 1.2)}>keystone</text>`;

    case 'point:modern': {
      const nodes: string[] = [];
      const pos: [number, number][] = [[30, 30], [70, 30], [50, 50], [25, 70], [75, 70]];
      const edges = [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4]];
      edges.forEach(([a, b], i) => {
        nodes.push(`<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" stroke="${color}" stroke-width="1" ${dashAnim(60, 0.4, i * 0.1)}></line>`);
      });
      pos.forEach(([x, y], i) => {
        nodes.push(`<circle cx="${x}" cy="${y}" r="3" fill="${color}" ${fadeIn(0.2, 0.6 + i * 0.1)}></circle>`);
      });
      return nodes.join('\n');
    }

    case 'arch:nature':
      return `<path d="M 15,80 Q 50,10 85,80" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(130, 1.2)}>
        </path>
        <line x1="15" y1="80" x2="85" y2="80" stroke="${color}" stroke-width="1" ${dashAnim(70, 0.5, 1)}>
        </line>`;

    case 'arch:mesopotamia':
      return `<rect x="20" y="70" width="10" height="5" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.2, 0)}>
        </rect>
        <rect x="18" y="63" width="14" height="5" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.2, 0.1)}>
        </rect>
        <rect x="16" y="56" width="18" height="5" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.2, 0.2)}>
        </rect>
        <rect x="66" y="56" width="18" height="5" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.2, 0.3)}>
        </rect>
        <rect x="68" y="63" width="14" height="5" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.2, 0.4)}>
        </rect>
        <rect x="70" y="70" width="10" height="5" fill="none" stroke="${color}" stroke-width="1" ${fadeIn(0.2, 0.5)}>
        </rect>
        <rect x="14" y="49" width="72" height="5" fill="none" stroke="${color}" stroke-width="1.5" ${fadeIn(0.3, 0.7)}>
        </rect>`;

    case 'arch:egypt':
      return `<rect x="20" y="30" width="10" height="55" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(130, 0.8)}>
        </rect>
        <rect x="70" y="30" width="10" height="55" fill="none" stroke="${color}" stroke-width="1.5" ${dashAnim(130, 0.8, 0.3)}>
        </rect>
        <rect x="18" y="25" width="64" height="8" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(144, 0.8, 0.8)}>
        </rect>`;

    case 'arch:greece':
      return `<path d="M 20,80 A 30 30 0 0 1 80,80" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(95, 1)}>
        </path>
        <rect x="20" y="80" width="10" height="5" fill="none" stroke="${color}" stroke-width="1.5" ${fadeIn(0.3, 0.8)}>
        </rect>
        <rect x="70" y="80" width="10" height="5" fill="none" stroke="${color}" stroke-width="1.5" ${fadeIn(0.3, 0.9)}>
        </rect>
        <circle cx="50" cy="55" r="2" fill="${color}" ${fadeIn(0.3, 1.1)}>
        </circle>`;

    case 'arch:islamic':
      return `<path d="M 20,80 Q 35,15 50,30 Q 65,15 80,80" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(160, 1.2)}>
        </path>
        <line x1="20" y1="80" x2="80" y2="80" stroke="${color}" stroke-width="1" ${dashAnim(60, 0.4, 1)}>
        </line>
        <circle cx="50" cy="30" r="2" fill="${color}" ${fadeIn(0.3, 1.2)}>
        </circle>`;

    case 'arch:gothic':
      return `<path d="M 20,80 Q 35,10 50,20" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(90, 0.8)}>
        </path>
        <path d="M 80,80 Q 65,10 50,20" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(90, 0.8, 0.5)}>
        </path>
        <line x1="20" y1="80" x2="80" y2="80" stroke="${color}" stroke-width="1" ${dashAnim(60, 0.4, 1.2)}>
        </line>
        <circle cx="50" cy="20" r="2" fill="${color}" ${fadeIn(0.3, 1.3)}>
        </circle>`;

    case 'arch:modern':
      return `<path d="M 20,85 Q 20,15 50,15 Q 80,15 80,85" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(160, 1.2)}>
        </path>
        <line x1="20" y1="85" x2="80" y2="85" stroke="${color}" stroke-width="1" ${dashAnim(60, 0.4, 1)}>
        </line>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="5" font-family="serif" ${fadeIn(0.5, 1.3)}>catenary</text>`;

    default:
      return `<circle cx="50" cy="50" r="20" fill="none" stroke="${color}" stroke-width="2" ${dashAnim(126, 1)}>
        </circle>`;
  }
}

export function generateDimExpansionSvg(shape: UniversalShape, operation: string): string {
  const c = gold;
  const cf = goldFaint;

  if (shape === 'triangle' && operation === 'Rotate') {
    return `<ellipse cx="50" cy="75" rx="35" ry="10" fill="none" stroke="${c}" stroke-width="1.5"/>
      <line x1="15" y1="75" x2="50" y2="15" stroke="${c}" stroke-width="1.5"/>
      <line x1="85" y1="75" x2="50" y2="15" stroke="${c}" stroke-width="1.5"/>
      <circle cx="50" cy="15" r="2" fill="${c}"/>`;
  }
  if (shape === 'triangle' && operation === 'Extrude') {
    return `<polygon points="50,15 20,75 80,75" fill="none" stroke="${c}" stroke-width="1.5"/>
      <polygon points="60,10 90,70 30,70" fill="none" stroke="${c}" stroke-width="1" opacity="0.5"/>
      <line x1="50" y1="15" x2="60" y2="10" stroke="${c}" stroke-width="1" opacity="0.5"/>
      <line x1="20" y1="75" x2="30" y2="70" stroke="${c}" stroke-width="1" opacity="0.5"/>
      <line x1="80" y1="75" x2="90" y2="70" stroke="${c}" stroke-width="1" opacity="0.5"/>`;
  }
  if (shape === 'triangle' && operation.includes('spheri')) {
    const pts: string[] = [];
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n;
      pts.push(`${(50 + 35 * Math.cos(a)).toFixed(1)},${(50 + 35 * Math.sin(a)).toFixed(1)}`);
    }
    let svg = `<circle cx="50" cy="50" r="35" fill="none" stroke="${cf}" stroke-width="0.8"/>`;
    for (let i = 0; i < n; i++) {
      svg += `<line x1="${pts[i].split(',')[0]}" y1="${pts[i].split(',')[1]}" x2="${pts[(i + 2) % n].split(',')[0]}" y2="${pts[(i + 2) % n].split(',')[1]}" stroke="${c}" stroke-width="0.8"/>`;
    }
    return svg;
  }
  if (shape === 'triangle' && operation === 'Fold') {
    return `<polygon points="50,15 20,75 80,75" fill="none" stroke="${c}" stroke-width="1.5"/>
      <line x1="50" y1="15" x2="50" y2="50" stroke="${c}" stroke-width="1.5"/>
      <line x1="20" y1="75" x2="50" y2="50" stroke="${c}" stroke-width="1" opacity="0.6"/>
      <line x1="80" y1="75" x2="50" y2="50" stroke="${c}" stroke-width="1" opacity="0.6"/>
      <circle cx="50" cy="50" r="2" fill="${c}"/>`;
  }

  if (shape === 'circle' && operation === 'Extrude') {
    return `<ellipse cx="50" cy="25" rx="30" ry="10" fill="none" stroke="${c}" stroke-width="1.5"/>
      <ellipse cx="50" cy="75" rx="30" ry="10" fill="none" stroke="${c}" stroke-width="1.5"/>
      <line x1="20" y1="25" x2="20" y2="75" stroke="${c}" stroke-width="1.5"/>
      <line x1="80" y1="25" x2="80" y2="75" stroke="${c}" stroke-width="1.5"/>`;
  }
  if (shape === 'circle' && operation === 'Rotate') {
    return `<circle cx="50" cy="50" r="35" fill="none" stroke="${c}" stroke-width="1.5"/>
      <ellipse cx="50" cy="50" rx="35" ry="12" fill="none" stroke="${cf}" stroke-width="1"/>
      <ellipse cx="50" cy="50" rx="12" ry="35" fill="none" stroke="${cf}" stroke-width="1"/>`;
  }
  if (shape === 'circle' && operation.includes('offset')) {
    return `<ellipse cx="50" cy="50" rx="38" ry="15" fill="none" stroke="${c}" stroke-width="1.5"/>
      <ellipse cx="50" cy="50" rx="15" ry="38" fill="none" stroke="${cf}" stroke-width="1"/>
      <circle cx="50" cy="50" r="5" fill="none" stroke="${cf}" stroke-width="0.8"/>`;
  }

  if (shape === 'square' && operation === 'Extrude') {
    return `<rect x="20" y="30" width="40" height="40" fill="none" stroke="${c}" stroke-width="1.5"/>
      <polygon points="20,30 35,18 75,18 60,30" fill="none" stroke="${c}" stroke-width="1" opacity="0.7"/>
      <polygon points="60,30 75,18 75,58 60,70" fill="none" stroke="${c}" stroke-width="1" opacity="0.7"/>`;
  }
  if (shape === 'square' && operation === 'Fold') {
    return `<rect x="25" y="35" width="30" height="30" fill="none" stroke="${c}" stroke-width="1.5"/>
      <rect x="55" y="35" width="30" height="30" fill="none" stroke="${c}" stroke-width="1" opacity="0.5"/>
      <rect x="25" y="5" width="30" height="30" fill="none" stroke="${c}" stroke-width="1" opacity="0.5"/>
      <rect x="25" y="65" width="30" height="30" fill="none" stroke="${c}" stroke-width="1" opacity="0.5"/>`;
  }
  if (shape === 'square' && operation === 'Rotate') {
    return `<ellipse cx="50" cy="25" rx="30" ry="10" fill="none" stroke="${c}" stroke-width="1.5"/>
      <ellipse cx="50" cy="75" rx="30" ry="10" fill="none" stroke="${c}" stroke-width="1.5"/>
      <line x1="20" y1="25" x2="20" y2="75" stroke="${c}" stroke-width="1.5"/>
      <line x1="80" y1="25" x2="80" y2="75" stroke="${c}" stroke-width="1.5"/>`;
  }

  if (shape === 'arch' && operation === 'Revolve') {
    return `<circle cx="50" cy="50" r="35" fill="none" stroke="${c}" stroke-width="1.5"/>
      <ellipse cx="50" cy="50" rx="35" ry="12" fill="none" stroke="${cf}" stroke-width="1"/>
      <path d="M 25,50 Q 50,15 75,50" fill="none" stroke="${c}" stroke-width="1.5"/>`;
  }
  if (shape === 'arch' && operation === 'Extrude') {
    return `<path d="M 15,75 Q 50,10 85,75" fill="none" stroke="${c}" stroke-width="1.5"/>
      <path d="M 20,70 Q 55,5 90,70" fill="none" stroke="${c}" stroke-width="1" opacity="0.5"/>
      <line x1="15" y1="75" x2="20" y2="70" stroke="${c}" stroke-width="1" opacity="0.5"/>
      <line x1="85" y1="75" x2="90" y2="70" stroke="${c}" stroke-width="1" opacity="0.5"/>`;
  }
  if (shape === 'arch' && operation.includes('two')) {
    return `<path d="M 15,75 Q 50,10 85,75" fill="none" stroke="${c}" stroke-width="1.5"/>
      <path d="M 50,15 Q 15,50 50,85" fill="none" stroke="${c}" stroke-width="1.5" opacity="0.6"/>
      <line x1="15" y1="75" x2="85" y2="75" stroke="${cf}" stroke-width="0.8"/>`;
  }

  if (shape === 'line') {
    if (operation.includes('perpendicular') || operation === 'Sweep perpendicular') {
      return `<rect x="15" y="25" width="70" height="50" fill="none" stroke="${c}" stroke-width="1.5"/>
        <line x1="15" y1="75" x2="85" y2="75" stroke="${c}" stroke-width="2"/>`;
    }
    if (operation === 'Rotate') {
      return `<circle cx="50" cy="50" r="35" fill="none" stroke="${c}" stroke-width="1.5"/>
        <line x1="50" y1="50" x2="85" y2="50" stroke="${c}" stroke-width="2"/>
        <circle cx="50" cy="50" r="2" fill="${c}"/>`;
    }
    return `<rect x="15" y="25" width="70" height="50" fill="none" stroke="${c}" stroke-width="1.5"/>
      <line x1="15" y1="75" x2="85" y2="75" stroke="${c}" stroke-width="2"/>`;
  }

  if (shape === 'point') {
    if (operation === 'Sweep') {
      return `<circle cx="15" cy="50" r="3" fill="${c}" opacity="0.4"/>
        <line x1="15" y1="50" x2="85" y2="50" stroke="${c}" stroke-width="2"/>
        <circle cx="85" cy="50" r="3" fill="${c}"/>`;
    }
    if (operation === 'Rotate') {
      return `<circle cx="50" cy="50" r="30" fill="none" stroke="${c}" stroke-width="1.5"/>
        <circle cx="50" cy="50" r="3" fill="${c}"/>
        <circle cx="80" cy="50" r="3" fill="${c}"/>`;
    }
    return `<circle cx="50" cy="50" r="30" fill="none" stroke="${c}" stroke-width="1.5"/>
      <ellipse cx="50" cy="50" rx="30" ry="12" fill="none" stroke="${cf}" stroke-width="1"/>
      <ellipse cx="50" cy="50" rx="12" ry="30" fill="none" stroke="${cf}" stroke-width="1"/>
      <circle cx="50" cy="50" r="3" fill="${c}"/>`;
  }

  if (shape === 'spiral') {
    let path = '';
    for (let i = 0; i < 100; i++) {
      const t = (i / 100) * 3 * Math.PI;
      const r = 3 + t * 3;
      const z = (i / 100) * 50;
      const x = 50 + r * Math.cos(t);
      const y = 80 - z + r * Math.sin(t) * 0.3;
      path += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
    }
    return `<path d="${path}" fill="none" stroke="${c}" stroke-width="1.5"/>`;
  }

  return `<circle cx="50" cy="50" r="25" fill="none" stroke="${c}" stroke-width="1.5"/>`;
}
