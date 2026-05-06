"use client";

import { Canvas } from "@react-three/fiber";
import { Preload, Environment, PerformanceMonitor, AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import { FloatingOrb } from "./FloatingOrb";
import { ParticleField } from "./ParticleField";
import { Suspense, useState } from "react";

export function HeroCanvas() {
  const [dpr, setDpr] = useState(1);

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      dpr={dpr}
      style={{ background: "transparent" }}
    >
      <PerformanceMonitor
        onIncline={() => setDpr(Math.min(1.5, dpr + 0.1))}
        onDecline={() => setDpr(Math.max(0.7, dpr - 0.2))}
      />
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />

      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#FAF7F2" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#C4A882" />

        {/* Primary Orbs */}
        <FloatingOrb position={[-3.5, 0.5, -1]} scale={1.4} speed={0.6} distort={0.5} color="#8B6F61" />
        <FloatingOrb position={[3.5, -0.8, -2]} scale={1.1} speed={0.9} distort={0.3} color="#C4A882" />
        <FloatingOrb position={[1.5, 2.5, -3]} scale={0.7} speed={0.5} distort={0.6} color="#E8C5B5" />
        <FloatingOrb position={[-2, -2.5, -1]} scale={0.5} speed={1.2} distort={0.4} color="#A09080" />

        {/* New Additional Orbs for "Fuller" look */}
        <FloatingOrb position={[4, 3, -4]} scale={0.4} speed={0.4} distort={0.2} color="#8B6F61" />
        <FloatingOrb position={[-5, -1, -3]} scale={0.6} speed={0.7} distort={0.5} color="#C4A882" />
        <FloatingOrb position={[0, -4, -2]} scale={0.3} speed={1.5} distort={0.3} color="#FAF7F2" />
        <FloatingOrb position={[-1, 4, -5]} scale={0.8} speed={0.3} distort={0.7} color="#8B6F61" />

        <ParticleField count={150} />

        <Environment preset="city" />
        <Preload />
      </Suspense>
    </Canvas>
  );
}
