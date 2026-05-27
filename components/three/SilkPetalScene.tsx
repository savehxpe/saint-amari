"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei/core/Float";
import { MeshTransmissionMaterial } from "@react-three/drei/core/MeshTransmissionMaterial";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const listener = () => setReduced(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  return reduced;
}

function Petals() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const petals = useMemo(
    () =>
      Array.from({ length: 42 }, (_, index) => ({
        x: Math.sin(index * 1.9) * (1.6 + (index % 5) * 0.12),
        y: Math.cos(index * 0.7) * 1.2,
        z: (index % 9) * 0.18 - 0.9,
        scale: 0.055 + (index % 4) * 0.012,
        speed: 0.25 + (index % 7) * 0.03
      })),
    []
  );

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const time = clock.elapsedTime;
    petals.forEach((petal, index) => {
      dummy.position.set(petal.x + Math.sin(time * petal.speed + index) * 0.16, petal.y + Math.cos(time * petal.speed + index) * 0.12, petal.z);
      dummy.rotation.set(time * 0.12 + index, time * 0.24 + index * 0.2, Math.sin(time + index));
      dummy.scale.setScalar(petal.scale);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, petals.length]}>
      <sphereGeometry args={[1, 16, 8]} />
      <meshStandardMaterial color="#b9858f" roughness={0.8} metalness={0.05} transparent opacity={0.62} />
    </instancedMesh>
  );
}

function GlassHeart() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const reduced = useReducedMotion();

  useEffect(() => {
    const invalidateOnScroll = () => {
      if (!group.current) return;
      group.current.rotation.y = window.scrollY * 0.00055;
      group.current.rotation.x = window.scrollY * 0.00022;
    };
    window.addEventListener("scroll", invalidateOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", invalidateOnScroll);
  }, []);

  useFrame(({ clock }) => {
    if (!group.current || reduced || document.hidden) return;
    group.current.rotation.y += 0.002 + pointer.x * 0.001;
    group.current.rotation.x = Math.sin(clock.elapsedTime * 0.35) * 0.08 + pointer.y * 0.14;
  });

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.18}>
        <mesh scale={[1.05, 1.05, 0.36]} rotation={[0.2, 0.1, -0.12]}>
          <torusKnotGeometry args={[0.64, 0.18, 110, 16]} />
          <MeshTransmissionMaterial color="#f3ead8" roughness={0.18} thickness={0.5} transmission={0.72} distortion={0.16} temporalDistortion={0.08} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.55, 1.55, 0.04]}>
          <torusGeometry args={[0.88, 0.035, 32, 90]} />
          <meshStandardMaterial color="#d8bb80" metalness={0.6} roughness={0.28} />
        </mesh>
      </Float>
    </group>
  );
}

export function SilkPetalScene() {
  return (
    <Canvas frameloop="demand" camera={{ position: [0, 0, 4], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.2} />
      <pointLight position={[2.5, 2.5, 3]} intensity={2.4} color="#d8bb80" />
      <pointLight position={[-3, -1, 2]} intensity={1.6} color="#711c31" />
      <GlassHeart />
      <Petals />
    </Canvas>
  );
}
