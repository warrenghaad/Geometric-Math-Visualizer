export interface FaceProportions {
  headWidth: number;
  headHeight: number;
  eyeSpacing: number;
  eyeSize: number;
  noseLength: number;
  noseWidth: number;
  jawWidth: number;
  jawAngle: number;
  foreheadHeight: number;
  earSize: number;
  mouthWidth: number;
  chinProminence: number;
  neckWidth: number;
}

export interface FaceExpressions {
  browRaise: number;
  browFurrow: number;
  eyeOpenness: number;
  smile: number;
  mouthOpen: number;
  nostrilFlare: number;
}

export type FaceStyle = 'cubist' | 'minimal' | 'organic' | 'crystalline';

export interface FaceStyleParams {
  angularity: number;
  wireframe: boolean;
  opacity: number;
  accentColor: string;
  style: FaceStyle;
}

export interface FaceParams {
  proportions: FaceProportions;
  expressions: FaceExpressions;
  style: FaceStyleParams;
}

export type PrimitiveType =
  | 'ellipsoid'
  | 'sphere'
  | 'cylinder'
  | 'cone'
  | 'torus'
  | 'box'
  | 'plane'
  | 'disc';

export interface FacePrimitive {
  id: string;
  label: string;
  type: PrimitiveType;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  emissive?: string;
  opacity: number;
  wireframe: boolean;
  segments: number;
}

const DEFAULT_PROPORTIONS: FaceProportions = {
  headWidth: 0.5,
  headHeight: 0.5,
  eyeSpacing: 0.5,
  eyeSize: 0.5,
  noseLength: 0.5,
  noseWidth: 0.5,
  jawWidth: 0.5,
  jawAngle: 0.5,
  foreheadHeight: 0.5,
  earSize: 0.5,
  mouthWidth: 0.5,
  chinProminence: 0.5,
  neckWidth: 0.5,
};

const DEFAULT_EXPRESSIONS: FaceExpressions = {
  browRaise: 0.5,
  browFurrow: 0,
  eyeOpenness: 0.5,
  smile: 0.5,
  mouthOpen: 0,
  nostrilFlare: 0,
};

const DEFAULT_STYLE: FaceStyleParams = {
  angularity: 0.3,
  wireframe: false,
  opacity: 0.85,
  accentColor: 'hsl(43, 74%, 49%)',
  style: 'minimal',
};

export const DEFAULT_PARAMS: FaceParams = {
  proportions: DEFAULT_PROPORTIONS,
  expressions: DEFAULT_EXPRESSIONS,
  style: DEFAULT_STYLE,
};

