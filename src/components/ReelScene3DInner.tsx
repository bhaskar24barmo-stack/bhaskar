"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function createEditorialParticles(count: number): Float32Array {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 3.2 + ((i * 6173) % 100) * 0.075;
    const theta = ((i * 1.6180339) % 1) * Math.PI * 2;
    const phi = Math.acos(2 * (((i * 0.6180339) % 1) - 0.5) + 0.001);
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
    pos[i * 3 + 2] = (i / count - 0.5) * 14 - 1.5;
  }
  return pos;
}

function EditorialRig({
  isMobile,
  scrollRef,
  pointerRef,
}: {
  isMobile: boolean;
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const redRingRef = useRef<THREE.Mesh>(null);
  const inkRingRef = useRef<THREE.Mesh>(null);
  const inkPointsRef = useRef<THREE.Points>(null);
  const redPointsRef = useRef<THREE.Points>(null);
  const { camera } = useThree();

  const inkPositions = useMemo(
    () => createEditorialParticles(isMobile ? 180 : 420),
    [isMobile]
  );
  const redPositions = useMemo(
    () => createEditorialParticles(isMobile ? 48 : 110),
    [isMobile]
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    const tx = Math.sin(s * Math.PI * 1.4) * 1.15 + px * 0.5;
    const ty = -s * 1.6 + py * 0.35;
    const tz = 6.2 - s * 3.4;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, tx, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, ty, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, tz, 0.06);
    camera.lookAt(0, -s * 0.5, -s * 1.8);

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (0.28 + s * 0.4);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.3 + py * 0.4 + s * 1.1,
        0.07
      );
      groupRef.current.position.x = isMobile ? 0 : Math.sin(s * Math.PI) * 1.6;
      groupRef.current.position.y = 0.2 - s * 0.9;
    }

    if (redRingRef.current) {
      redRingRef.current.rotation.z += delta * 0.4;
      redRingRef.current.rotation.x = 1.1 + Math.sin(t * 0.5) * 0.2;
    }
    if (inkRingRef.current) {
      inkRingRef.current.rotation.z -= delta * 0.3;
      inkRingRef.current.rotation.y = 0.7 + Math.cos(t * 0.4) * 0.2;
    }
    if (inkPointsRef.current) {
      inkPointsRef.current.rotation.y = t * 0.03 + px * 0.12;
      inkPointsRef.current.rotation.x = py * 0.08;
    }
    if (redPointsRef.current) {
      redPointsRef.current.rotation.y = -t * 0.045 + px * 0.16;
    }
  });

  return (
    <>
      <Points ref={inkPointsRef} positions={inkPositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#0A0A0A"
          size={isMobile ? 0.045 : 0.035}
          sizeAttenuation
          depthWrite={false}
          opacity={0.35}
        />
      </Points>

      <Points ref={redPointsRef} positions={redPositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#FF3B30"
          size={isMobile ? 0.065 : 0.052}
          sizeAttenuation
          depthWrite={false}
          opacity={0.62}
        />
      </Points>

      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
        <group ref={groupRef}>
          <mesh>
            <icosahedronGeometry args={[1.35, 1]} />
            <meshBasicMaterial color="#0A0A0A" wireframe transparent opacity={0.14} />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.78, 0]} />
            <meshBasicMaterial color="#FF3B30" wireframe transparent opacity={0.28} />
          </mesh>
          <mesh ref={redRingRef}>
            <torusGeometry args={[2.05, 0.014, 12, 72]} />
            <meshBasicMaterial color="#FF3B30" transparent opacity={0.34} />
          </mesh>
          <mesh ref={inkRingRef}>
            <torusGeometry args={[2.55, 0.01, 12, 72]} />
            <meshBasicMaterial color="#0A0A0A" transparent opacity={0.18} />
          </mesh>
        </group>
      </Float>
    </>
  );
}

export default function ReelScene3DInner() {
  const scrollRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const isMobileRef = useRef(false);

  useEffect(() => {
    isMobileRef.current = window.innerWidth < 768;

    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      scrollRef.current = Math.max(0, Math.min(1, window.scrollY / max));
    };
    const onPointer = (e: PointerEvent) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      };
    };
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      pointerRef.current = {
        x: Math.max(-1, Math.min(1, e.gamma / 30)),
        y: Math.max(-1, Math.min(1, (e.beta - 45) / 35)),
      };
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("deviceorientation", onOrient, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onOrient);
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <EditorialRig
        isMobile={isMobileRef.current}
        scrollRef={scrollRef}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
