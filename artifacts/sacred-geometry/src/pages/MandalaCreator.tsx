import React, { useState, useRef, useMemo, useCallback } from 'react';
import { NavBar } from '@/components/NavBar';
import { ExportButton } from '@/components/ExportButton';
import { Slider } from '@/components/ui/slider';
import { Plus, Trash2, Circle, Star, Pentagon } from 'lucide-react';

const PALETTES = {
  islamic: { name: 'Islamic', colors: ['#1a8a5c', '#2dc48d', '#0f5f3e', '#a0e4c7', '#145a3a'] },
  persian: { name: 'Persian', colors: ['#3b5cb8', '#5d80e0', '#1e3a7a', '#8fa8f0', '#2a4d9e'] },
  greek: { name: 'Hellenic', colors: ['#c4912a', '#e6b84d', '#8a6a1e', '#f0d080', '#a07b24'] },
  mesopotamian: { name: 'Mesopotamian', colors: ['#b83030', '#d45050', '#7a1e1e', '#e88080', '#9e2424'] },
};

type PaletteKey = keyof typeof PALETTES;
type SectorShapeType = 'circle' | 'polygon' | 'star';

interface SectorShape {
  id: string;
  type: SectorShapeType;
  distance: number;
  angle: number;
  size: number;
  sides: number;
  rotation: number;
  colorIndex: number;
  fill: boolean;
}

let nextShapeId = 1;

function generatePolygonPoints(sides: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const a = (i * 2 * Math.PI) / sides - Math.PI / 2;
    pts.push(`${r * Math.cos(a)},${r * Math.sin(a)}`);
  }
  return pts.join(' ');
}

