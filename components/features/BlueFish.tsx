"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BLUE_FISH } from "@/data/mock";

export function BlueFish() {
  const groupRef = useRef<THREE.Group>(null);
  const [clickedAt, setClickedAt] = useState<number | null>(null);
  const clockRef = useRef(0);
  const target = useRef(new THREE.Vector3(2, 3, 0));

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    clockRef.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime;

    if (clickedAt !== null) {
      const elapsed = (state.clock.elapsedTime - clickedAt) * 1000;
      if (elapsed >= BLUE_FISH.wriggleDurationMs) {
        setClickedAt(null);
      } else {
        groupRef.current.rotation.z = Math.sin(t * 25) * 0.4;
        groupRef.current.scale.setScalar(1 + Math.sin(t * 20) * 0.05);
      }
    } else {
      groupRef.current.rotation.z *= 0.95;
      groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.05);
      target.current.x = 2 + Math.sin(t * 0.3) * 1.5;
      target.current.y = 3 + Math.cos(t * 0.2) * 0.8;
      target.current.z = Math.sin(t * 0.25) * 1.2;
      groupRef.current.position.lerp(target.current, BLUE_FISH.swimSpeed * delta);
      groupRef.current.lookAt(
        target.current.x + 0.5,
        target.current.y,
        target.current.z
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={[2, 3, 0]}
      onPointerDown={() => setClickedAt(clockRef.current)}
    >
      <group>
        {/* Body - dark blue */}
        <mesh castShadow>
          <sphereGeometry args={[0.35, 20, 20]} />
          <meshStandardMaterial
            color={BLUE_FISH.colorBody}
            roughness={0.4}
            metalness={0.1}
          />
        </mesh>
        {/* Fins - yellow */}
        <mesh position={[0.2, 0.15, 0]} rotation={[0, 0, -0.3]} castShadow>
          <coneGeometry args={[0.12, 0.25, 8]} />
          <meshStandardMaterial color={BLUE_FISH.colorFins} roughness={0.5} />
        </mesh>
        <mesh position={[0.2, -0.1, 0]} rotation={[0, 0, 0.2]} castShadow>
          <coneGeometry args={[0.1, 0.2, 8]} />
          <meshStandardMaterial color={BLUE_FISH.colorFins} roughness={0.5} />
        </mesh>
        {/* Tail - yellow */}
        <mesh position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <coneGeometry args={[0.2, 0.4, 8]} />
          <meshStandardMaterial color={BLUE_FISH.colorTail} roughness={0.5} />
        </mesh>
        {/* Eyes - wider when clicked */}
        <mesh position={[0.28, 0.12, 0.22]} castShadow>
          <sphereGeometry args={[clickedAt !== null ? 0.08 : 0.055, 12, 8]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[0.28, 0.12, -0.22]} castShadow>
          <sphereGeometry args={[clickedAt !== null ? 0.08 : 0.055, 12, 8]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      </group>
    </group>
  );
}
