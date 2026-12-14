"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function Sculpture3D({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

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
      setFallback(true);
      return;
    }

    const mobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    // Studio IBL environment for crisp metallic and glass reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // Accent studio lighting (#4D8DFF blue + #8B5CF6 violet)
    const blueLight = new THREE.PointLight(0x4d8dff, 22, 18);
    blueLight.position.set(-3.4, 2.4, 4.2);

    const violetLight = new THREE.PointLight(0x8b5cf6, 20, 18);
    violetLight.position.set(3.6, -2.2, 3.8);

    const rimLight = new THREE.DirectionalLight(0xf5f7fa, 2.2);
    rimLight.position.set(0, 4, -4);

    scene.add(blueLight, violetLight, rimLight);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // 1. Primary Obsidian-Chrome Sculptural TorusKnot
    const knotGeo = new THREE.TorusKnotGeometry(
      1.28,
      0.34,
      mobile ? 128 : 220,
      mobile ? 24 : 36,
      2,
      3
    );
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x111521),
      metalness: 0.94,
      roughness: 0.13,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.72,
      iridescenceIOR: 1.35,
      envMapIntensity: 1.5,
    });
    const knotMesh = new THREE.Mesh(knotGeo, chromeMat);
    sculptureGroup.add(knotMesh);

    // 2. Frosted Glass Precision Halo Rings
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.032, 20, 128);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xdbeafe),
      metalness: 0.05,
      roughness: 0.08,
      transmission: 0.85,
      thickness: 0.6,
      ior: 1.48,
      transparent: true,
      opacity: 0.82,
      envMapIntensity: 1.4,
    });
    const ring1 = new THREE.Mesh(ringGeo1, glassMat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.14;

    const ringGeo2 = new THREE.TorusGeometry(2.45, 0.018, 16, 128);
    const ringMat2 = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xc4b5fd),
      metalness: 0.85,
      roughness: 0.18,
      transparent: true,
      opacity: 0.68,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.3;
    ring2.rotation.y = -Math.PI * 0.25;

    sculptureGroup.add(ring1, ring2);

    // 3. Minimal floating light-dust particles
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sCtx = sprite.getContext("2d");
    if (sCtx) {
      const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(245,247,250,1)");
      grad.addColorStop(0.35, "rgba(77,141,255,0.5)");
      grad.addColorStop(1, "rgba(77,141,255,0)");
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 64, 64);
    }
    const dustTex = new THREE.CanvasTexture(sprite);

    const dustCount = mobile ? 70 : 140;
    const dustPos = new Float32Array(dustCount * 3);
    const dustCol = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 2.6 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      dustPos[i * 3 + 2] = r * Math.cos(phi) * 0.7;

      const mix = Math.random();
      dustCol[i * 3] = 0.3 + 0.25 * mix;
      dustCol[i * 3 + 1] = 0.55 - 0.19 * mix;
      dustCol[i * 3 + 2] = 0.98;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute("color", new THREE.BufferAttribute(dustCol, 3));
    const dustMat = new THREE.PointsMaterial({
      size: mobile ? 0.085 : 0.075,
      map: dustTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth || 400;
      const h = parent.clientHeight || 400;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;

    const onPointerMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", resize);

    let visible = true;
    const visObs = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    if (canvas.parentElement) visObs.observe(canvas.parentElement);

    const draw = (t: number) => {
      tx += (mx - tx) * 0.045;
      ty += (my - ty) * 0.045;

      sculptureGroup.position.y = Math.sin(t * 0.9) * 0.14;
      sculptureGroup.rotation.y = t * 0.22 + tx * 0.55;
      sculptureGroup.rotation.x = Math.sin(t * 0.4) * 0.12 - ty * 0.35;

      ring1.rotation.z = t * 0.18;
      ring2.rotation.z = -t * 0.14;
      dustPoints.rotation.y = -t * 0.05 + tx * 0.12;

      renderer.render(scene, camera);
    };

    let rafId = 0;
    if (reducedMotion) {
      draw(0.5);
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
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      knotGeo.dispose();
      chromeMat.dispose();
      ringGeo1.dispose();
      glassMat.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      dustTex.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center ${className}`}
      >
        <div className="relative h-60 w-60 rounded-full border border-[#292F3B] bg-[radial-gradient(circle_at_35%_35%,rgba(77,141,255,0.3),rgba(139,92,246,0.18)_50%,transparent_72%)] blur-[1px]" />
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label="Interactive metallic and glass 3D digital sculpture"
        className="h-full w-full"
      />
    </div>
  );
}
