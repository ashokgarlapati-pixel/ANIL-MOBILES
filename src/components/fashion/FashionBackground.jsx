import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FashionBackground({ isLightTheme }) {
  const groupRef = useRef();
  const ribbonRef1 = useRef();
  const ribbonRef2 = useRef();
  const spotlightRef1 = useRef();
  const spotlightRef2 = useRef();
  const spotlightRef3 = useRef();
  const particlesRef = useRef();

  // 1. Generate floating rose-gold particles
  const particleCount = 180;
  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const spd = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
      spd[i] = 0.005 + Math.random() * 0.01;
    }
    return [pos, spd];
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    // A. Smooth mouse parallax
    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, mouseX * 0.5, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, mouseY * 0.4, 0.05);
    }

    // B. Flowing Silk Ribbon 1 (Pink)
    if (ribbonRef1.current) {
      const posAttr = ribbonRef1.current.geometry.attributes.position;
      const count = posAttr.count;
      for (let i = 0; i < count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        // Ribbon waves formula
        const zWave = Math.sin(y * 0.8 - time * 1.8) * 0.4 + Math.cos(x * 1.2 + time * 1.2) * 0.15;
        posAttr.setZ(i, zWave);
      }
      posAttr.needsUpdate = true;
      ribbonRef1.current.rotation.y = Math.sin(time * 0.15) * 0.1;
    }

    // C. Flowing Silk Ribbon 2 (Violet)
    if (ribbonRef2.current) {
      const posAttr = ribbonRef2.current.geometry.attributes.position;
      const count = posAttr.count;
      for (let i = 0; i < count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        const zWave = Math.cos(y * 0.7 + time * 1.5) * 0.35 + Math.sin(x * 1.0 - time * 1.0) * 0.12;
        posAttr.setZ(i, zWave);
      }
      posAttr.needsUpdate = true;
      ribbonRef2.current.rotation.y = -Math.cos(time * 0.1) * 0.15;
    }

    // D. Volumetric Spotlight sweeps
    if (spotlightRef1.current) {
      spotlightRef1.current.position.x = Math.sin(time * 0.6) * 5;
      spotlightRef1.current.position.z = Math.cos(time * 0.4) * 3;
    }
    if (spotlightRef2.current) {
      spotlightRef2.current.position.x = Math.cos(time * 0.5) * -4;
      spotlightRef2.current.position.y = 4 + Math.sin(time * 0.3) * 1.5;
    }
    if (spotlightRef3.current) {
      spotlightRef3.current.position.z = Math.sin(time * 0.7) * -3;
    }

    // E. Animate particles drifting
    if (particlesRef.current) {
      const posArr = particlesRef.current.geometry.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        let y = posArr.getY(i);
        y -= speeds[i];
        if (y < -5) {
          y = 5;
        }
        posArr.setY(i, y);
      }
      posArr.needsUpdate = true;
      particlesRef.current.rotation.y = time * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Dynamic theme background & fog parameters */}
      <color attach="background" args={[isLightTheme ? '#FAF6EE' : '#030514']} />
      <fog attach="fog" args={[isLightTheme ? '#FAF6EE' : '#030514', 6, 16]} />

      {/* Global Lighting */}
      <ambientLight intensity={0.2} />

      {/* Sweeping Show Spotlights */}
      <pointLight 
        ref={spotlightRef1} 
        position={[-4, 5, 2]} 
        color="#fda4af" // Pink / Rose Gold
        intensity={9} 
        distance={15}
        decay={1.6}
      />
      <pointLight 
        ref={light => spotlightRef2.current = light} 
        position={[4, 5, 1]} 
        color="#c084fc" // Violet
        intensity={8} 
        distance={15}
        decay={1.8}
      />
      <pointLight 
        ref={light => spotlightRef3.current = light} 
        position={[0, -4, 2]} 
        color="#fef08a" // Champagne
        intensity={4} 
        distance={12}
        decay={2}
      />

      {/* Large Abstract Runway Loops (Rose Gold metal) */}
      <mesh position={[-3, 0, -4.5]} rotation={[0.4, 0.5, 0.2]}>
        <torusGeometry args={[1.5, 0.08, 16, 100]} />
        <meshStandardMaterial color="#e11d48" metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[3, 1, -4.5]} rotation={[-0.3, -0.4, 0.5]}>
        <torusGeometry args={[1.2, 0.06, 16, 100]} />
        <meshStandardMaterial color="#c084fc" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Floating Runway stage structures at back */}
      <mesh position={[0, -3.2, -5]}>
        <boxGeometry args={[8, 0.2, 5]} />
        <meshStandardMaterial color="#0b0f2a" roughness={0.8} metalness={0.4} />
      </mesh>
      <mesh position={[0, -3.1, -5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[7.8, 0.02, 4.8]} />
        <meshStandardMaterial color="#c084fc" emissive="#7000ff" emissiveIntensity={0.2} roughness={0.9} />
      </mesh>

      {/* Ribbon 1: Pink Silk Ribbon */}
      <mesh ref={ribbonRef1} position={[-2, 1, -3]}>
        <planeGeometry args={[1.2, 5, 20, 20]} />
        <meshStandardMaterial 
          color="#fda4af" 
          roughness={0.2} 
          metalness={0.5} 
          side={THREE.DoubleSide} 
          wireframe={true} // High-tech luxury weave
        />
      </mesh>

      {/* Ribbon 2: Violet Silk Ribbon */}
      <mesh ref={ribbonRef2} position={[2, -1, -3]}>
        <planeGeometry args={[1.0, 4.5, 20, 20]} />
        <meshStandardMaterial 
          color="#c084fc" 
          roughness={0.3} 
          metalness={0.4} 
          side={THREE.DoubleSide}
          wireframe={true}
        />
      </mesh>

      {/* Thin Translucent Glossy Planes (Fashion Magazine style) */}
      <mesh position={[-1.5, 1.8, -4]} rotation={[0, 0.2, 0.1]}>
        <planeGeometry args={[1.6, 2.2]} />
        <meshStandardMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.12} 
          roughness={0.05} 
          metalness={0.95} 
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[1.8, -1.2, -4]} rotation={[0, -0.3, -0.2]}>
        <planeGeometry args={[1.4, 2.0]} />
        <meshStandardMaterial 
          color="#fda4af" 
          transparent 
          opacity={0.1} 
          roughness={0.05} 
          metalness={0.9} 
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Floating particles (Rose Gold stars) */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.045} 
          color="#fda4af" 
          transparent 
          opacity={0.7} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Reflection floor */}
      <mesh position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[25, 25]} />
        <meshStandardMaterial 
          color="#02030d" 
          roughness={0.9}
          metalness={0.3}
        />
      </mesh>
    </group>
  );
}
