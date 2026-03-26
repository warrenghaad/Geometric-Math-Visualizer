import React, { useState, useRef, useCallback } from 'react';
import { NavBar } from '@/components/NavBar';
import { ExportButton } from '@/components/ExportButton';
import { Slider } from '@/components/ui/slider';
import { Circle, Pentagon, Minus, Star, RotateCw, Trash2, Plus } from 'lucide-react';

interface ShapeItem {
  id: string;
  type: 'circle' | 'polygon' | 'line' | 'arc' | 'star';
  x: number;
  y: number;
  size: number;
  rotation: number;
  color: string;
  opacity: number;
  sides?: number;
  starPoints?: number;
  innerRadius?: number;
  strokeWidth: number;
  fill: boolean;
}

const COLORS = [
  'hsl(43, 74%, 49%)',
  'hsl(180, 60%, 35%)',
  'hsl(215, 50%, 50%)',
  'hsl(0, 62%, 50%)',
  'hsl(280, 60%, 50%)',
  'hsl(120, 40%, 45%)',
  'hsl(30, 80%, 55%)',
  'hsl(200, 70%, 55%)',
];

let nextId = 1;

function generatePolygonPath(sides: number, size: number): string {
  const points: string[] = [];
  for (let i = 0; i < sides; i++) {
    const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
    points.push(`${size * Math.cos(angle)},${size * Math.sin(angle)}`);
  }
  return points.join(' ');
}

