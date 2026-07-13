"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * The "Hypercore" — a distorted liquid-metal core with a reflective
 * environment (built from Lightformers, so no external HDR is fetched) and
 * a surrounding particle constellation. Reacts to pointer + gentle drift.
 * The canvas is transparent so it adapts to the active (light/dark) theme.
 */

function Core({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const { pointer } = state;
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.5,
        0.05,
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.3,
        0.05,
      );
    }
    if (meshRef.current) {
      meshRef.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={meshRef} scale={1.15}>
          <icosahedronGeometry args={[1.6, 24]} />
          <MeshDistortMaterial
            color={color}
            roughness={0.08}
            metalness={1}
            distort={0.38}
            speed={1.6}
            envMapIntensity={1.4}
          />
        </mesh>
        {/* Inner emissive glow sphere */}
        <mesh scale={0.55}>
          <sphereGeometry args={[1.6, 32, 32]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.12} />
        </mesh>
      </Float>
    </group>
  );
}

function Particles({
  count = 900,
  color,
  additive,
}: {
  count?: number;
  color: string;
  additive: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Distribute in a spherical shell.
      const r = 3.4 + Math.random() * 3.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x = state.pointer.y * 0.06;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={additive ? 0.02 : 0.028}
        color={color}
        sizeAttenuation
        transparent
        opacity={additive ? 0.7 : 0.55}
        depthWrite={false}
        blending={additive ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

function Rig() {
  useFrame((state) => {
    // Subtle camera parallax.
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.4,
      0.03,
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.3,
      0.03,
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const isLight = theme === "light";
  const coreColor = isLight ? "#aeb8ca" : "#0a0c14";
  const particleColor = isLight ? "#5b67cf" : "#9db4ff";

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 42 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={isLight ? 0.7 : 0.4} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#4f8cff" />
      <pointLight position={[-6, -3, -4]} intensity={30} color="#8b5cf6" />
      <spotLight position={[0, 6, 2]} angle={0.4} penumbra={1} intensity={30} color="#22d3ee" />

      <Core color={coreColor} />
      <Particles key={theme} color={particleColor} additive={!isLight} />
      <Rig />

      {/* Reflection environment built from lightformers — no network fetch. */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2}
          position={[3, 2, 4]}
          scale={[6, 6, 1]}
          color="#4f8cff"
        />
        <Lightformer
          form="circle"
          intensity={2.4}
          position={[-4, -2, 3]}
          scale={[5, 5, 1]}
          color="#8b5cf6"
        />
        <Lightformer
          form="ring"
          intensity={1.4}
          position={[0, 3, -4]}
          scale={[4, 4, 1]}
          color="#22d3ee"
        />
      </Environment>
    </Canvas>
  );
}
