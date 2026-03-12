"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ORANGE_FISH } from "@/data/mock";

export function OrangeFish() {
  const groupRef = useRef<THREE.Group>(null);
  const target = useRef(new THREE.Vector3(3.5, 1.2, 1.5));

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    target.current.x = 3 + Math.sin(t * 0.4) * 1.2;
    target.current.y = 1 + Math.cos(t * 0.35) * 0.5;
    target.current.z = 1 + Math.sin(t * 0.3) * 1;
    groupRef.current.position.lerp(target.current, ORANGE_FISH.speed * delta);
    groupRef.current.lookAt(
      target.current.x + 0.3,
      target.current.y,
      target.current.z
    );
  });

  return (
    <group ref={groupRef} position={[3.5, 1.2, 1.5]}>
      {/* Body - orange */}
      <mesh castShadow>
        <sphereGeometry args={[0.28, 20, 20]} />
        <meshStandardMaterial
          color={ORANGE_FISH.colorBody}
          roughness={0.5}
          metalness={0}
        />
      </mesh>
      {/* White stripes */}
      <mesh position={[0.05, 0.1, 0]} rotation={[0, 0, 0.2]} castShadow>
        <boxGeometry args={[0.5, 0.06, 0.25]} />
        <meshStandardMaterial color={ORANGE_FISH.colorStripes} />
      </mesh>
      <mesh position={[0, -0.08, 0]} rotation={[0, 0, -0.15]} castShadow>
        <boxGeometry args={[0.45, 0.05, 0.24]} />
        <meshStandardMaterial color={ORANGE_FISH.colorStripes} />
      </mesh>
      <mesh position={[-0.05, 0.05, 0]} rotation={[0, 0, 0.1]} castShadow>
        <boxGeometry args={[0.35, 0.05, 0.22]} />
        <meshStandardMaterial color={ORANGE_FISH.colorStripes} />
      </mesh>
      {/* Tail */}
      <mesh position={[-0.32, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <coneGeometry args={[0.15, 0.3, 8]} />
        <meshStandardMaterial color={ORANGE_FISH.colorBody} roughness={0.5} />
      </mesh>
      {/* Eyes */}
      <mesh position={[0.2, 0.1, 0.18]} castShadow>
        <sphereGeometry args={[0.045, 10, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.2, 0.1, -0.18]} castShadow>
        <sphereGeometry args={[0.045, 10, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  );
}