function generateStarPath(points: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${r * Math.cos(angle)},${r * Math.sin(angle)}`);
  }
  return pts.join(' ');
}

export default function ShapePlayground() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [shapes, setShapes] = useState<ShapeItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeShapeType, setActiveShapeType] = useState<ShapeItem['type']>('circle');
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const selected = shapes.find(s => s.id === selectedId);

  const addShape = useCallback(() => {
    const id = `shape-${nextId++}`;
    const newShape: ShapeItem = {
      id,
      type: activeShapeType,
      x: 300 + Math.random() * 200 - 100,
      y: 300 + Math.random() * 200 - 100,
      size: 50,
      rotation: 0,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      opacity: 1,
      sides: 6,
      starPoints: 5,
      innerRadius: 25,
      strokeWidth: 2,
      fill: false,
    };
    setShapes(prev => [...prev, newShape]);
    setSelectedId(id);
  }, [activeShapeType]);

  const updateShape = useCallback((id: string, updates: Partial<ShapeItem>) => {
    setShapes(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  const deleteShape = useCallback((id: string) => {
    setShapes(prev => prev.filter(s => s.id !== id));
    if (selectedId === id) setSelectedId(null);
  }, [selectedId]);

  const handleSvgClick = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const target = e.target as SVGElement;
    if (target.tagName === 'svg' || target.tagName === 'rect') {
      setSelectedId(null);
    }
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent, shapeId: string) => {
    e.stopPropagation();
    setSelectedId(shapeId);
    const svgRect = svgRef.current?.getBoundingClientRect();
    if (!svgRect) return;
    const shape = shapes.find(s => s.id === shapeId);
    if (!shape) return;
    const scaleX = 600 / svgRect.width;
    const scaleY = 600 / svgRect.height;
    setDragOffset({
      x: shape.x - (e.clientX - svgRect.left) * scaleX,
      y: shape.y - (e.clientY - svgRect.top) * scaleY,
    });
    setIsDragging(true);
  }, [shapes]);

  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDragging || !selectedId) return;
    const svgRect = svgRef.current?.getBoundingClientRect();
    if (!svgRect) return;
    const scaleX = 600 / svgRect.width;
    const scaleY = 600 / svgRect.height;
    const newX = (e.clientX - svgRect.left) * scaleX + dragOffset.x;
    const newY = (e.clientY - svgRect.top) * scaleY + dragOffset.y;
    updateShape(selectedId, { x: newX, y: newY });
  }, [isDragging, selectedId, dragOffset, updateShape]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const renderShape = (shape: ShapeItem) => {
    const fillColor = shape.fill ? shape.color : 'none';
    const strokeColor = shape.color;
    const isSelected = shape.id === selectedId;

    const groupProps = {
      key: shape.id,
      transform: `translate(${shape.x}, ${shape.y}) rotate(${shape.rotation})`,
      opacity: shape.opacity,
      onMouseDown: (e: React.MouseEvent) => handleMouseDown(e, shape.id),
      style: { cursor: 'move' } as React.CSSProperties,
    };

    const commonStroke = {
      stroke: strokeColor,
      strokeWidth: shape.strokeWidth,
      fill: fillColor,
    };

    return (
      <g {...groupProps}>
        {isSelected && (
          <circle cx={0} cy={0} r={shape.size + 10} fill="none" stroke="hsl(43, 74%, 49%)" strokeWidth={1} strokeDasharray="4 4" opacity={0.6} />
        )}
        {shape.type === 'circle' && (
          <circle cx={0} cy={0} r={shape.size} {...commonStroke} />
        )}
        {shape.type === 'polygon' && (
          <polygon points={generatePolygonPath(shape.sides || 6, shape.size)} {...commonStroke} />
        )}
        {shape.type === 'line' && (
          <line x1={-shape.size} y1={0} x2={shape.size} y2={0} stroke={strokeColor} strokeWidth={shape.strokeWidth} />
        )}
        {shape.type === 'arc' && (
          <path
            d={`M ${-shape.size} 0 A ${shape.size} ${shape.size} 0 0 1 ${shape.size} 0`}
            {...commonStroke}
          />
        )}
        {shape.type === 'star' && (
          <polygon points={generateStarPath(shape.starPoints || 5, shape.size, shape.innerRadius || shape.size * 0.4)} {...commonStroke} />
        )}
      </g>
    );
  };

  const shapeTools = [
    { type: 'circle' as const, icon: Circle, label: 'Circle' },
    { type: 'polygon' as const, icon: Pentagon, label: 'Polygon' },
    { type: 'line' as const, icon: Minus, label: 'Line' },
    { type: 'arc' as const, icon: RotateCw, label: 'Arc' },
    { type: 'star' as const, icon: Star, label: 'Star' },
  ];

  return (
    <div className="min-h-screen bg-background pt-14">
      <NavBar />
      <div className="flex flex-col lg:flex-row h-[calc(100vh-3.5rem)]">
        <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative">
          <div className="absolute top-4 left-4 md:top-8 md:left-8 flex gap-2 z-10">
            <ExportButton svgRef={svgRef} filename="shape-playground" />
          </div>

          <div className="w-full max-w-[600px] aspect-square">
            <svg
              ref={svgRef}
              width="100%"
              height="100%"
              viewBox="0 0 600 600"
              className="rounded-2xl border border-primary/20 bg-background/80"
              onClick={handleSvgClick}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="hsl(230, 30%, 15%)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="600" height="600" fill="url(#grid)" />
              {shapes.map(renderShape)}
            </svg>
          </div>
        </div>

        <div className="w-full lg:w-[360px] glass-panel border-l border-primary/20 overflow-y-auto p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-2xl font-display text-primary mb-2">Shape Playground</h2>
            <p className="text-sm text-muted-foreground">Add shapes to the canvas and customize their properties.</p>
          </div>

          <div>
            <h3 className="text-xs font-serif uppercase tracking-widest text-primary/80 mb-3">Shape Tools</h3>
            <div className="flex flex-wrap gap-2">
              {shapeTools.map(tool => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.type}
                    onClick={() => setActiveShapeType(tool.type)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                      activeShapeType === tool.type
                        ? 'bg-primary/20 text-primary border border-primary/30'
                        : 'bg-white/5 text-muted-foreground hover:text-foreground border border-transparent'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tool.label}
                  </button>
                );
              })}
            </div>
            <button
              onClick={addShape}
              className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25 transition-colors text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Add {activeShapeType.charAt(0).toUpperCase() + activeShapeType.slice(1)}
            </button>
          </div>

          {selected && (
            <div className="flex flex-col gap-4 border-t border-primary/10 pt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-serif uppercase tracking-widest text-primary/80">Properties</h3>
                <button
                  onClick={() => deleteShape(selected.id)}
                  className="p-1.5 rounded text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Size</span>
                  <span className="text-primary font-mono">{Math.round(selected.size)}</span>
                </div>
                <Slider
                  min={10} max={200} step={1}
                  value={[selected.size]}
                  onValueChange={([v]) => updateShape(selected.id, { size: v })}
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Rotation</span>
                  <span className="text-primary font-mono">{Math.round(selected.rotation)}°</span>
                </div>
                <Slider
                  min={0} max={360} step={1}
                  value={[selected.rotation]}
                  onValueChange={([v]) => updateShape(selected.id, { rotation: v })}
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Opacity</span>
                  <span className="text-primary font-mono">{selected.opacity.toFixed(2)}</span>
                </div>
                <Slider
                  min={0.05} max={1} step={0.05}
                  value={[selected.opacity]}
                  onValueChange={([v]) => updateShape(selected.id, { opacity: v })}
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Stroke Width</span>
                  <span className="text-primary font-mono">{selected.strokeWidth}</span>
                </div>
                <Slider
                  min={0.5} max={8} step={0.5}
                  value={[selected.strokeWidth]}
                  onValueChange={([v]) => updateShape(selected.id, { strokeWidth: v })}
                />
              </div>

              {selected.type === 'polygon' && (
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Sides</span>
                    <span className="text-primary font-mono">{selected.sides}</span>
                  </div>
                  <Slider
                    min={3} max={24} step={1}
                    value={[selected.sides || 6]}
                    onValueChange={([v]) => updateShape(selected.id, { sides: v })}
                  />
                </div>
              )}

              {selected.type === 'star' && (
                <>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Points</span>
                      <span className="text-primary font-mono">{selected.starPoints}</span>
                    </div>
                    <Slider
                      min={3} max={24} step={1}
                      value={[selected.starPoints || 5]}
                      onValueChange={([v]) => updateShape(selected.id, { starPoints: v })}
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Inner Radius</span>
                      <span className="text-primary font-mono">{Math.round(selected.innerRadius || 25)}</span>
                    </div>
                    <Slider
                      min={5} max={selected.size - 5} step={1}
                      value={[selected.innerRadius || 25]}
                      onValueChange={([v]) => updateShape(selected.id, { innerRadius: v })}
                    />
                  </div>
                </>
              )}

              <div>
                <span className="text-sm text-muted-foreground block mb-2">Color</span>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map(c => (
                    <button
                      key={c}
                      onClick={() => updateShape(selected.id, { color: c })}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${
                        selected.color === c ? 'border-white scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selected.fill}
                  onChange={e => updateShape(selected.id, { fill: e.target.checked })}
                  className="accent-primary"
                />
                <span className="text-muted-foreground">Fill shape</span>
              </label>
            </div>
          )}

          {shapes.length > 0 && (
            <div className="border-t border-primary/10 pt-4">
              <h3 className="text-xs font-serif uppercase tracking-widest text-primary/80 mb-3">Layers ({shapes.length})</h3>
              <div className="flex flex-col gap-1 max-h-40 overflow-y-auto">
                {[...shapes].reverse().map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedId(s.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm text-left transition-colors ${
                      s.id === selectedId ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="capitalize">{s.type}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
