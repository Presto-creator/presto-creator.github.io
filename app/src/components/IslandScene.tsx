import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// A floating voxel island, generated from a height function: grass on top,
// earth below, a few trees and a little explorer. It turns slowly, leans
// toward the pointer and pauses when off screen.

const GRASS = new THREE.Color('#5be3a3');
const GRASS_2 = new THREE.Color('#38c088');
const DIRT = new THREE.Color('#7a4b8f');
const DIRT_2 = new THREE.Color('#563472');
const LEAF = new THREE.Color('#ff5d73');
const TRUNK = new THREE.Color('#3b2a55');

function useVoxels(R: number) {
  return useMemo(() => {
    const cubes: { p: [number, number, number]; c: THREE.Color }[] = [];
    for (let x = -R; x <= R; x++) {
      for (let z = -R; z <= R; z++) {
        const d = Math.hypot(x, z * 1.1);
        if (d > R + 0.3) continue;
        const h = Math.round(1.5 + Math.cos(x * 0.7) * 0.8 + Math.sin(z * 0.6 + 1) * 0.8 - d * 0.18);
        const top = Math.max(0, h);
        const depth = Math.round(1 + (R - d) * 0.9);
        for (let y = top - depth; y <= top; y++) {
          const isTop = y === top;
          cubes.push({
            p: [x, y, z],
            c: isTop ? ((x + z) % 2 ? GRASS : GRASS_2) : (x + y + z) % 2 ? DIRT : DIRT_2
          });
        }
      }
    }
    const trees: [number, number, number][] = [
      [-3, 0, -2],
      [3, 0, 1],
      [1, 0, -4],
      [-2, 0, 3]
    ];
    trees.forEach(([tx, , tz]) => {
      const base = cubes.filter(c => c.p[0] === tx && c.p[2] === tz).reduce((m, c) => Math.max(m, c.p[1]), 0);
      for (let y = 1; y <= 2; y++) cubes.push({ p: [tx, base + y, tz], c: TRUNK });
      for (let dx = -1; dx <= 1; dx++)
        for (let dz = -1; dz <= 1; dz++)
          for (let dy = 3; dy <= 4; dy++)
            if (!(dy === 4 && Math.abs(dx) + Math.abs(dz) === 2))
              cubes.push({ p: [tx + dx, base + dy, tz + dz], c: LEAF });
    });
    return cubes;
  }, [R]);
}

function Island({ small }: { small: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const hero = useRef<THREE.Group>(null);
  const cubes = useVoxels(small ? 5 : 6);
  const { pointer } = useThree();

  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    const d = new THREE.Object3D();
    cubes.forEach((c, i) => {
      d.position.set(...c.p);
      d.updateMatrix();
      m.setMatrixAt(i, d.matrix);
      m.setColorAt(i, c.c);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [cubes]);

  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (g) {
      g.rotation.y += dt * 0.12;
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.y * 0.15, 3, dt);
    }
    if (hero.current) hero.current.position.y = 3.5 + Math.abs(Math.sin(clock.elapsedTime * 3)) * 0.35;
  });

  return (
    <group ref={group} scale={0.34}>
      <instancedMesh ref={ref} args={[undefined, undefined, cubes.length]}>
        <boxGeometry args={[0.96, 0.96, 0.96]} />
        <meshStandardMaterial roughness={0.8} />
      </instancedMesh>
      <group ref={hero} position={[0, 3.5, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.7, 0.8, 0.5]} />
          <meshStandardMaterial color="#2f6bff" />
        </mesh>
        <mesh position={[0, 0.75, 0]}>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <meshStandardMaterial color="#ffd9b8" />
        </mesh>
        <mesh position={[0, 1.08, 0]}>
          <boxGeometry args={[0.64, 0.14, 0.64]} />
          <meshStandardMaterial color="#6b4423" />
        </mesh>
      </group>
    </group>
  );
}

function Clouds() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => g.current && (g.current.rotation.y -= dt * 0.05));
  return (
    <group ref={g}>
      {[
        [4, 2.4, -1],
        [-4.2, 1.6, 1.5],
        [1, 3, 4]
      ].map(([x, y, z], i) => (
        <Float key={i} speed={1.2} floatIntensity={0.6}>
          <group position={[x, y, z]}>
            {[0, 0.5, -0.5].map((o, k) => (
              <mesh key={k} position={[o, k === 0 ? 0.15 : 0, 0]}>
                <boxGeometry args={[0.7, 0.4, 0.5]} />
                <meshStandardMaterial color="#f3f0ff" transparent opacity={0.92} />
              </mesh>
            ))}
          </group>
        </Float>
      ))}
    </group>
  );
}

export default function IslandScene() {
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
        camera={{ position: [7.5, 6, 7.5], fov: 34 }}
        gl={{ alpha: true, antialias: true }}
      >
        <hemisphereLight args={['#c9c2ff', '#2a1f4d', 1.1]} />
        <directionalLight position={[5, 8, 3]} intensity={1.8} />
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.8}>
          <Island small={small} />
        </Float>
        <Clouds />
      </Canvas>
    </div>
  );
}
