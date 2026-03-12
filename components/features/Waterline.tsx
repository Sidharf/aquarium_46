"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WATERLINE } from "@/data/mock";

const W = 12;
const D = 6;

export function Waterline() {
  const meshRef = useRef<THREE.Mesh>(null);
  const baseY = useRef<Float32Array | null>(null);

  useFrame((state) => {
    if (!meshRef.current?.geometry) return;
    const pos = meshRef.current.geometry.attributes.position;
    if (!baseY.current) {
      baseY.current = new Float32Array(pos.count);
      for (let i = 0; i < pos.count; i++) baseY.current[i] = pos.getY(i);
    }
    const t = state.clock.elapsedTime * WATERLINE.waveFrequency;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const wave =
        Math.sin(x * 0.5 + t) * Math.cos(z * 0.5 + t * 0.7) * WATERLINE.waveAmplitude;
      pos.setY(i, baseY.current[i] + wave);
    }
    pos.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();
  });

  return (
    <group position={[0, 6.5, 0]}>
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[W + 1, D + 1, 24, 24]} />
        <meshPhysicalMaterial
          color="#7dd3fc"
          transparent
          opacity={0.85}
          roughness={0.1}
          metalness={0.05}
          transmission={0.6}
          thickness={0.2}
          ior={1.33}
        />
      </mesh>
      <Bubbles />
    </group>
  );
}

function Bubbles() {
  const ref = useRef<THREE.Group>(null);
  const bubbles = Array.from({ length: WATERLINE.bubbleCount }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * W * 0.8,
    z: (Math.random() - 0.5) * D * 0.8,
    scale: 0.03 + Math.random() * 0.04,
    speed: 0.3 + Math.random() * 0.4,
    offset: Math.random() * Math.PI * 2,
  }));

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.children.forEach((child, i) => {
      const b = bubbles[i];
      if (!b) return;
      const t = state.clock.elapsedTime * b.speed + b.offset;
      child.position.y = Math.sin(t) * 0.15;
    });
  });

  return (
    <group ref={ref}>
      {bubbles.map((b) => (
        <mesh key={b.id} position={[b.x, 0, b.z]} castShadow>
          <sphereGeometry args={[b.scale, 8, 6]} />
          <meshPhysicalMaterial
            color="#e0f7fa"
            transparent
            opacity={0.9}
            roughness={0}
            metalness={0}
          />
        </mesh>
      ))}
    </group>
  );
}
