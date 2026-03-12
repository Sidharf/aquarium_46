"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

const FILTER_ON_COLOR = "#94a3b8";
const FILTER_OFF_COLOR = "#64748b";

export function TankFilter() {
  const groupRef = useRef<THREE.Group>(null);
  const [on, setOn] = useState(true);
  const switchRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (switchRef.current) {
      switchRef.current.rotation.x = on ? 0 : 0.4;
    }
  });

  return (
    <group ref={groupRef} position={[-4, 7.2, 2]} rotation={[0, 0, 0]}>
      {/* Base / body (under water) */}
      <mesh position={[0, -0.5, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.5, 1.2, 16]} />
        <meshStandardMaterial
          color={on ? FILTER_ON_COLOR : FILTER_OFF_COLOR}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
      {/* Top part (above water) - switch area */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.4, 0.5, 16]} />
        <meshStandardMaterial
          color={on ? "#cbd5e1" : "#94a3b8"}
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>
      {/* Switch cap - clickable */}
      <mesh
        ref={switchRef}
        position={[0, 0.75, 0]}
        onClick={() => setOn((o) => !o)}
        castShadow
      >
        <cylinderGeometry args={[0.2, 0.22, 0.15, 16]} />
        <meshStandardMaterial
          color={on ? "#4ade80" : "#f87171"}
          metalness={0.3}
          roughness={0.6}
        />
      </mesh>
      <Html position={[0.6, 0.5, 0]} center>
        <span className="text-xs font-medium text-[#1F2933] bg-white/90 px-1.5 py-0.5 rounded shadow">
          {on ? "ON" : "OFF"}
        </span>
      </Html>
    </group>
  );
}
