"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/**
 * DottedSurface — Three.js 3D sine-wave dot grid for the hero.
 *
 * Adapted from efferd/dotted-surface (21st.dev).
 * Design tuning for Infrasingularity:
 *   • Always dark — dots are white at 0.35 opacity (low, not competing).
 *   • Dot size 5px (vs 8px original) — texture, not spectacle.
 *   • Wave speed 0.055 (vs 0.1 original) — slower = more ambient.
 *   • Camera angle: elevated perspective so the wave reads as depth.
 *   • Readability scrim above this layer protects the headline column.
 *   • prefers-reduced-motion: renders one static frame, no RAF.
 */
export function DottedSurface() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const SEPARATION = 130;
    const AMOUNTX = 45;
    const AMOUNTY = 50;

    // ── Scene ──────────────────────────────────────────────────────────
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      58,
      container.offsetWidth / container.offsetHeight,
      1,
      10000
    );
    camera.position.set(0, 380, 1150);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    renderer.setClearColor(0x000000, 0); // transparent — canvas background shows through
    container.appendChild(renderer.domElement);

    // ── Geometry ───────────────────────────────────────────────────────
    const geometry = new THREE.BufferGeometry();
    const totalPoints = AMOUNTX * AMOUNTY;
    const positions = new Float32Array(totalPoints * 3);

    let i = 0;
    for (let ix = 0; ix < AMOUNTX; ix++) {
      for (let iy = 0; iy < AMOUNTY; iy++) {
        positions[i * 3]     = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2; // x
        positions[i * 3 + 1] = 0;                                              // y (animated)
        positions[i * 3 + 2] = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2; // z
        i++;
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // ── Material ───────────────────────────────────────────────────────
    // Low opacity so the wave is ambient texture, not a focal element.
    const material = new THREE.PointsMaterial({
      size: 5,
      color: 0xfafafa,      // --color-text-primary
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // ── Resize handler ─────────────────────────────────────────────────
    const handleResize = () => {
      camera.aspect = container.offsetWidth / container.offsetHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.offsetWidth, container.offsetHeight);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    // ── Render ─────────────────────────────────────────────────────────
    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const pos = posAttr.array as Float32Array;

    const renderFrame = (count: number) => {
      let idx = 0;
      for (let ix = 0; ix < AMOUNTX; ix++) {
        for (let iy = 0; iy < AMOUNTY; iy++) {
          pos[idx * 3 + 1] =
            Math.sin((ix + count) * 0.3) * 55 +
            Math.sin((iy + count) * 0.5) * 55;
          idx++;
        }
      }
      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };

    let rafId = 0;
    let count = 0;
    let isVisible = false;

    const obs = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { threshold: 0.01 }
    );
    obs.observe(container);

    if (reduced) {
      renderFrame(0);
    } else {
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!isVisible) return;
        count += 0.055;
        renderFrame(count);
      };
      animate();
    }

    // ── Cleanup ────────────────────────────────────────────────────────
    return () => {
      obs.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ display: "block" }}
    />
  );
}
