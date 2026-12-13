import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Line, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// A processor on a circuit board, built from code. Traces leave the chip in
// right-angled runs and packets of light travel along them. The board leans
// toward the pointer, and the whole scene pauses when it scrolls out of view.

const ACC = new THREE.Color('#4de1ff');
type Path = THREE.Vector3[];

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function useTraces(count: number) {
  return useMemo(() => {
    const r = rand(7);
    const traces: Path[] = [];
    for (let i = 0; i < count; i++) {
      const side = i % 4;
      const along = (r() - 0.5) * 1.7;
      const out = new THREE.Vector3(
        ...(side === 0 ? [1, 0, along] : side === 1 ? [-1, 0, along] : side === 2 ? [along, 0, 1] : [along, 0, -1])
      );
      const dir = side === 0 ? [1, 0] : side === 1 ? [-1, 0] : side === 2 ? [0, 1] : [0, -1];
      const pts: Path = [out.clone().setY(0.02)];
      let x = out.x;
      let z = out.z;
      const legs = 2 + Math.floor(r() * 3);
      for (let k = 0; k < legs; k++) {
        const len = 0.6 + r() * 2.2;
        if (k % 2 === 0) {
          x += dir[0] * len;
          z += dir[1] * len;
        } else {
          const turn = (r() - 0.5) * 2.4;
          if (dir[0] !== 0) z += turn;
          else x += turn;
        }
        pts.push(new THREE.Vector3(x, 0.02, z));
      }
      traces.push(pts);
    }
    return traces;
  }, [count]);
}

function Packets({ traces }: { traces: Path[] }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const curves = useMemo(() => traces.map(t => new THREE.CatmullRomCurve3(t, false, 'catmullrom', 0)), [traces]);
  const offsets = useMemo(() => traces.map((_, i) => (i * 0.137) % 1), [traces]);

  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    curves.forEach((c, i) => {
      const t = (clock.elapsedTime * 0.22 + offsets[i]) % 1;
      dummy.position.copy(c.getPointAt(t));
      dummy.position.y = 0.05;
      const s = 0.6 + Math.sin(t * Math.PI) * 0.6;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, traces.length]}>
      <sphereGeometry args={[0.055, 12, 12]} />
      <meshBasicMaterial color={ACC} toneMapped={false} />
    </instancedMesh>
  );
}

function Pins() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const per = 9;
  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    const d = new THREE.Object3D();
    let n = 0;
    for (let side = 0; side < 4; side++) {
      for (let k = 0; k < per; k++) {
        const a = -0.8 + (1.6 * k) / (per - 1);
        const [x, z] = side === 0 ? [1.08, a] : side === 1 ? [-1.08, a] : side === 2 ? [a, 1.08] : [a, -1.08];
        d.position.set(x, 0.06, z);
        d.rotation.y = side < 2 ? 0 : Math.PI / 2;
        d.updateMatrix();
        m.setMatrixAt(n++, d.matrix);
      }
    }
    m.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, per * 4]}>
      <boxGeometry args={[0.22, 0.05, 0.07]} />
      <meshStandardMaterial color="#b9c4cc" metalness={0.9} roughness={0.3} />
    </instancedMesh>
  );
}

function Board({ small }: { small: boolean }) {
  const group = useRef<THREE.Group>(null);
  const traces = useTraces(small ? 26 : 44);
  const { pointer } = useThree();

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -0.15 + pointer.y * 0.18, 3, dt);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -pointer.x * 0.16, 3, dt);
    g.rotation.y += dt * 0.05;
  });

  return (
    <group ref={group} position={[0, -0.3, 0]}>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.02}>
        <circleGeometry args={[6, 64]} />
        <meshStandardMaterial color="#061017" roughness={0.9} transparent opacity={0.85} />
      </mesh>
      {traces.map((t, i) => (
        <Line key={i} points={t} color="#1a5b6c" lineWidth={1.4} transparent opacity={0.85} />
      ))}
      <Packets traces={traces} />
      <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.35} floatingRange={[0.02, 0.18]}>
        <RoundedBox args={[2, 0.24, 2]} radius={0.06} position={[0, 0.16, 0]}>
          <meshStandardMaterial color="#0d1116" metalness={0.6} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 0.285, 0]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[1.3, 1.3]} />
          <meshStandardMaterial color="#121923" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.29, 0]} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[0.36, 0.42, 48]} />
          <meshBasicMaterial color={ACC} toneMapped={false} />
        </mesh>
        <mesh position={[-0.48, 0.29, 0.48]} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[0.06, 20]} />
          <meshBasicMaterial color={ACC} toneMapped={false} />
        </mesh>
        <Pins />
      </Float>
    </group>
  );
}

export default function ChipScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const small = typeof window !== 'undefined' && window.innerWidth < 760;
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={visible && !still ? 'always' : 'demand'}
        dpr={[1, 1.75]}
        camera={{ position: small ? [0, 5.4, 6.4] : [0, 3.6, 5.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 6, 2]} intensity={1.6} />
        <pointLight position={[0, 1.5, 0]} intensity={6} distance={5} color={ACC} />
        <Board small={small} />
        <fog attach="fog" args={['#05070b', 6, 12]} />
      </Canvas>
    </div>
  );
}
