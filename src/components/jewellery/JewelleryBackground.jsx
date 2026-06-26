import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function JewelleryBackground({ isLightTheme }) {
  const groupRef = useRef();
  const gemGroupRef = useRef();
  const heroGemRef = useRef();
  const rainRef = useRef();
  const lightRef1 = useRef();
  const lightRef2 = useRef();

  // 1. Generate gold dust rain particles
  const particleCount = 200;
  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const spd = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = Math.random() * 8 - 4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      spd[i] = 0.01 + Math.random() * 0.015;
    }
    return [pos, spd];
  }, []);

  // 2. Generate floating diamond wireframe parameters
  const gemCount = 30;
  const gems = useMemo(() => {
    const arr = [];
    for (let i = 0; i < gemCount; i++) {
      arr.push({
        position: [
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6 - 2
        ],
        scale: 0.15 + Math.random() * 0.25,
        rotSpeed: [
          (Math.random() - 0.5) * 0.3,
          (Math.random() - 0.5) * 0.3,
          (Math.random() - 0.5) * 0.3
        ]
      });
    }
    return arr;
  }, []);

  const gemRefs = useRef([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    // A. Pointer parallax
    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, mouseX * 0.6, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, mouseY * 0.5, 0.05);
    }

    // B. Hero giant diamond spin & bounce
    if (heroGemRef.current) {
      heroGemRef.current.rotation.y = time * 0.18;
      heroGemRef.current.rotation.x = Math.sin(time * 0.25) * 0.15;
      const breath = 1.0 + Math.sin(time * 0.6) * 0.02;
      heroGemRef.current.scale.set(breath, breath, breath);
    }

    // C. Swarm rotate
    gemRefs.current.forEach((gem, idx) => {
      if (gem) {
        const data = gems[idx];
        if (data) {
          gem.rotation.x += data.rotSpeed[0] * 0.025;
          gem.rotation.y += data.rotSpeed[1] * 0.025;
          gem.position.y += Math.sin(time * 0.4 + idx) * 0.0008;
        }
      }
    });

    // D. Particles fall
    if (rainRef.current) {
      const posAttr = rainRef.current.geometry.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i);
        y -= speeds[i];
        if (y < -5) {
          y = 5;
        }
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      rainRef.current.rotation.y = time * 0.01;
    }

    // E. Light sweeps
    if (lightRef1.current) {
      lightRef1.current.position.x = Math.sin(time * 0.4) * 5;
    }
    if (lightRef2.current) {
      lightRef2.current.position.z = Math.cos(time * 0.5) * 3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Dynamic theme background & fog parameters */}
      <color attach="background" args={[isLightTheme ? '#FAF6EE' : '#030305']} />
      <fog attach="fog" args={[isLightTheme ? '#FAF6EE' : '#030305', 6, 15]} />

      {/* Increased ambient light for soft light-theme visibility */}
      <ambientLight intensity={0.65} />

      {/* Soft warm light rays */}
      <pointLight
        ref={lightRef1}
        position={[-5, 5, 2]}
        color="#f59e0b" // Soft Gold
        intensity={6}
        distance={15}
        decay={1.5}
      />
      <pointLight
        ref={lightRef2}
        position={[5, -3, 3]}
        color="#ffffff"
        intensity={4}
        distance={12}
        decay={1.8}
      />

      {/* Hero giant diamond */}
      <mesh ref={heroGemRef} position={[0, 0, -3.8]}>
        <icosahedronGeometry args={[1.4, 0]} />
        <meshStandardMaterial
          color="#d97706" // Solid warm gold
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>

      {/* Crystal columns in background */}
      <mesh position={[-3.2, -1.8, -5]} rotation={[0.4, 0.4, 0.1]}>
        <dodecahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial color="#8b5a2b" metalness={0.8} roughness={0.2} transparent opacity={0.15} wireframe />
      </mesh>
      <mesh position={[3.2, 1.8, -5]} rotation={[-0.2, -0.3, 0.4]}>
        <dodecahedronGeometry args={[0.75, 0]} />
        <meshStandardMaterial color="#d97706" metalness={0.8} roughness={0.2} transparent opacity={0.2} wireframe />
      </mesh>

      {/* Floating Gem Swarm (Amber/Teak style wireframes) */}
      <group ref={gemGroupRef}>
        {gems.map((gem, idx) => (
          <mesh
            key={idx}
            ref={(el) => (gemRefs.current[idx] = el)}
            position={gem.position}
            scale={[gem.scale, gem.scale, gem.scale]}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#8b5a2b"
              metalness={0.7}
              roughness={0.3}
              wireframe={true}
              transparent
              opacity={0.25}
            />
          </mesh>
        ))}
      </group>

      {/* Golden particle rain */}
      <points ref={rainRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#b45309" // Darker gold particles for visibility on white background
          transparent
          opacity={0.6}
          blending={THREE.NormalBlending}
          depthWrite={false}
        />
      </points>

      {/* Floor plane */}
      <mesh position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color={isLightTheme ? "#FAF6EE" : "#030305"}
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}
