"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Float } from "@react-three/drei";
import * as THREE from "three";

const ORBIT_STACK = [
  "Kotlin",
  "Android",
  "Next.js",
  "TypeScript",
  "Three.js",
  "Voice AI",
  "MediaPipe",
  "Supabase",
];

function OrbitGroup() {
  const groupRef = useRef<THREE.Group>(null);
  const isMobile =
    typeof window !== "undefined" ? window.innerWidth < 768 : false;

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
    }
  });

  const radius = isMobile ? 2.15 : 2.65;

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={1.8} color="#22D3EE" />
      <Float speed={1.5} floatIntensity={0.25} rotationIntensity={0.1}>
        <mesh>
          <octahedronGeometry args={[0.52, 0]} />
          <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.55} />
        </mesh>
      </Float>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.012, 12, 72]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.28} />
      </mesh>

      <group ref={groupRef}>
        {ORBIT_STACK.map((label, idx) => {
          const angle = (idx / ORBIT_STACK.length) * Math.PI * 2;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = Math.sin(angle * 2) * 0.38;

          return (
            <group key={label} position={[x, y, z]}>
              <mesh>
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshBasicMaterial color="#22D3EE" />
              </mesh>
              <Html center distanceFactor={8} style={{ pointerEvents: "none" }}>
                <span className="whitespace-nowrap rounded-full border border-cyan-400/35 bg-[#09090B]/90 px-2.5 py-1 text-[11px] font-medium text-slate-100 shadow-[0_4px_16px_rgba(0,0,0,0.65)] backdrop-blur-md">
                  {label}
                </span>
              </Html>
            </group>
          );
        })}
      </group>
    </>
  );
}

export default function OrbitTech3DInner() {
  const isMobile =
    typeof window !== "undefined" ? window.innerWidth < 768 : false;

  return (
    <Canvas
      dpr={[1, isMobile ? 1.5 : 2]}
      camera={{ position: [0, 1.35, isMobile ? 5.6 : 5.1], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
    >
      <OrbitGroup />
    </Canvas>
  );
}
