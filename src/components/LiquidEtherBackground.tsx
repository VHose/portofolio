"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorWarm;

  float wave(vec2 p, float t) {
    float v = 0.0;
    v += sin((p.x * 2.1 + t * 0.55) + cos(p.y * 1.9 - t * 0.42));
    v += sin((p.y * 2.7 - t * 0.48) + sin(p.x * 2.4 + t * 0.37)) * 0.7;
    v += cos((p.x + p.y) * 3.1 - t * 0.62) * 0.45;
    return v / 2.15;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (vUv - 0.5) * aspect * 2.2;
    vec2 m = (uMouse - 0.5) * aspect * 2.2;

    float dist = length(p - m);
    float mouseRipple = exp(-dist * dist * 2.4) * 0.52;

    float n1 = wave(p + mouseRipple * 0.85, uTime);
    float n2 = wave(p * 1.45 - vec2(n1 * 0.6, -n1 * 0.5), uTime * 1.15);

    float intensity = smoothstep(-0.65, 0.95, n2 + mouseRipple * 0.9);
    float warmWave = smoothstep(0.35, 1.05, sin(p.x * 1.6 - p.y * 1.4 + uTime * 0.38) * 0.5 + 0.5 + mouseRipple * 0.65);
    vec3 baseBlue = mix(uColorA, uColorB, intensity);
    vec3 col = mix(baseBlue, uColorWarm, warmWave * 0.18);

    float alpha = mix(0.12, 0.44, intensity) * 0.68;
    gl_FragColor = vec4(col, alpha);
  }
`;

export default function LiquidEtherBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uColorA: { value: new THREE.Color("#ECF2FF") },
      uColorB: { value: new THREE.Color("#9ABBFF") },
      uColorWarm: { value: new THREE.Color("#FF8F00") },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    let isVisible = true;
    let rafId = 0;

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(w, h);
    };
    handleResize();

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.height <= 0 || rect.width <= 0) return;
      targetMouse.set(
        (e.clientX - rect.left) / rect.width,
        1.0 - (e.clientY - rect.top) / rect.height
      );
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    const clock = new THREE.Clock();
    const renderLoop = () => {
      rafId = requestAnimationFrame(renderLoop);
      if (!isVisible) return;

      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.lerp(targetMouse, 0.06);
      renderer.render(scene, camera);
    };
    renderLoop();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", onPointerMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
    />
  );
}
