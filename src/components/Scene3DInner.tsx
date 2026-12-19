"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

interface SceneRigProps {
  isMobile: boolean;
  subtle: boolean;
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function createStarfield(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 4.2 + ((i * 7919) % 100) * 0.09;
    const theta = ((i * 1.6180339) % 1) * Math.PI * 2;
    const phi = Math.acos(2 * (((i * 0.6180339) % 1) - 0.5) + 0.001);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = (r * Math.sin(phi) * Math.sin(theta)) * 0.65;
    positions[i * 3 + 2] = (i / count - 0.5) * 18 - 2;
  }
  return positions;
}

function SceneRig({ isMobile, subtle, scrollRef, pointerRef }: SceneRigProps) {
  const coreRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const starsRef = useRef<THREE.Points>(null);
  const { camera } = useThree();

  const starPositions = useMemo(
    () => createStarfield(subtle ? 240 : isMobile ? 320 : 900),
    [isMobile, subtle]
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current; // 0..1 across document
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Camera transitions smoothly through 3D rooms as user scrolls
    const targetCamX =
      Math.sin(s * Math.PI * 1.5) * (subtle ? 0.6 : 1.35) + px * 0.45;
    const targetCamY = -s * (subtle ? 0.8 : 1.9) + py * 0.35;
    const targetCamZ = (subtle ? 7.2 : 5.4) - s * (subtle ? 1.8 : 4.6);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.055);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.055);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.055);
    camera.lookAt(0, -s * 0.6, -s * 2.5);

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * (0.24 + s * 0.35);
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        0.35 + py * 0.35 + s * 0.9,
        0.06
      );
      coreRef.current.position.x = isMobile ? 0 : 1.55 - s * 1.9;
      coreRef.current.position.y = isMobile ? 0.15 - s * 0.8 : 0.1 - s * 1.1;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.32;
      ringARef.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.15;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.24;
      ringBRef.current.rotation.y = 0.65 + Math.cos(t * 0.35) * 0.15;
    }

    if (starsRef.current) {
      starsRef.current.rotation.y = t * 0.02 + px * 0.08;
      starsRef.current.rotation.x = py * 0.05;
    }
  });

  return (
    <>
      <fog attach="fog" args={["#09090B", 4.5, 17]} />
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 4, 4]} intensity={2.2} color="#22D3EE" />
      <pointLight position={[-4, -3, 2]} intensity={1.1} color="#E2E8F0" />

      <Points ref={starsRef} positions={starPositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#67E8F9"
          size={isMobile ? 0.042 : 0.032}
          sizeAttenuation
          depthWrite={false}
          opacity={subtle ? 0.45 : 0.72}
        />
      </Points>

      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.45}>
        <group ref={coreRef} scale={isMobile ? 0.82 : 1.05}>
          {/* Glowing Wireframe BARMO Core */}
          <mesh>
            <icosahedronGeometry args={[1.25, 1]} />
            <meshBasicMaterial
              color="#22D3EE"
              wireframe
              transparent
              opacity={subtle ? 0.22 : 0.42}
            />
          </mesh>

          <mesh>
            <octahedronGeometry args={[0.72, 0]} />
            <meshStandardMaterial
              color="#0F172A"
              emissive="#06B6D4"
              emissiveIntensity={subtle ? 0.22 : 0.45}
              metalness={0.85}
              roughness={0.2}
              transparent
              opacity={subtle ? 0.45 : 0.78}
            />
          </mesh>

          <mesh ref={ringARef}>
            <torusGeometry args={[1.72, 0.012, 16, 84]} />
            <meshBasicMaterial
              color="#22D3EE"
              transparent
              opacity={subtle ? 0.2 : 0.45}
            />
          </mesh>

          <mesh ref={ringBRef}>
            <torusGeometry args={[2.05, 0.008, 12, 84]} />
            <meshBasicMaterial
              color="#E2E8F0"
              transparent
              opacity={subtle ? 0.14 : 0.26}
            />
          </mesh>
        </group>
      </Float>
    </>
  );
}

export default function Scene3DInner({ subtle = false }: { subtle?: boolean }) {
  const scrollRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const isMobileRef = useRef(false);

  if (typeof window !== "undefined") {
    isMobileRef.current = window.innerWidth < 768;
  }

  useEffect(() => {
    const updateScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / max));
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      pointerRef.current.x = (t.clientX / window.innerWidth - 0.5) * 1.4;
      pointerRef.current.y = -(t.clientY / window.innerHeight - 0.5) * 1.4;
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (typeof e.gamma === "number" && typeof e.beta === "number") {
        pointerRef.current.x = Math.max(-1, Math.min(1, e.gamma / 35));
        pointerRef.current.y = Math.max(-1, Math.min(1, (e.beta - 35) / 35));
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("deviceorientation", onOrientation, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, []);

  const isMobile = isMobileRef.current;

  return (
    <Canvas
      dpr={[1, isMobile ? 1.5 : 2]}
      camera={{ position: [0, 0.1, subtle ? 7.2 : 5.4], fov: 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <SceneRig
        isMobile={isMobile}
        subtle={subtle}
        scrollRef={scrollRef}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
