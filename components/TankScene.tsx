"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Waterline } from "./features/Waterline";
import { TankFilter } from "./features/TankFilter";
import { BlueFish } from "./features/BlueFish";
import { OrangeFish } from "./features/OrangeFish";
import { Shipwreck } from "./features/Shipwreck";
import { Plant } from "./features/Plant";
import { Pebbles } from "./features/Pebbles";
import { TANK_CONFIG } from "@/data/mock";

function TankContent() {
  const { width, height, depth } = TANK_CONFIG;
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-3, 6, 3]} intensity={0.4} color="#7dd3fc" />
      {/* Tank glass - back and sides (simplified as planes) */}
      <group position={[0, height / 2, 0]}>
        <mesh position={[0, 0, -depth / 2 - 0.01]} receiveShadow>
          <planeGeometry args={[width + 0.2, height + 0.2]} />
          <meshPhysicalMaterial
            color="#e0f7fa"
            transparent
            opacity={0.15}
            roughness={0}
            metalness={0}
          />
        </mesh>
        <mesh position={[-width / 2 - 0.01, 0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[depth + 0.2, height + 0.2]} />
          <meshPhysicalMaterial
            color="#e0f7fa"
            transparent
            opacity={0.12}
            roughness={0}
            metalness={0}
          />
        </mesh>
        <mesh position={[width / 2 + 0.01, 0, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[depth + 0.2, height + 0.2]} />
          <meshPhysicalMaterial
            color="#e0f7fa"
            transparent
            opacity={0.12}
            roughness={0}
            metalness={0}
          />
        </mesh>
      </group>
      {/* Floor of tank */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[width + 0.2, depth + 0.2]} />
        <meshStandardMaterial color="#1e3a2f" roughness={0.9} metalness={0} />
      </mesh>
      <Waterline />
      <TankFilter />
      <BlueFish />
      <OrangeFish />
      <Shipwreck />
      <Plant />
      <Pebbles />
      <OrbitControls
        enablePan
        enableZoom
        minDistance={4}
        maxDistance={25}
        maxPolarAngle={Math.PI / 2 - 0.1}
      />
    </>
  );
}

export function TankScene() {
  return (
    <div className="w-full h-screen bg-[#0e7490]">
      <Canvas
        shadows
        camera={{ position: [8, 5, 8], fov: 50 }}
        gl={{ antialias: true, alpha: false }}
      >
        <TankContent />
      </Canvas>
    </div>
  );
}
