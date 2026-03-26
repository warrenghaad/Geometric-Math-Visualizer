import type { UniversalShape } from './throughline-data';

const gold = 'hsl(43, 74%, 49%)';
const goldFaint = 'hsla(43, 74%, 49%, 0.3)';

export function generateCivSvg(shape: UniversalShape, civId: string, accentHsl: string): string {
  const key = `${shape}:${civId}`;
  const color = accentHsl || gold;

  switch (key) {
    case 'triangle:nature':
      return `<polygon points="50,15 10,85 90,85" fill="none" stroke="${color}" stroke-width="2"/>
        <polygon points="35,50 20,85 50,85" fill="none" stroke="${color}" stroke-width="1" opacity="0.5"/>
        <polygon points="65,50 50,85 80,85" fill="none" stroke="${color}" stroke-width="1" opacity="0.5"/>`;

    case 'triangle:mesopotamia': {
      const tris: string[] = [];
      for (let i = 0; i < 6; i++) {
        const a = (i * 60 - 90) * Math.PI / 180;
        const x = 50 + 30 * Math.cos(a);
        const y = 50 + 30 * Math.sin(a);
        const na = a + Math.PI / 3;
        const x2 = 50 + 30 * Math.cos(na);
        const y2 = 50 + 30 * Math.sin(na);
        tris.push(`<polygon points="50,50 ${x.toFixed(1)},${y.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.5"/>`);
      }
      tris.push(`<circle cx="50" cy="50" r="2" fill="${color}"/>`);
      return tris.join('\n');
    }

    case 'triangle:egypt':
      return `<polygon points="50,10 20,88 80,88" fill="none" stroke="${color}" stroke-width="2"/>
        <line x1="50" y1="10" x2="50" y2="88" stroke="${color}" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
        <line x1="20" y1="88" x2="80" y2="88" stroke="${color}" stroke-width="2"/>
        <rect x="46" y="84" width="8" height="4" fill="none" stroke="${color}" stroke-width="1" opacity="0.6"/>`;

    case 'triangle:greece':
      return `<polygon points="50,15 15,85 85,85" fill="none" stroke="${color}" stroke-width="2"/>
        <path d="M 30,85 A 15 15 0 0 1 40,70" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.8"/>
        <path d="M 72,85 A 15 15 0 0 0 62,70" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.8"/>
        <path d="M 44,28 A 12 12 0 0 0 56,28" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.8"/>
        <text x="50" y="60" text-anchor="middle" fill="${color}" font-size="8" font-family="serif">180°</text>`;

    case 'triangle:islamic': {
      const tiles: string[] = [];
      const s = 20;
      const h = s * Math.sqrt(3) / 2;
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          const ox = col * s + (row % 2 === 0 ? 0 : s / 2);
          const oy = row * h + 5;
          tiles.push(`<polygon points="${ox},${oy} ${ox + s},${oy} ${ox + s / 2},${oy + h}" fill="none" stroke="${color}" stroke-width="0.8"/>`);
          if (row > 0) {
            tiles.push(`<polygon points="${ox + s / 2},${oy - h} ${ox},${oy} ${ox + s},${oy}" fill="none" stroke="${color}" stroke-width="0.5" opacity="0.5"/>`);
          }
        }
      }
      return tiles.join('\n');
    }

    case 'triangle:gothic':
      return `<path d="M 20,85 Q 35,20 50,85" fill="none" stroke="${color}" stroke-width="2"/>
        <path d="M 50,85 Q 65,20 80,85" fill="none" stroke="${color}" stroke-width="2"/>
        <line x1="20" y1="85" x2="80" y2="85" stroke="${color}" stroke-width="1.5"/>
        <line x1="50" y1="25" x2="50" y2="85" stroke="${color}" stroke-width="1" stroke-dasharray="3 2" opacity="0.4"/>
        <circle cx="50" cy="25" r="2" fill="${color}"/>`;

    case 'triangle:modern': {
      const pts: string[] = [];
      const cx = 50, cy = 50, r = 38;
      const n = 12;
      for (let i = 0; i < n; i++) {
        const a = (i * 2 * Math.PI) / n - Math.PI / 2;
        const x = cx + r * Math.cos(a);
        const y = cy + r * Math.sin(a);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      let lines = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="0.8" opacity="0.3"/>`;
      for (let i = 0; i < n; i++) {
        for (let j = i + 2; j < n; j++) {
          if ((i + j) % 3 === 0) {
            const p1 = pts[i].split(',');
            const p2 = pts[j].split(',');
            lines += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="${color}" stroke-width="0.8" opacity="0.6"/>`;
          }
        }
      }
      pts.forEach(p => {
        const [x, y] = p.split(',');
        lines += `<circle cx="${x}" cy="${y}" r="2" fill="${color}"/>`;
      });
      return lines;
    }

    case 'circle:nature':
      return `<circle cx="50" cy="50" r="10" fill="none" stroke="${color}" stroke-width="0.5" opacity="0.3"/>
        <circle cx="50" cy="50" r="20" fill="none" stroke="${color}" stroke-width="0.8" opacity="0.5"/>
        <circle cx="50" cy="50" r="30" fill="none" stroke="${color}" stroke-width="1" opacity="0.7"/>
        <circle cx="50" cy="50" r="40" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.9"/>
        <circle cx="50" cy="50" r="2" fill="${color}"/>`;

    case 'circle:mesopotamia': {
      const marks: string[] = [];
      marks.push(`<circle cx="50" cy="50" r="38" fill="none" stroke="${color}" stroke-width="1.5"/>`);
      for (let i = 0; i < 12; i++) {
        const a = (i * 30) * Math.PI / 180;
        const x1 = 50 + 34 * Math.cos(a);
        const y1 = 50 + 34 * Math.sin(a);
        const x2 = 50 + 38 * Math.cos(a);
        const y2 = 50 + 38 * Math.sin(a);
        marks.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${i % 3 === 0 ? 2 : 1}"/>`);
      }
      marks.push(`<circle cx="50" cy="50" r="2" fill="${color}"/>`);
      marks.push(`<text x="50" y="50" text-anchor="middle" dominant-baseline="central" fill="${color}" font-size="7" font-family="serif">360°</text>`);
      return marks.join('\n');
    }

    case 'circle:egypt':
      return `<circle cx="50" cy="50" r="35" fill="none" stroke="${color}" stroke-width="1.5"/>
        <line x1="50" y1="50" x2="85" y2="50" stroke="${color}" stroke-width="1" stroke-dasharray="3 2"/>
        <text x="67" y="46" fill="${color}" font-size="6" font-family="serif">r</text>
        <line x1="15" y1="50" x2="85" y2="50" stroke="${color}" stroke-width="1" opacity="0.4"/>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif">C ≈ 3.16d</text>`;

    case 'circle:greece':
      return `<circle cx="50" cy="50" r="35" fill="none" stroke="${color}" stroke-width="2"/>
        <polygon points="50,15 17,70 83,70" fill="none" stroke="${color}" stroke-width="1" opacity="0.5"/>
        <circle cx="50" cy="50" r="20" fill="none" stroke="${color}" stroke-width="1" opacity="0.4"/>
        <text x="50" y="50" text-anchor="middle" dominant-baseline="central" fill="${color}" font-size="9" font-family="serif">π</text>`;

    case 'circle:islamic': {
      const circles: string[] = [];
      circles.push(`<circle cx="50" cy="50" r="20" fill="none" stroke="${color}" stroke-width="1.5"/>`);
      for (let i = 0; i < 6; i++) {
        const a = (i * 60) * Math.PI / 180;
        const x = 50 + 20 * Math.cos(a);
        const y = 50 + 20 * Math.sin(a);
        circles.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20" fill="none" stroke="${color}" stroke-width="1" opacity="0.6"/>`);
      }
      return circles.join('\n');
    }

    case 'circle:gothic':
      return `<path d="M 20,80 A 40 40 0 0 1 50,20" fill="none" stroke="${color}" stroke-width="2"/>
        <path d="M 80,80 A 40 40 0 0 0 50,20" fill="none" stroke="${color}" stroke-width="2"/>
        <circle cx="50" cy="20" r="2" fill="${color}"/>
        <circle cx="50" cy="55" r="15" fill="none" stroke="${color}" stroke-width="1" opacity="0.5"/>
        <line x1="20" y1="80" x2="80" y2="80" stroke="${color}" stroke-width="1"/>`;

    case 'circle:modern':
      return `<circle cx="50" cy="50" r="35" fill="none" stroke="${color}" stroke-width="1.5"/>
        <path d="M 15,50 Q 30,20 50,50 Q 70,80 85,50" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.7"/>
        <path d="M 15,50 Q 30,55 50,30 Q 70,5 85,50" fill="none" stroke="${color}" stroke-width="1" opacity="0.4"/>`;

    case 'square:nature':
      return `<rect x="22" y="22" width="56" height="56" fill="none" stroke="${color}" stroke-width="2"/>
        <rect x="30" y="30" width="18" height="18" fill="none" stroke="${color}" stroke-width="1" opacity="0.4"/>
        <rect x="52" y="30" width="18" height="18" fill="none" stroke="${color}" stroke-width="1" opacity="0.4"/>
        <rect x="30" y="52" width="18" height="18" fill="none" stroke="${color}" stroke-width="1" opacity="0.4"/>
        <rect x="52" y="52" width="18" height="18" fill="none" stroke="${color}" stroke-width="1" opacity="0.4"/>`;

    case 'square:mesopotamia': {
      const grid: string[] = [];
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          grid.push(`<rect x="${12 + i * 20}" y="${12 + j * 20}" width="18" height="18" fill="none" stroke="${color}" stroke-width="0.8" opacity="0.6"/>`);
        }
      }
      return grid.join('\n');
    }

    case 'square:egypt':
      return `<rect x="20" y="20" width="60" height="60" fill="none" stroke="${color}" stroke-width="2"/>
        <line x1="20" y1="80" x2="80" y2="20" stroke="${color}" stroke-width="1" stroke-dasharray="3 2" opacity="0.5"/>
        <rect x="46" y="76" width="8" height="4" fill="none" stroke="${color}" stroke-width="1"/>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif">A = s²</text>`;

    case 'square:greece':
      return `<rect x="20" y="20" width="60" height="60" fill="none" stroke="${color}" stroke-width="2"/>
        <line x1="20" y1="80" x2="80" y2="20" stroke="${color}" stroke-width="1.5" opacity="0.7"/>
        <text x="50" y="55" text-anchor="middle" fill="${color}" font-size="7" font-family="serif">√2</text>`;

    case 'square:islamic': {
      const sq1 = [0, 1, 2, 3].map(i => {
        const a = (i * 90 + 45) * Math.PI / 180;
        return `${(50 + 32 * Math.cos(a)).toFixed(1)},${(50 + 32 * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      const sq2 = [0, 1, 2, 3].map(i => {
        const a = (i * 90) * Math.PI / 180;
        return `${(50 + 32 * Math.cos(a)).toFixed(1)},${(50 + 32 * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${sq1}" fill="none" stroke="${color}" stroke-width="2"/>
        <polygon points="${sq2}" fill="none" stroke="${color}" stroke-width="2" opacity="0.7"/>`;
    }

    case 'square:gothic':
      return `<rect x="25" y="25" width="50" height="50" fill="none" stroke="${color}" stroke-width="1.5" transform="rotate(0 50 50)"/>
        <rect x="25" y="25" width="50" height="50" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.5" transform="rotate(45 50 50)"/>
        <rect x="25" y="25" width="50" height="50" fill="none" stroke="${color}" stroke-width="0.8" opacity="0.3" transform="rotate(22.5 50 50)"/>`;

    case 'square:modern':
      return `<rect x="15" y="15" width="20" height="20" fill="${color}" opacity="0.3"/>
        <rect x="40" y="15" width="20" height="20" fill="none" stroke="${color}" stroke-width="1"/>
        <rect x="65" y="15" width="20" height="20" fill="${color}" opacity="0.5"/>
        <rect x="15" y="40" width="20" height="20" fill="none" stroke="${color}" stroke-width="1"/>
        <rect x="40" y="40" width="20" height="20" fill="${color}" opacity="0.2"/>
        <rect x="65" y="40" width="20" height="20" fill="none" stroke="${color}" stroke-width="1"/>
        <rect x="15" y="65" width="20" height="20" fill="${color}" opacity="0.4"/>
        <rect x="40" y="65" width="20" height="20" fill="none" stroke="${color}" stroke-width="1"/>
        <rect x="65" y="65" width="20" height="20" fill="${color}" opacity="0.15"/>`;

    case 'spiral:nature': {
      let path = '';
      for (let i = 0; i < 200; i++) {
        const t = (i / 200) * 4 * Math.PI;
        const r = 3 + t * 3;
        const x = 50 + r * Math.cos(t);
        const y = 50 + r * Math.sin(t);
        path += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
      }
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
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
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="2"/>
        <circle cx="50" cy="50" r="3" fill="${color}"/>`;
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
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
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
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="1.5"/>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif">r = a + bθ</text>`;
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
      return `<path d="${path1}" fill="none" stroke="${color}" stroke-width="1.5"/>
        <path d="${path2}" fill="none" stroke="${color}" stroke-width="1" opacity="0.5"/>`;
    }

    case 'spiral:gothic':
      return `<path d="M 50,90 Q 50,50 50,15" fill="none" stroke="${color}" stroke-width="1" opacity="0.3"/>
        <path d="M 30,85 Q 30,40 40,20 Q 50,10 60,20 Q 70,40 70,85" fill="none" stroke="${color}" stroke-width="2"/>
        <path d="M 38,85 Q 40,55 50,35 Q 60,55 62,85" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.6"/>`;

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
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="1.5"/>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif">φ = 1.618…</text>`;
    }

    case 'line:nature':
      return `<line x1="10" y1="50" x2="90" y2="50" stroke="${color}" stroke-width="2"/>
        <circle cx="10" cy="50" r="2" fill="${color}"/>
        <circle cx="90" cy="50" r="2" fill="${color}"/>`;

    case 'line:mesopotamia':
      return `<line x1="10" y1="30" x2="90" y2="30" stroke="${color}" stroke-width="2"/>
        <line x1="10" y1="50" x2="90" y2="50" stroke="${color}" stroke-width="1.5" opacity="0.6"/>
        <line x1="10" y1="70" x2="90" y2="70" stroke="${color}" stroke-width="1.5" opacity="0.6"/>
        <line x1="10" y1="30" x2="10" y2="70" stroke="${color}" stroke-width="1" stroke-dasharray="3 2" opacity="0.4"/>
        <line x1="90" y1="30" x2="90" y2="70" stroke="${color}" stroke-width="1" stroke-dasharray="3 2" opacity="0.4"/>`;

    case 'line:egypt':
      return `<line x1="15" y1="50" x2="85" y2="50" stroke="${color}" stroke-width="2"/>
        <line x1="50" y1="20" x2="50" y2="80" stroke="${color}" stroke-width="2"/>
        <rect x="46" y="46" width="8" height="8" fill="none" stroke="${color}" stroke-width="1"/>`;

    case 'line:greece':
      return `<line x1="10" y1="50" x2="90" y2="50" stroke="${color}" stroke-width="2"/>
        <circle cx="10" cy="50" r="2" fill="${color}"/>
        <circle cx="90" cy="50" r="2" fill="${color}"/>
        <line x1="10" y1="50" x2="90" y2="50" stroke="${color}" stroke-width="0.5" stroke-dasharray="2 8" opacity="0.4"/>
        <path d="M 85,45 L 90,50 L 85,55" fill="none" stroke="${color}" stroke-width="1.5"/>
        <path d="M 15,45 L 10,50 L 15,55" fill="none" stroke="${color}" stroke-width="1.5"/>`;

    case 'line:islamic': {
      const weave: string[] = [];
      for (let i = 0; i < 5; i++) {
        const y = 15 + i * 17;
        weave.push(`<line x1="10" y1="${y}" x2="90" y2="${y}" stroke="${color}" stroke-width="1.5" opacity="${0.4 + i * 0.15}"/>`);
      }
      weave.push(`<line x1="20" y1="10" x2="80" y2="90" stroke="${color}" stroke-width="1.5" opacity="0.6"/>`);
      weave.push(`<line x1="80" y1="10" x2="20" y2="90" stroke="${color}" stroke-width="1.5" opacity="0.6"/>`);
      return weave.join('\n');
    }

    case 'line:gothic':
      return `<line x1="25" y1="85" x2="50" y2="15" stroke="${color}" stroke-width="2"/>
        <line x1="75" y1="85" x2="50" y2="15" stroke="${color}" stroke-width="2"/>
        <line x1="25" y1="85" x2="75" y2="85" stroke="${color}" stroke-width="1"/>
        <path d="M 30,40 L 50,15 L 70,40" fill="none" stroke="${color}" stroke-width="1" opacity="0.4" stroke-dasharray="3 2"/>`;

    case 'line:modern':
      return `<line x1="10" y1="50" x2="90" y2="50" stroke="${color}" stroke-width="2"/>
        <line x1="80" y1="50" x2="90" y2="50" stroke="red" stroke-width="3"/>
        <circle cx="10" cy="50" r="3" fill="${color}" opacity="0.5"/>
        <circle cx="90" cy="50" r="3" fill="red" opacity="0.8"/>`;

    case 'point:nature': {
      const stars: string[] = [];
      const positions = [[50, 30], [25, 50], [75, 50], [35, 70], [65, 70], [50, 50], [40, 35], [60, 35]];
      positions.forEach(([x, y], i) => {
        const r = 1 + Math.random() * 2;
        stars.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${0.4 + i * 0.08}"/>`);
      });
      return stars.join('\n');
    }

    case 'point:mesopotamia':
      return `<circle cx="50" cy="50" r="5" fill="${color}"/>
        <circle cx="30" cy="40" r="3" fill="${color}" opacity="0.7"/>
        <circle cx="70" cy="40" r="3" fill="${color}" opacity="0.7"/>
        <circle cx="30" cy="65" r="3" fill="${color}" opacity="0.7"/>
        <circle cx="70" cy="65" r="3" fill="${color}" opacity="0.7"/>
        <text x="50" y="90" text-anchor="middle" fill="${color}" font-size="7" font-family="serif">𒁹 𒁹 𒁹</text>`;

    case 'point:egypt':
      return `<circle cx="50" cy="30" r="4" fill="${color}"/>
        <line x1="50" y1="34" x2="50" y2="85" stroke="${color}" stroke-width="1" stroke-dasharray="3 2" opacity="0.5"/>
        <polygon points="50,15 20,85 80,85" fill="none" stroke="${color}" stroke-width="1" opacity="0.3"/>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif">apex</text>`;

    case 'point:greece':
      return `<circle cx="50" cy="50" r="3" fill="${color}"/>
        <circle cx="50" cy="50" r="0.5" fill="${color}"/>
        <text x="50" y="70" text-anchor="middle" fill="${color}" font-size="6" font-family="serif">"no part"</text>`;

    case 'point:islamic': {
      const pts: string[] = [];
      pts.push(`<circle cx="50" cy="50" r="3" fill="${color}"/>`);
      for (let i = 0; i < 6; i++) {
        const a = (i * 60) * Math.PI / 180;
        const x = 50 + 30 * Math.cos(a);
        const y = 50 + 30 * Math.sin(a);
        pts.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="${color}" opacity="0.6"/>`);
        pts.push(`<line x1="50" y1="50" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-width="0.5" opacity="0.3"/>`);
      }
      return pts.join('\n');
    }

    case 'point:gothic':
      return `<circle cx="50" cy="50" r="4" fill="${color}"/>
        <path d="M 20,80 A 40 40 0 0 1 50,20" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.5"/>
        <path d="M 80,80 A 40 40 0 0 0 50,20" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.5"/>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="6" font-family="serif">keystone</text>`;

    case 'point:modern': {
      const nodes: string[] = [];
      const pos = [[30, 30], [70, 30], [50, 50], [25, 70], [75, 70]];
      pos.forEach(([x, y]) => {
        nodes.push(`<circle cx="${x}" cy="${y}" r="3" fill="${color}"/>`);
      });
      const edges = [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4]];
      edges.forEach(([a, b]) => {
        nodes.push(`<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" stroke="${color}" stroke-width="1" opacity="0.5"/>`);
      });
      return nodes.join('\n');
    }

    case 'arch:nature':
      return `<path d="M 15,80 Q 50,10 85,80" fill="none" stroke="${color}" stroke-width="2"/>
        <line x1="15" y1="80" x2="85" y2="80" stroke="${color}" stroke-width="1" opacity="0.3"/>`;

    case 'arch:mesopotamia':
      return `<rect x="20" y="70" width="10" height="5" fill="none" stroke="${color}" stroke-width="1"/>
        <rect x="18" y="63" width="14" height="5" fill="none" stroke="${color}" stroke-width="1"/>
        <rect x="16" y="56" width="18" height="5" fill="none" stroke="${color}" stroke-width="1"/>
        <rect x="66" y="56" width="18" height="5" fill="none" stroke="${color}" stroke-width="1"/>
        <rect x="68" y="63" width="14" height="5" fill="none" stroke="${color}" stroke-width="1"/>
        <rect x="70" y="70" width="10" height="5" fill="none" stroke="${color}" stroke-width="1"/>
        <rect x="14" y="49" width="72" height="5" fill="none" stroke="${color}" stroke-width="1.5"/>
        <line x1="14" y1="80" x2="86" y2="80" stroke="${color}" stroke-width="1"/>`;

    case 'arch:egypt':
      return `<rect x="20" y="30" width="10" height="55" fill="none" stroke="${color}" stroke-width="1.5"/>
        <rect x="70" y="30" width="10" height="55" fill="none" stroke="${color}" stroke-width="1.5"/>
        <rect x="18" y="25" width="64" height="8" fill="none" stroke="${color}" stroke-width="2"/>
        <line x1="18" y1="85" x2="82" y2="85" stroke="${color}" stroke-width="1"/>`;

    case 'arch:greece':
      return `<path d="M 20,80 A 30 30 0 0 1 80,80" fill="none" stroke="${color}" stroke-width="2"/>
        <rect x="20" y="80" width="10" height="5" fill="none" stroke="${color}" stroke-width="1.5"/>
        <rect x="70" y="80" width="10" height="5" fill="none" stroke="${color}" stroke-width="1.5"/>
        <circle cx="50" cy="55" r="2" fill="${color}" opacity="0.5"/>
        <line x1="50" y1="55" x2="80" y2="80" stroke="${color}" stroke-width="0.8" stroke-dasharray="3 2" opacity="0.4"/>`;

    case 'arch:islamic':
      return `<path d="M 20,80 Q 35,15 50,30 Q 65,15 80,80" fill="none" stroke="${color}" stroke-width="2"/>
        <line x1="20" y1="80" x2="80" y2="80" stroke="${color}" stroke-width="1"/>
        <circle cx="50" cy="30" r="2" fill="${color}"/>`;

    case 'arch:gothic':
      return `<path d="M 20,80 Q 35,10 50,20" fill="none" stroke="${color}" stroke-width="2"/>
        <path d="M 80,80 Q 65,10 50,20" fill="none" stroke="${color}" stroke-width="2"/>
        <line x1="20" y1="80" x2="80" y2="80" stroke="${color}" stroke-width="1"/>
        <circle cx="50" cy="20" r="2" fill="${color}"/>
        <line x1="50" y1="20" x2="50" y2="80" stroke="${color}" stroke-width="0.8" stroke-dasharray="3 2" opacity="0.4"/>`;

    case 'arch:modern':
      return `<path d="M 20,85 Q 20,15 50,15 Q 80,15 80,85" fill="none" stroke="${color}" stroke-width="2"/>
        <line x1="20" y1="85" x2="80" y2="85" stroke="${color}" stroke-width="1"/>
        <text x="50" y="94" text-anchor="middle" fill="${color}" font-size="5" font-family="serif">catenary</text>`;

    default:
      return `<circle cx="50" cy="50" r="20" fill="none" stroke="${color}" stroke-width="2"/>`;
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
