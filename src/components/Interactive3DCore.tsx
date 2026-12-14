"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Orbit, Sparkles, Waves } from "lucide-react";

type CoreMode = "core" | "helix" | "orbit";

const MODES: { id: CoreMode; label: string; icon: typeof Sparkles }[] = [
  { id: "core", label: "Neural Core", icon: Sparkles },
  { id: "helix", label: "Voice Helix", icon: Waves },
  { id: "orbit", label: "Orbit", icon: Orbit },
];

export function Interactive3DCore({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<CoreMode>("core");
  const pulseRef = useRef(0);
  const [mode, setMode] = useState<CoreMode>("core");
  const [webglError, setWebglError] = useState(false);

  const handleModeChange = (next: CoreMode) => {
    setMode(next);
    modeRef.current = next;
    pulseRef.current = 1;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const mobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.75 : 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Radial glow particle texture
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sCtx = sprite.getContext("2d");
    if (sCtx) {
      const g = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.35, "rgba(125,211,252,0.65)");
      g.addColorStop(1, "rgba(56,189,248,0)");
      sCtx.fillStyle = g;
      sCtx.fillRect(0, 0, 64, 64);
    }
    const pointTex = new THREE.CanvasTexture(sprite);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Neural Core Group
    const coreGroup = new THREE.Group();
    const icoGeo = new THREE.IcosahedronGeometry(1.55, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const outerMesh = new THREE.Mesh(icoGeo, wireMat);

    const innerGeo = new THREE.OctahedronGeometry(0.88, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);

    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.018, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.35;

    const ringGeo2 = new THREE.TorusGeometry(2.48, 0.014, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.4,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI * 0.42;
    ring2.rotation.x = -Math.PI * 0.25;

    // Core halo nodes
    const nodeCount = mobile ? 220 : 380;
    const nodePos = new Float32Array(nodeCount * 3);
    const nodeCol = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      const r = 1.85 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      nodePos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      nodePos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      nodePos[i * 3 + 2] = r * Math.cos(phi);
      const t = Math.random();
      nodeCol[i * 3] = 0.22 + 0.32 * t;
      nodeCol[i * 3 + 1] = 0.72 - 0.16 * t;
      nodeCol[i * 3 + 2] = 0.98;
    }
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodePos, 3));
    nodeGeo.setAttribute("color", new THREE.BufferAttribute(nodeCol, 3));
    const nodeMat = new THREE.PointsMaterial({
      size: mobile ? 0.11 : 0.095,
      map: pointTex,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);

    coreGroup.add(outerMesh, innerMesh, ring1, ring2, nodePoints);
    root.add(coreGroup);

    // 2. Voice Helix Group
    const helixGroup = new THREE.Group();
    const helixPerStrand = mobile ? 140 : 220;
    const helixTotal = 3 * helixPerStrand;
    const helixPos = new Float32Array(helixTotal * 3);
    const helixCol = new Float32Array(helixTotal * 3);
    const helixU = new Float32Array(helixTotal);
    const helixStrand = new Float32Array(helixTotal);
    for (let i = 0; i < helixTotal; i++) {
      const u = (i % helixPerStrand) / helixPerStrand;
      helixU[i] = u;
      helixStrand[i] = Math.floor(i / helixPerStrand);
      helixCol[i * 3] = 0.2 + 0.35 * u;
      helixCol[i * 3 + 1] = 0.78 - 0.22 * u;
      helixCol[i * 3 + 2] = 1;
    }
    const helixGeo = new THREE.BufferGeometry();
    helixGeo.setAttribute("position", new THREE.BufferAttribute(helixPos, 3));
    helixGeo.setAttribute("color", new THREE.BufferAttribute(helixCol, 3));
    const helixMat = new THREE.PointsMaterial({
      size: mobile ? 0.12 : 0.1,
      map: pointTex,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const helixPoints = new THREE.Points(helixGeo, helixMat);
    helixGroup.add(helixPoints);
    root.add(helixGroup);

    // 3. Orbit Gyroscope Group
    const orbitGroup = new THREE.Group();
    const gyroRings: THREE.Mesh[] = [];
    const radii = [1.1, 1.55, 2.0, 2.45];
    const palette = [0x38bdf8, 0x60a5fa, 0x818cf8, 0x22d3ee];
    radii.forEach((rad, idx) => {
      const g = new THREE.TorusGeometry(rad, 0.022, 12, 96);
      const m = new THREE.MeshBasicMaterial({
        color: palette[idx],
        transparent: true,
        opacity: 0.65,
      });
      const mesh = new THREE.Mesh(g, m);
      mesh.rotation.x = idx * 0.55;
      mesh.rotation.y = idx * 0.42;
      gyroRings.push(mesh);
      orbitGroup.add(mesh);
    });
    const centerOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.75,
      })
    );
    orbitGroup.add(centerOrb);
    root.add(orbitGroup);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth || 320;
      const h = parent.clientHeight || 320;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    // Pointer / touch drag inertia
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0.004;
    let velY = 0.006;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      pulseRef.current = 0.75;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.0055;
      velX = dy * 0.0055;
      root.rotation.y += velY;
      root.rotation.x += velX;
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", resize);

    let visible = true;
    const visObs = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    if (canvas.parentElement) visObs.observe(canvas.parentElement);

    const draw = (t: number) => {
      const activeMode = modeRef.current;
      coreGroup.visible = activeMode === "core";
      helixGroup.visible = activeMode === "helix";
      orbitGroup.visible = activeMode === "orbit";

      pulseRef.current *= 0.92;
      const scaleBoost = 1 + pulseRef.current * 0.14;
      root.scale.setScalar(scaleBoost);

      if (!dragging) {
        root.rotation.y += velY + 0.0045;
        root.rotation.x += velX;
        velX *= 0.94;
        velY *= 0.94;
      }

      if (activeMode === "core") {
        outerMesh.rotation.y = t * 0.25;
        outerMesh.rotation.z = t * 0.12;
        innerMesh.rotation.y = -t * 0.45;
        innerMesh.rotation.x = t * 0.3;
        ring1.rotation.z = t * 0.35;
        ring2.rotation.z = -t * 0.28;
        nodePoints.rotation.y = -t * 0.12;
      } else if (activeMode === "helix") {
        for (let i = 0; i < helixTotal; i++) {
          const u = helixU[i];
          const s = helixStrand[i];
          const ang = u * 13 + s * 2.094 + t * 1.3;
          const r = 1.2 + 0.45 * Math.sin(u * 8 + t * 1.4 + s);
          helixPos[i * 3] = Math.cos(ang) * r;
          helixPos[i * 3 + 1] = (u - 0.5) * 4.4;
          helixPos[i * 3 + 2] = Math.sin(ang) * r;
        }
        helixGeo.attributes.position.needsUpdate = true;
      } else {
        gyroRings.forEach((mesh, idx) => {
          mesh.rotation.x += 0.006 * (idx % 2 === 0 ? 1 : -1);
          mesh.rotation.y += 0.008 * (idx % 2 === 0 ? -1 : 1);
        });
        centerOrb.rotation.y = t * 0.6;
      }

      renderer.render(scene, camera);
    };

    let rafId = 0;
    if (reducedMotion) {
      draw(1);
    } else {
      const loop = (ms: number) => {
        rafId = requestAnimationFrame(loop);
        if (visible) draw(ms / 1000);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      visObs.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", resize);
      icoGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      helixGeo.dispose();
      helixMat.dispose();
      gyroRings.forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      centerOrb.geometry.dispose();
      (centerOrb.material as THREE.Material).dispose();
      pointTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-[#0A1120] via-[#070A12] to-[#05070C] shadow-[0_24px_80px_rgba(0,0,0,0.65)] ${
        compact ? "h-[280px] sm:h-[320px]" : "h-[330px] sm:h-[400px]"
      } ${className}`}
    >
      {/* Ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.16),rgba(129,140,248,0.06)_48%,transparent_75%)]"
      />

      {/* Top HUD */}
      <div className="pointer-events-none absolute left-4 right-4 top-3.5 z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-black/50 px-2.5 py-1 font-mono-label text-[10px] uppercase tracking-[0.16em] text-sky-300 backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" />
          Interactive 3D
        </span>
        <span className="font-mono-label text-[10px] uppercase tracking-widest text-slate-400">
          Drag or Tap
        </span>
      </div>

      {webglError ? (
        <div className="flex h-full items-center justify-center">
          <div className="h-36 w-36 rounded-full border border-sky-400/40 bg-gradient-to-tr from-sky-400/20 to-indigo-500/20 blur-[1px]" />
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D AI core visualization"
          className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
        />
      )}

      {/* Bottom 3D Mode Switcher */}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/12 bg-black/70 p-1 backdrop-blur-xl">
        {MODES.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleModeChange(m.id)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                active
                  ? "bg-sky-400 text-slate-950 shadow-[0_0_16px_rgba(56,189,248,0.45)]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Icon className="h-3 w-3" />
              {m.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
