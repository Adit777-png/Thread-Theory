"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import * as THREE from "three";

interface FloatingOrbProps {
  position?: [number, number, number];
  scale?: number;
  speed?: number;
  distort?: number;
  color?: string;
}

export function FloatingOrb({
  position = [0, 0, 0],
  scale = 1,
  speed = 1,
  distort = 0.4,
  color = "#8B6F61",
}: FloatingOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.position.y = position[1] + Math.sin(t * speed) * 0.3;
    meshRef.current.rotation.x = t * 0.1;
    meshRef.current.rotation.z = t * 0.05;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 20, 20]} />
      <MeshDistortMaterial
        color={color}
        distort={distort}
        speed={speed * 1.5}
        roughness={0.2}
        metalness={0.8}
        envMapIntensity={0.5}
      />
    </mesh>
  );
}
