"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PLANT } from "@/data/mock";

export function Plant() {
  const groupRef = useRef<THREE.Group>(null);
  const swingRef = useRef(0);
  const velRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, z: 0 });

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    if (dragging) return;

    // Elastic swing after release: decay toward 0
    velRef.current *= 0.98;
    swingRef.current += velRef.current * delta;
    swingRef.current *= 0.99;

    const sway = Math.sin(t * 2) * PLANT.swayAmount + swingRef.current;
    groupRef.current.rotation.z = sway;
    groupRef.current.rotation.x = Math.sin(t * 1.5) * 0.03;
  });

  return (
    <group
      ref={groupRef}
      position={[3.8, 0.6, 1.8]}
      onPointerDown={(e) => {
        e.stopPropagation();
        setDragging(true);
        dragStart.current = { x: e.point.x, z: e.point.z };
      }}
      onPointerUp={(e) => {
        if (!dragging) return;
        setDragging(false);
        const dx = e.point.x - dragStart.current.x;
        const dz = e.point.z - dragStart.current.z;
        velRef.current = -(dx + dz) * 2;
      }}
      onPointerLeave={() => setDragging(false)}
    >
      {/* Stem */}
      <mesh position={[0, PLANT.stemHeight / 2, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.12, PLANT.stemHeight, 10]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.8} metalness={0} />
      </mesh>
      {/* Leaves */}
      {Array.from({ length: PLANT.leafCount }).map((_, i) => {
        const angle = (i / PLANT.leafCount) * Math.PI * 2 + i * 0.5;
        const y = 0.3 + (i / PLANT.leafCount) * PLANT.stemHeight * 0.8;
        const r = 0.15 + (i % 3) * 0.05;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, y, Math.sin(angle) * r]}
            rotation={[0, angle, 0.4]}
            castShadow
          >
            <boxGeometry args={[0.25, 0.08, 0.15]} />
            <meshStandardMaterial color="#228b22" roughness={0.7} metalness={0} />
          </mesh>
        );
      })}
    </group>
  );
}
