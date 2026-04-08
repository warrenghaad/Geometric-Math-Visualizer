import { useRef, useMemo, Component, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';
import type { FacePrimitive, FaceParams } from '@/lib/face-geometry';
import { buildFaceGeometry } from '@/lib/face-geometry';

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function PrimitiveGeometry({ type, segments }: { type: string; segments: number }) {
  switch (type) {
    case 'ellipsoid':
    case 'sphere':
      return <sphereGeometry args={[1, segments, segments]} />;
    case 'cylinder':
      return <cylinderGeometry args={[1, 1, 1, segments]} />;
    case 'cone':
      return <coneGeometry args={[1, 1, segments]} />;
    case 'torus':
      return <torusGeometry args={[0.5, 0.2, segments, segments]} />;
    case 'box':
      return <boxGeometry args={[1, 1, 1]} />;
    case 'disc':
      return <sphereGeometry args={[1, segments, Math.max(3, Math.round(segments / 2))]} />;
    case 'plane':
      return <planeGeometry args={[1, 1, segments, segments]} />;
    default:
      return <sphereGeometry args={[1, segments, segments]} />;
  }
}

function Primitive({ prim }: { prim: FacePrimitive }) {
  const emissiveColor = prim.emissive ? new THREE.Color(prim.emissive) : undefined;

  return (
    <mesh position={prim.position} rotation={prim.rotation} scale={prim.scale}>
      <PrimitiveGeometry type={prim.type} segments={prim.segments} />
      <meshStandardMaterial
        color={prim.color}
        wireframe={prim.wireframe}
        transparent={prim.opacity < 1}
        opacity={prim.opacity}
        roughness={prim.wireframe ? 1 : 0.6}
        metalness={prim.wireframe ? 0 : 0.1}
        emissive={emissiveColor}
        emissiveIntensity={prim.emissive ? (prim.wireframe ? 0.3 : 0.2) : 0}
      />
    </mesh>
  );
}

function HeadGroup({ params }: { params: FaceParams }) {
  const primitives = useMemo(() => buildFaceGeometry(params), [params]);

  return (
    <group>
      {primitives.map(prim => (
        <Primitive key={prim.id} prim={prim} />
      ))}
    </group>
  );
}

const WebGLFallback = (
  <div className="w-full h-full rounded-xl border border-white/10 bg-[hsl(222,47%,6%)] flex flex-col items-center justify-center gap-3 p-8 text-center">
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="opacity-40">
      <circle cx="24" cy="24" r="20" stroke="hsl(43,74%,49%)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="24" cy="24" r="10" stroke="hsl(43,74%,49%)" strokeWidth="1" />
      <line x1="24" y1="4" x2="24" y2="44" stroke="hsl(43,74%,49%)" strokeWidth="0.5" opacity="0.5" />
      <line x1="4" y1="24" x2="44" y2="24" stroke="hsl(43,74%,49%)" strokeWidth="0.5" opacity="0.5" />
    </svg>
    <p className="text-muted-foreground text-sm">3D view requires WebGL</p>
    <p className="text-muted-foreground/60 text-xs max-w-xs">
      Use the 2D blueprint on the right to preview your geometric portrait
    </p>
  </div>
);

function useWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return !!ctx;
  } catch {
    return false;
  }
}

export default function HeadScene({ params }: { params: FaceParams }) {
  const webglAvailable = useWebGLAvailable();

  if (!webglAvailable) {
    return (
      <div className="w-full h-full rounded-xl overflow-hidden border border-white/10 bg-[hsl(222,47%,6%)]">
        {WebGLFallback}
      </div>
    );
  }

  return (
    <div className="w-full h-full rounded-xl overflow-hidden border border-white/10 bg-[hsl(222,47%,6%)]">
      <WebGLErrorBoundary fallback={WebGLFallback}>
        <Canvas
          camera={{ position: [0, 0.2, 2.8], fov: 35 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
          onCreated={({ gl }) => {
            gl.setClearColor(new THREE.Color('hsl(222, 47%, 6%)'));
          }}
        >
          <color attach="background" args={['hsl(222, 47%, 6%)']} />

          <ambientLight intensity={0.3} color="hsl(220, 20%, 80%)" />
          <directionalLight
            position={[3, 4, 5]}
            intensity={1.2}
            color="hsl(43, 74%, 70%)"
            castShadow
          />
          <directionalLight
            position={[-2, 2, -3]}
            intensity={0.4}
            color="hsl(220, 60%, 70%)"
          />
          <pointLight
            position={[0, -1, 2]}
            intensity={0.3}
            color="hsl(43, 74%, 49%)"
          />

          <HeadGroup params={params} />

          <Grid
            args={[10, 10]}
            cellSize={0.2}
            cellThickness={0.5}
            cellColor="hsl(43, 74%, 49%)"
            sectionSize={1}
            sectionThickness={1}
            sectionColor="hsl(43, 74%, 30%)"
            fadeDistance={6}
            fadeStrength={1}
            position={[0, -1.5, 0]}
            infiniteGrid
          />

          <OrbitControls
            enablePan={false}
            minDistance={1.5}
            maxDistance={6}
            target={[0, 0, 0]}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
