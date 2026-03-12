"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { PEBBLES } from "@/data/mock";

export function Pebbles() {
  const stones = useMemo(() => {
    return Array.from({ length: PEBBLES.count }, (_, i) => {
      const angle = (i / PEBBLES.count) * Math.PI * 2 + i * 0.7;
      const radius = 1.2 + (i % 5) * 0.25;
      const x = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.3;
      const z = Math.sin(angle) * radius * 0.6 + (Math.random() - 0.5) * 0.3;
      const s =
        PEBBLES.minRadius +
        Math.random() * (PEBBLES.maxRadius - PEBBLES.minRadius);
      const v = PEBBLES.colorVariance * (Math.random() - 0.5);
      const r = Math.min(1, 0.6 + v);
      const g = Math.min(1, 0.65 + v);
      const b = Math.min(1, 0.45 + v);
      return {
        id: i,
        x,
        z,
        scale: s,
        color: new THREE.Color(r, g, b),
        rotY: Math.random() * Math.PI * 2,
        rotZ: (Math.random() - 0.5) * 0.4,
      };
    });
  }, []);

  return (
    <group position={[0, 0.15, 0]}>
      {stones.map((s) => (
        <mesh
          key={s.id}
          position={[s.x, s.scale * 0.6, s.z]}
          rotation={[0, s.rotY, s.rotZ]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[s.scale, 10, 8]} />
          <meshStandardMaterial
            color={s.color}
            roughness={0.9}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}
