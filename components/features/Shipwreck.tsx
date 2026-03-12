"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { SHIPWRECK_LABEL } from "@/data/mock";

export function Shipwreck() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[-3.5, 0.8, -1.5]} rotation={[0, 0.3, 0.05]}>
      {/* Hull - broken boat shape */}
      <mesh position={[0, 0.3, 0]} rotation={[0, 0, 0.1]} castShadow>
        <boxGeometry args={[1.4, 0.35, 0.5]} />
        <meshStandardMaterial
          color="#8b7355"
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[-0.3, 0.5, 0]} rotation={[0, 0, -0.2]} castShadow>
        <boxGeometry args={[0.8, 0.2, 0.4]} />
        <meshStandardMaterial color="#6b5344" roughness={0.85} metalness={0.15} />
      </mesh>
      {/* Mast broken */}
      <mesh position={[0.4, 0.6, 0]} rotation={[0.4, 0, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.05, 0.6, 8]} />
        <meshStandardMaterial color="#5c4a3d" roughness={0.9} />
      </mesh>
      {/* Label "seabench" on side */}
      <Html position={[0, 0.35, 0.26]} center transform>
        <span
          className="text-[0.35rem] font-bold tracking-tight text-black bg-amber-100/90 px-1 py-0.5 rounded"
          style={{ fontFamily: "var(--font-inter), sans-serif" }}
        >
          {SHIPWRECK_LABEL}
        </span>
      </Html>
    </group>
  );
}
