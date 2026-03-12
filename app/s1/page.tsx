"use client";

import dynamic from "next/dynamic";

const TankScene = dynamic(() => import("@/components/TankScene").then((m) => ({ default: m.TankScene })), {
  ssr: false,
});

export default function S1Page() {
  return (
    <main className="h-screen w-full">
      <TankScene />
    </main>
  );
}
