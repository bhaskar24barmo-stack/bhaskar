"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function ParticleField() {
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
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const mobile = window.innerWidth < 860;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 14;

    // Radial sprite texture
    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = spriteCanvas.height = 64;
    const ctx = spriteCanvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.35, "rgba(255,255,255,0.55)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }

    const texture = new THREE.CanvasTexture(spriteCanvas);

    const strands = 3;
    const perStrand = mobile ? 260 : 560;
    const total = strands * perStrand;
    const uArr = new Float32Array(total);
    const strandIdx = new Float32Array(total);
    const jitter = new Float32Array(total * 3);
    const positions = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);

    for (let i = 0; i < total; i++) {
      const u = (i % perStrand) / perStrand;
      uArr[i] = u;
      strandIdx[i] = Math.floor(i / perStrand);
      jitter[i * 3] = (Math.random() - 0.5) * 0.34;
      jitter[i * 3 + 1] = (Math.random() - 0.5) * 0.34;
      jitter[i * 3 + 2] = (Math.random() - 0.5) * 0.34;

      // Electric cyan -> sky blue -> soft indigo gradient
      const bright = 0.68 + Math.random() * 0.32;
      colors[i * 3] = (0.22 + 0.3 * u) * bright;
      colors[i * 3 + 1] = (0.74 - 0.22 * u) * bright;
      colors[i * 3 + 2] = (0.98 - 0.04 * u) * bright;
    }

    const helixGeo = new THREE.BufferGeometry();
    helixGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    helixGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const helixMat = new THREE.PointsMaterial({
      size: mobile ? 0.12 : 0.105,
      map: texture,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const group = new THREE.Group();
    group.add(new THREE.Points(helixGeo, helixMat));

    // Ambient orbital dust
    const dustCount = mobile ? 140 : 320;
    const dustPos = new Float32Array(dustCount * 3);
    const dustCol = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 3.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      dustPos[i * 3 + 2] = r * Math.cos(phi) * 0.6;
      dustCol[i * 3] = 0.45;
      dustCol[i * 3 + 1] = 0.72;
      dustCol[i * 3 + 2] = 0.96;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute("color", new THREE.BufferAttribute(dustCol, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.055,
      map: texture,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.55,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    group.add(dust);
    scene.add(group);

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let scrollY = 0;
    let halfH = 0;
    let halfW = 0;
    const radius = mobile ? 1.65 : 2.25;
    const height = 11;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth || window.innerWidth;
      const h = parent.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      halfH = Math.tan((20 * Math.PI) / 180) * 14;
      halfW = halfH * camera.aspect;
      group.position.x = mobile ? 0 : halfW * 0.45;
      group.position.y = mobile ? halfH * 0.15 : 0;
    };

    const draw = (t: number) => {
      tx += (mx - tx) * 0.05;
      ty += (my - ty) * 0.05;
      const k = Math.min(scrollY, 800);

      for (let i = 0; i < total; i++) {
        const u = uArr[i];
        const s = strandIdx[i];
        const ang = u * 14 + s * 2.094 + t * 0.42 + tx * 1.4;
        const rad = radius * (0.62 + 0.38 * Math.sin(u * 9.4 + t * 0.55 + s));
        positions[i * 3] = Math.cos(ang) * rad + jitter[i * 3];
        positions[i * 3 + 1] = (u - 0.5) * height + jitter[i * 3 + 1];
        positions[i * 3 + 2] = Math.sin(ang) * rad + jitter[i * 3 + 2];
      }

      helixGeo.attributes.position.needsUpdate = true;
      group.rotation.z = -0.18 + tx * 0.12;
      group.rotation.x = ty * 0.18;
      dust.rotation.y = t * 0.035;
      helixMat.opacity = Math.max(0.1, 1 - k / 720);
      group.position.y = (mobile ? halfH * 0.15 : 0) + k * 0.002;
      renderer.render(scene, camera);
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onResize = () => {
      resize();
      if (reducedMotion) draw(1);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let visible = true;
    const visObserver = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    if (canvas.parentElement) {
      visObserver.observe(canvas.parentElement);
    }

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
      visObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      helixGeo.dispose();
      helixMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-sky-400/20 bg-gradient-to-tr from-sky-400/10 via-indigo-500/10 to-transparent blur-xl"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
