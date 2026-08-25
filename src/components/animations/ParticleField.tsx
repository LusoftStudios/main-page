"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function generatePositions(count: number) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = (Math.random() - 0.5) * 20;
    arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
    arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  return arr;
}

function getViewportPrefs() {
  return {
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    isMobile: window.innerWidth < 768,
  };
}

function Particles({
  count = 800,
  positions,
}: {
  count?: number;
  positions: Float32Array;
}) {
  const mesh = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x =
      state.clock.elapsedTime * 0.02 + mouse.current.y * 0.05;
    mesh.current.rotation.y =
      state.clock.elapsedTime * 0.03 + mouse.current.x * 0.05;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#6366f1"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function GridHelper() {
  return (
    <gridHelper
      args={[30, 30, "#27272a", "#1a1a1d"]}
      position={[0, -4, 0]}
    />
  );
}

export function ParticleField() {
  const [prefs] = useState(getViewportPrefs);
  const particleCount = prefs.isMobile ? 400 : 800;
  const [positions] = useState(() => generatePositions(particleCount));

  if (prefs.reducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        className="!absolute inset-0"
      >
        <ambientLight intensity={0.2} />
        <Particles count={particleCount} positions={positions} />
        <GridHelper />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background" />
    </div>
  );
}
