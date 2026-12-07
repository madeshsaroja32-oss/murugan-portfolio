
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function Crystal({ position, scale, speed, color }) {
  const crystalRef = useRef(null);

  useFrame((state, delta) => {
    if (!crystalRef.current) return;

    crystalRef.current.rotation.x += delta * speed * 0.35;
    crystalRef.current.rotation.y += delta * speed * 0.6;

    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    crystalRef.current.position.x =
      position[0] + mouseX * 0.35 * scale;

    crystalRef.current.position.y =
      position[1] + mouseY * 0.25 * scale;
  });

  return (
    <Float
      speed={1.2}
      rotationIntensity={0.35}
      floatIntensity={0.7}
    >
      <mesh
        ref={crystalRef}
        position={position}
        scale={scale}
      >
        <icosahedronGeometry args={[1, 0]} />

        <meshPhysicalMaterial
          color={color}
          roughness={0.12}
          metalness={0.45}
          transmission={0.35}
          thickness={1.5}
          clearcoat={1}
          clearcoatRoughness={0.08}
          flatShading
          transparent
          opacity={0.88}
        />
      </mesh>

      <mesh position={position} scale={scale * 1.015}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color="#ff183f"
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>
    </Float>
  );
}

function CrystalWorld() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight
        position={[4, 3, 5]}
        color="#ff1744"
        intensity={35}
        distance={18}
      />
      <pointLight
        position={[-5, -3, 3]}
        color="#8b001e"
        intensity={25}
        distance={15}
      />
      <pointLight
        position={[0, 5, -4]}
        color="#ffffff"
        intensity={12}
        distance={14}
      />

      <Crystal
        position={[-5, 2.5, -2]}
        scale={1.15}
        speed={0.55}
        color="#8b1734"
      />

      <Crystal
        position={[4.8, 2, -3]}
        scale={1.65}
        speed={0.4}
        color="#d71943"
      />

      <Crystal
        position={[5, -2.8, -2]}
        scale={0.8}
        speed={0.8}
        color="#781329"
      />

      <Crystal
        position={[-4.5, -3, -3]}
        scale={1.3}
        speed={0.5}
        color="#bd2446"
      />

      <Crystal
        position={[0, 4, -5]}
        scale={0.55}
        speed={0.9}
        color="#ff365b"
      />

      <Crystal
        position={[0, -4, -4]}
        scale={0.65}
        speed={0.7}
        color="#9c1735"
      />
    </>
  );
}

export default function CrystalScene() {
  return (
    <div className="crystal-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <CrystalWorld />
      </Canvas>
    </div>
  );
}