export const PRESETS: Record<string, { label: string; proportions: Partial<FaceProportions> }> = {
  default: { label: 'Default', proportions: {} },
  broad: {
    label: 'Broad',
    proportions: { headWidth: 0.75, jawWidth: 0.7, eyeSpacing: 0.6, neckWidth: 0.65, foreheadHeight: 0.4, mouthWidth: 0.6 },
  },
  narrow: {
    label: 'Narrow',
    proportions: { headWidth: 0.3, jawWidth: 0.3, eyeSpacing: 0.4, neckWidth: 0.35, foreheadHeight: 0.55, chinProminence: 0.6, noseLength: 0.6 },
  },
  elongated: {
    label: 'Elongated',
    proportions: { headHeight: 0.75, foreheadHeight: 0.7, jawAngle: 0.3, chinProminence: 0.7, noseLength: 0.65, headWidth: 0.4, earSize: 0.4 },
  },
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function segmentsForStyle(style: FaceStyleParams): number {
  if (style.style === 'crystalline') return 4;
  if (style.style === 'cubist') return 6;
  if (style.style === 'minimal') return Math.round(lerp(6, 24, 1 - style.angularity));
  return Math.round(lerp(8, 32, 1 - style.angularity));
}

const SKIN_BASE = 'hsl(30, 20%, 55%)';
const SKIN_DARK = 'hsl(25, 15%, 40%)';

export function buildFaceGeometry(params: FaceParams): FacePrimitive[] {
  const { proportions: p, expressions: e, style: s } = params;
  const segs = segmentsForStyle(s);
  const wire = s.wireframe;
  const opa = s.opacity;
  const accent = s.accentColor;

  const hw = lerp(0.7, 1.1, p.headWidth);
  const hh = lerp(0.9, 1.4, p.headHeight);
  const headDepth = lerp(0.75, 1.0, p.headWidth);

  const prims: FacePrimitive[] = [];

  prims.push({
    id: 'cranium',
    label: 'Cranium',
    type: 'ellipsoid',
    position: [0, lerp(0.1, 0.3, p.foreheadHeight), 0],
    rotation: [0, 0, 0],
    scale: [hw, hh, headDepth],
    color: SKIN_BASE,
    emissive: wire ? accent : undefined,
    opacity: opa,
    wireframe: wire,
    segments: segs,
  });

  const jawW = lerp(0.5, 0.9, p.jawWidth);
  const jawH = lerp(0.25, 0.45, 0.5);
  const jawY = lerp(-0.7, -0.5, p.jawAngle);
  const chinExt = lerp(0, 0.15, p.chinProminence);

  prims.push({
    id: 'jaw',
    label: 'Jaw',
    type: 'ellipsoid',
    position: [0, jawY - chinExt, lerp(0, 0.05, p.chinProminence)],
    rotation: [0, 0, 0],
    scale: [jawW, jawH, headDepth * 0.7],
    color: SKIN_BASE,
    emissive: wire ? accent : undefined,
    opacity: opa,
    wireframe: wire,
    segments: segs,
  });

  const eyeY = lerp(0.05, 0.2, p.foreheadHeight);
  const eyeSpX = lerp(0.2, 0.5, p.eyeSpacing);
  const eyeR = lerp(0.08, 0.18, p.eyeSize);
  const browY = eyeY + lerp(0.12, 0.22, e.browRaise) - lerp(0, 0.08, e.browFurrow);
  const eyeScaleY = lerp(0.4, 1.0, e.eyeOpenness);

  for (const side of [-1, 1] as const) {
    const sx = side * eyeSpX;

    prims.push({
      id: `eye-socket-${side > 0 ? 'r' : 'l'}`,
      label: `Eye Socket ${side > 0 ? 'R' : 'L'}`,
      type: 'sphere',
      position: [sx, eyeY, headDepth * 0.55],
      rotation: [0, 0, 0],
      scale: [eyeR * 1.4, eyeR * 1.4 * eyeScaleY, eyeR * 0.8],
      color: SKIN_DARK,
      opacity: opa,
      wireframe: wire,
      segments: segs,
    });

    prims.push({
      id: `eyeball-${side > 0 ? 'r' : 'l'}`,
      label: `Eyeball ${side > 0 ? 'R' : 'L'}`,
      type: 'sphere',
      position: [sx, eyeY, headDepth * 0.6],
      rotation: [0, 0, 0],
      scale: [eyeR, eyeR * eyeScaleY, eyeR * 0.6],
      color: 'hsl(0, 0%, 95%)',
      opacity: Math.min(opa, 0.95),
      wireframe: wire,
      segments: segs,
    });

    prims.push({
      id: `pupil-${side > 0 ? 'r' : 'l'}`,
      label: `Pupil ${side > 0 ? 'R' : 'L'}`,
      type: 'sphere',
      position: [sx, eyeY, headDepth * 0.65],
      rotation: [0, 0, 0],
      scale: [eyeR * 0.4, eyeR * 0.4 * eyeScaleY, eyeR * 0.3],
      color: 'hsl(220, 30%, 20%)',
      opacity: 1,
      wireframe: wire,
      segments: segs,
    });

    prims.push({
      id: `brow-${side > 0 ? 'r' : 'l'}`,
      label: `Brow ${side > 0 ? 'R' : 'L'}`,
      type: 'cylinder',
      position: [sx, browY, headDepth * 0.55],
      rotation: [0, 0, side * lerp(0, 0.2, e.browFurrow)],
      scale: [eyeR * 1.6, 0.02, eyeR * 0.3],
      color: SKIN_DARK,
      emissive: accent,
      opacity: opa,
      wireframe: wire,
      segments: Math.max(4, segs),
    });

    const earS = lerp(0.1, 0.22, p.earSize);
    prims.push({
      id: `ear-${side > 0 ? 'r' : 'l'}`,
      label: `Ear ${side > 0 ? 'R' : 'L'}`,
      type: 'disc',
      position: [side * (hw + 0.02), eyeY - 0.1, 0],
      rotation: [0, side * Math.PI * 0.4, 0],
      scale: [earS, earS * 1.5, earS * 0.3],
      color: SKIN_BASE,
      opacity: opa,
      wireframe: wire,
      segments: segs,
    });
  }

  const noseL = lerp(0.12, 0.3, p.noseLength);
  const noseW = lerp(0.06, 0.16, p.noseWidth);
  const noseFlare = lerp(1, 1.4, e.nostrilFlare);

  prims.push({
    id: 'nose-bridge',
    label: 'Nose Bridge',
    type: 'cone',
    position: [0, eyeY - noseL * 0.5, headDepth * 0.65],
    rotation: [Math.PI * 0.05, 0, 0],
    scale: [noseW, noseL, noseW * 0.7],
    color: SKIN_BASE,
    emissive: wire ? accent : undefined,
    opacity: opa,
    wireframe: wire,
    segments: s.style === 'crystalline' ? 3 : Math.max(4, Math.round(segs * 0.6)),
  });

  prims.push({
    id: 'nose-tip',
    label: 'Nose Tip',
    type: 'sphere',
    position: [0, eyeY - noseL, headDepth * 0.72],
    rotation: [0, 0, 0],
    scale: [noseW * noseFlare, noseW * 0.6, noseW * 0.5],
    color: SKIN_BASE,
    opacity: opa,
    wireframe: wire,
    segments: segs,
  });

  const mouthY = eyeY - noseL - lerp(0.1, 0.18, 0.5);
  const mouthW = lerp(0.12, 0.35, p.mouthWidth);
  const smileAngle = lerp(-0.15, 0.15, e.smile);
  const mouthOpenH = lerp(0, 0.08, e.mouthOpen);

  prims.push({
    id: 'upper-lip',
    label: 'Upper Lip',
    type: 'cylinder',
    position: [0, mouthY + mouthOpenH * 0.5, headDepth * 0.6],
    rotation: [smileAngle, 0, 0],
    scale: [mouthW, 0.015, 0.04],
    color: 'hsl(0, 25%, 50%)',
    opacity: opa,
    wireframe: wire,
    segments: Math.max(4, segs),
  });

  prims.push({
    id: 'lower-lip',
    label: 'Lower Lip',
    type: 'cylinder',
    position: [0, mouthY - mouthOpenH * 0.5 - 0.03, headDepth * 0.58],
    rotation: [-smileAngle * 0.5, 0, 0],
    scale: [mouthW * 0.9, 0.02, 0.05],
    color: 'hsl(0, 20%, 45%)',
    opacity: opa,
    wireframe: wire,
    segments: Math.max(4, segs),
  });

  if (e.mouthOpen > 0.1) {
    prims.push({
      id: 'mouth-interior',
      label: 'Mouth Interior',
      type: 'ellipsoid',
      position: [0, mouthY, headDepth * 0.55],
      rotation: [0, 0, 0],
      scale: [mouthW * 0.7, mouthOpenH * 1.5, 0.04],
      color: 'hsl(0, 20%, 15%)',
      opacity: 1,
      wireframe: false,
      segments: segs,
    });
  }

  const neckW = lerp(0.2, 0.45, p.neckWidth);
  prims.push({
    id: 'neck',
    label: 'Neck',
    type: 'cylinder',
    position: [0, jawY - jawH - 0.15, -0.05],
    rotation: [0, 0, 0],
    scale: [neckW, 0.35, neckW * 0.8],
    color: SKIN_BASE,
    opacity: opa,
    wireframe: wire,
    segments: segs,
  });

  return prims;
}

export function applyPreset(presetId: string): FaceParams {
  const preset = PRESETS[presetId];
  if (!preset) return { ...DEFAULT_PARAMS };
  return {
    ...DEFAULT_PARAMS,
    proportions: { ...DEFAULT_PARAMS.proportions, ...preset.proportions },
  };
}
