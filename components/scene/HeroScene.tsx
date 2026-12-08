"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type * as THREE from "three";

function WeightlessCluster() {
  const groupRef = useRef<THREE.Group>(null);
  const mainMeshRef = useRef<THREE.Mesh>(null);
  const leftMeshRef = useRef<THREE.Mesh>(null);
  const rightMeshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x = Math.sin(t * 0.25) * 0.06;
    }
    if (mainMeshRef.current) {
      mainMeshRef.current.position.y = 0.1 + Math.sin(t * 1.0) * 0.14;
    }
    if (leftMeshRef.current) {
      leftMeshRef.current.position.y = 0.9 + Math.cos(t * 1.3) * 0.2;
      leftMeshRef.current.rotation.z += delta * 0.25;
    }
    if (rightMeshRef.current) {
      rightMeshRef.current.position.y = -0.8 + Math.sin(t * 1.1 + 1.1) * 0.16;
      rightMeshRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={mainMeshRef} position={[3.1, 0.25, -1.6]}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial
          color="#e07a47"
          wireframe
          transparent
          opacity={0.11}
        />
      </mesh>

      <mesh ref={leftMeshRef} position={[-3.15, 0.9, -1.2]}>
        <octahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial
          color="#f2efe9"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>

      <mesh ref={rightMeshRef} position={[3.0, -0.9, -1.0]}>
        <dodecahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color="#f2efe9"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 4, 4]} intensity={1.0} color="#e07a47" />
      <pointLight position={[-4, -2, 2]} intensity={0.6} color="#f2efe9" />
      <WeightlessCluster />
    </Canvas>
  );
}
