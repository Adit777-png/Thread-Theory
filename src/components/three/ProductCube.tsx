"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface ProductCubeProps {
  imageUrl: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  isHovered?: boolean;
}

export function ProductCube({
  imageUrl,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  isHovered = false,
}: ProductCubeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetRotY = useRef(rotation[1]);
  const texture = useLoader(THREE.TextureLoader, imageUrl);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    if (isHovered) {
      meshRef.current.rotation.y += delta * 2;
    } else {
      meshRef.current.rotation.y = rotation[1] + Math.sin(t * 0.5) * 0.15;
    }
    meshRef.current.position.y = position[1] + Math.sin(t * 0.7 + position[0]) * 0.1;
  });

  return (
    <RoundedBox
      ref={meshRef}
      args={[1.5, 2, 0.1]}
      radius={0.05}
      position={position}
      rotation={rotation as [number, number, number]}
    >
      <meshStandardMaterial
        map={texture}
        roughness={0.1}
        metalness={0.2}
      />
    </RoundedBox>
  );
}