function generateStarPoints(points: number, outerR: number): string {
  const innerR = outerR * 0.4;
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const a = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${r * Math.cos(a)},${r * Math.sin(a)}`);
  }
  return pts.join(' ');
}

export default function MandalaCreator() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [symmetry, setSymmetry] = useState(8);
  const [layerCount, setLayerCount] = useState(1);
  const [rotationOffset, setRotationOffset] = useState(0);
  const [mirrorSector, setMirrorSector] = useState(true);
  const [palette, setPalette] = useState<PaletteKey>('islamic');
  const [sectorShapes, setSectorShapes] = useState<SectorShape[]>([]);
  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null);
  const [activeShapeType, setActiveShapeType] = useState<SectorShapeType>('circle');
  const [showGuides, setShowGuides] = useState(true);

  const colors = PALETTES[palette].colors;
  const cx = 300, cy = 300;
  const maxR = 250;
  const sectorAngle = (2 * Math.PI) / symmetry;

  const selectedShape = sectorShapes.find(s => s.id === selectedShapeId);

  const addSectorShape = useCallback(() => {
    const id = `ms-${nextShapeId++}`;
    const newShape: SectorShape = {
      id,
      type: activeShapeType,
      distance: 100 + Math.random() * 80,
      angle: sectorAngle * (0.2 + Math.random() * 0.6),
      size: 12,
      sides: 6,
      rotation: 0,
      colorIndex: Math.floor(Math.random() * colors.length),
      fill: false,
    };
    setSectorShapes(prev => [...prev, newShape]);
    setSelectedShapeId(id);
  }, [activeShapeType, sectorAngle, colors.length]);

  const updateSectorShape = useCallback((id: string, updates: Partial<SectorShape>) => {
    setSectorShapes(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  const deleteSectorShape = useCallback((id: string) => {
    setSectorShapes(prev => prev.filter(s => s.id !== id));
    if (selectedShapeId === id) setSelectedShapeId(null);
  }, [selectedShapeId]);

  const renderSingleShape = (shape: SectorShape, color: string, key: string, px: number, py: number) => {
    const fillColor = shape.fill ? color : 'none';
    const transform = `translate(${px}, ${py}) rotate(${shape.rotation})`;

    if (shape.type === 'circle') {
      return <circle key={key} cx={0} cy={0} r={shape.size} fill={fillColor} stroke={color} strokeWidth={1.5} transform={transform} />;
    } else if (shape.type === 'polygon') {
      return <polygon key={key} points={generatePolygonPoints(shape.sides, shape.size)} fill={fillColor} stroke={color} strokeWidth={1.5} transform={transform} />;
    } else if (shape.type === 'star') {
      return <polygon key={key} points={generateStarPoints(shape.sides, shape.size)} fill={fillColor} stroke={color} strokeWidth={1.5} transform={transform} />;
    }
    return null;
  };

  const mandalaElements = useMemo(() => {
    const elements: React.ReactNode[] = [];

    if (showGuides) {
      for (let i = 0; i < symmetry; i++) {
        const angle = i * sectorAngle;
        const ex = cx + maxR * Math.cos(angle);
        const ey = cy + maxR * Math.sin(angle);
        elements.push(
          <line key={`guide-${i}`} x1={cx} y1={cy} x2={ex} y2={ey} stroke="hsl(43, 74%, 49%)" strokeWidth={0.5} opacity={0.15} />
        );
      }
      elements.push(
        <circle key="guide-outer" cx={cx} cy={cy} r={maxR} fill="none" stroke="hsl(43, 74%, 49%)" strokeWidth={0.5} opacity={0.15} />
      );
      for (let ring = 1; ring <= 3; ring++) {
        elements.push(
          <circle key={`guide-ring-${ring}`} cx={cx} cy={cy} r={(maxR / 4) * ring} fill="none" stroke="hsl(43, 74%, 49%)" strokeWidth={0.3} opacity={0.1} strokeDasharray="4 4" />
        );
      }

      const sectorHighlightPath = `M ${cx} ${cy} L ${cx + maxR} ${cy} A ${maxR} ${maxR} 0 0 1 ${cx + maxR * Math.cos(sectorAngle)} ${cy + maxR * Math.sin(sectorAngle)} Z`;
      elements.push(
        <path key="sector-highlight" d={sectorHighlightPath} fill="hsl(43, 74%, 49%)" opacity={0.04} stroke="hsl(43, 74%, 49%)" strokeWidth={1} strokeOpacity={0.3} />
      );
    }

    for (let layer = 0; layer < layerCount; layer++) {
      const layerRotDeg = layer * rotationOffset;
      const layerRotRad = (layerRotDeg * Math.PI) / 180;
      const layerScale = layerCount > 1 ? 1 - layer * (0.3 / layerCount) : 1;

      for (const shape of sectorShapes) {
        const color = colors[(shape.colorIndex + layer) % colors.length];
        const scaledDistance = shape.distance * layerScale;
        const scaledSize = shape.size * layerScale;
        const layeredShape = { ...shape, size: scaledSize };

        for (let i = 0; i < symmetry; i++) {
          const foldAngle = i * sectorAngle + layerRotRad;

          const normalAngle = foldAngle + shape.angle;
          const px = cx + scaledDistance * Math.cos(normalAngle);
          const py = cy + scaledDistance * Math.sin(normalAngle);
          elements.push(renderSingleShape(layeredShape, color, `${shape.id}-L${layer}-fold-${i}`, px, py));

          if (mirrorSector) {
            const mirrorAngle = foldAngle + (sectorAngle - shape.angle);
            const mx = cx + scaledDistance * Math.cos(mirrorAngle);
            const my = cy + scaledDistance * Math.sin(mirrorAngle);
            elements.push(renderSingleShape(
              { ...layeredShape, rotation: -shape.rotation },
              color,
              `${shape.id}-L${layer}-mirror-${i}`,
              mx,
              my
            ));
          }
        }
      }
    }

    elements.push(
      <circle key="center-dot" cx={cx} cy={cy} r={4} fill={colors[0]} opacity={0.8} />
    );

    return elements;
  }, [symmetry, layerCount, rotationOffset, sectorShapes, mirrorSector, colors, showGuides, sectorAngle]);

  const shapeTools: { type: SectorShapeType; icon: typeof Circle; label: string }[] = [
    { type: 'circle', icon: Circle, label: 'Circle' },
    { type: 'polygon', icon: Pentagon, label: 'Polygon' },
    { type: 'star', icon: Star, label: 'Star' },
  ];

  return (
    <div className="min-h-screen bg-background pt-14">
      <NavBar />
      <div className="flex flex-col lg:flex-row h-[calc(100vh-3.5rem)]">
        <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative">
          <div className="absolute top-4 left-4 md:top-8 md:left-8 flex gap-2 z-10">
            <ExportButton svgRef={svgRef} filename="mandala" />
          </div>

          <div className="w-full max-w-[600px] aspect-square">
            <svg
              ref={svgRef}
              width="100%"
              height="100%"
              viewBox="0 0 600 600"
              className="rounded-2xl border border-primary/20 bg-background/80"
            >
              {mandalaElements}
            </svg>
          </div>
        </div>

        <div className="w-full lg:w-[360px] glass-panel border-l border-primary/20 overflow-y-auto p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-2xl font-display text-primary mb-2">Mandala Creator</h2>
            <p className="text-sm text-muted-foreground">Place shapes in one sector — they replicate automatically around the center with radial symmetry.</p>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Symmetry Folds</span>
              <span className="text-primary font-mono">{symmetry}</span>
            </div>
            <Slider min={3} max={24} step={1} value={[symmetry]} onValueChange={([v]) => setSymmetry(v)} />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Layer Count</span>
              <span className="text-primary font-mono">{layerCount}</span>
            </div>
            <Slider min={1} max={6} step={1} value={[layerCount]} onValueChange={([v]) => setLayerCount(v)} />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Rotation Offset per Layer</span>
              <span className="text-primary font-mono">{rotationOffset}°</span>
            </div>
            <Slider min={0} max={45} step={1} value={[rotationOffset]} onValueChange={([v]) => setRotationOffset(v)} />
          </div>

          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={mirrorSector} onChange={e => setMirrorSector(e.target.checked)} className="accent-primary" />
              <span className="text-muted-foreground">Mirror within each sector</span>
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={showGuides} onChange={e => setShowGuides(e.target.checked)} className="accent-primary" />
              <span className="text-muted-foreground">Show sector guides</span>
            </label>
          </div>

          <div>
            <span className="text-xs font-serif uppercase tracking-widest text-primary/80 mb-3 block">Color Palette</span>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(PALETTES) as PaletteKey[]).map(key => (
                <button
                  key={key}
                  onClick={() => setPalette(key)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                    palette === key
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'bg-white/5 text-muted-foreground hover:text-foreground border border-transparent'
                  }`}
                >
                  <div className="flex -space-x-1">
                    {PALETTES[key].colors.slice(0, 3).map((c, i) => (
                      <span key={i} className="w-3 h-3 rounded-full border border-black/30" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  {PALETTES[key].name}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-primary/10 pt-4">
            <h3 className="text-xs font-serif uppercase tracking-widest text-primary/80 mb-3">Sector Shapes</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {shapeTools.map(tool => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.type}
                    onClick={() => setActiveShapeType(tool.type)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all ${
                      activeShapeType === tool.type
                        ? 'bg-primary/20 text-primary border border-primary/30'
                        : 'bg-white/5 text-muted-foreground border border-transparent'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tool.label}
                  </button>
                );
              })}
            </div>
            <button
              onClick={addSectorShape}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25 transition-colors text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Place {activeShapeType.charAt(0).toUpperCase() + activeShapeType.slice(1)} in Sector
            </button>
          </div>

          {sectorShapes.length > 0 && (
            <div className="flex flex-col gap-1 max-h-32 overflow-y-auto">
              {sectorShapes.map(s => (
                <button
                  key={s.id}
                  onClick={() => setSelectedShapeId(s.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm text-left transition-colors ${
                    s.id === selectedShapeId ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[s.colorIndex % colors.length] }} />
                  <span className="capitalize">{s.type}</span>
                  <span className="text-xs text-muted-foreground ml-auto">×{mirrorSector ? symmetry * 2 : symmetry}</span>
                </button>
              ))}
            </div>
          )}

          {selectedShape && (
            <div className="flex flex-col gap-4 border-t border-primary/10 pt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-serif uppercase tracking-widest text-primary/80">Shape Properties</h3>
                <button
                  onClick={() => deleteSectorShape(selectedShape.id)}
                  className="p-1.5 rounded text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Distance from Center</span>
                  <span className="text-primary font-mono">{Math.round(selectedShape.distance)}</span>
                </div>
                <Slider min={10} max={maxR - 10} step={1} value={[selectedShape.distance]} onValueChange={([v]) => updateSectorShape(selectedShape.id, { distance: v })} />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Position in Sector</span>
                  <span className="text-primary font-mono">{(selectedShape.angle / sectorAngle * 100).toFixed(0)}%</span>
                </div>
                <Slider min={0.02} max={sectorAngle - 0.02} step={0.01} value={[selectedShape.angle]} onValueChange={([v]) => updateSectorShape(selectedShape.id, { angle: v })} />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Size</span>
                  <span className="text-primary font-mono">{Math.round(selectedShape.size)}</span>
                </div>
                <Slider min={3} max={50} step={1} value={[selectedShape.size]} onValueChange={([v]) => updateSectorShape(selectedShape.id, { size: v })} />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Rotation</span>
                  <span className="text-primary font-mono">{Math.round(selectedShape.rotation)}°</span>
                </div>
                <Slider min={0} max={360} step={1} value={[selectedShape.rotation]} onValueChange={([v]) => updateSectorShape(selectedShape.id, { rotation: v })} />
              </div>

              {(selectedShape.type === 'polygon' || selectedShape.type === 'star') && (
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{selectedShape.type === 'star' ? 'Points' : 'Sides'}</span>
                    <span className="text-primary font-mono">{selectedShape.sides}</span>
                  </div>
                  <Slider min={3} max={16} step={1} value={[selectedShape.sides]} onValueChange={([v]) => updateSectorShape(selectedShape.id, { sides: v })} />
                </div>
              )}

              <div>
                <span className="text-sm text-muted-foreground block mb-2">Color</span>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => updateSectorShape(selectedShape.id, { colorIndex: i })}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${
                        selectedShape.colorIndex === i ? 'border-white scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedShape.fill}
                  onChange={e => updateSectorShape(selectedShape.id, { fill: e.target.checked })}
                  className="accent-primary"
                />
                <span className="text-muted-foreground">Fill shape</span>
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
