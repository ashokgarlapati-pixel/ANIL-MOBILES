import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';

// 1. Gentle floating light orbs (ambient business lounge feel)
function FloatingOrbs() {
  const groupRef = useRef();
  
  const orbs = useMemo(() => {
    const colors = ['#00f0ff', '#ffffff', '#70a1ff']; // Cyan, White, Calm Blue
    return Array.from({ length: 30 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 8 - 2,
      ],
      scale: 0.08 + Math.random() * 0.15,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 0.1 + Math.random() * 0.2,
      speedX: (Math.random() - 0.5) * 0.05,
      waveOffset: Math.random() * Math.PI * 2,
    }));
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const data = orbs[i];
        if (!data) return;

        // Soft float up
        child.position.y += data.speedY * delta;
        child.position.x += Math.sin(state.clock.getElapsedTime() + data.waveOffset) * 0.05 * delta;

        // Reset to bottom
        if (child.position.y > 6) {
          child.position.y = -6;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {orbs.map((orb, idx) => (
        <mesh key={idx} position={orb.position} scale={orb.scale}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color={orb.color} transparent opacity={0.18} />
        </mesh>
      ))}
    </group>
  );
}

// 2. Slowly rotating wireframe globe
function GlobeWireframe() {
  const globeRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = time * 0.04;
      globeRef.current.rotation.x = Math.sin(time * 0.02) * 0.05;
    }
  });

  return (
    <mesh ref={globeRef} position={[0, -0.5, -5]} scale={1.1}>
      <sphereGeometry args={[2.5, 24, 24]} />
      <meshStandardMaterial
        color="#00f0ff"
        wireframe
        transparent
        opacity={0.08}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

// 3. Floating communication node forms (clean box & ring wireframes)
function FloatingCommunicationNodes() {
  const ref1 = useRef();
  const ref2 = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ref1.current) {
      ref1.current.position.y = 1.8 + Math.sin(time * 0.5) * 0.15;
      ref1.current.rotation.y = time * 0.1;
      ref1.current.rotation.x = time * 0.05;
    }
    if (ref2.current) {
      ref2.current.position.y = -1.8 + Math.cos(time * 0.4) * 0.15;
      ref2.current.rotation.y = -time * 0.12;
      ref2.current.rotation.x = time * 0.08;
    }
  });

  return (
    <group>
      {/* Node 1: Envelope outline (wireframe box) */}
      <mesh ref={ref1} position={[-3.5, 1.8, -4]} scale={0.6}>
        <boxGeometry args={[1.5, 0.9, 0.1]} />
        <meshStandardMaterial color="#00f0ff" wireframe transparent opacity={0.1} />
      </mesh>
      {/* Node 2: Ring structure */}
      <mesh ref={ref2} position={[3.5, -1.8, -4]} scale={0.6}>
        <torusGeometry args={[0.8, 0.04, 8, 24]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

// 4. Perspective grid representing a smooth infinite floor plane
function PerspectiveFloorGrid() {
  return (
    <group position={[0, -3.2, 0]}>
      {/* Floor Grid Helper */}
      <gridHelper args={[50, 50, '#00f0ff', '#00f0ff']} opacity={0.06} transparent />
    </group>
  );
}

// 5. Ambient studio spotlights
function StudioLights() {
  return (
    <group>
      <ambientLight intensity={0.15} />
      {/* Overhead Volumetric Spotlight */}
      <spotLight
        position={[0, 8, -2]}
        angle={0.6}
        penumbra={1}
        intensity={3}
        color="#ffffff"
        castShadow={false}
      />
      <pointLight position={[5, -5, -2]} color="#00f0ff" intensity={1} />
      <pointLight position={[-5, 5, -2]} color="#70a1ff" intensity={1.5} />
    </group>
  );
}

// 6. Camera Coordinator (Oscillation and Mouse Parallax)
export default function ContactBackground() {
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Calm, slow meditative camera movement
    state.camera.position.z = 8 + Math.sin(time * 0.08) * 0.25;
    state.camera.position.x = Math.sin(time * 0.12) * 0.15;
    state.camera.position.y = Math.cos(time * 0.12) * 0.1;
  });

  return (
    <>
      <StudioLights />
      <FloatingOrbs />
      <GlobeWireframe />
      <FloatingCommunicationNodes />
      <PerspectiveFloorGrid />
    </>
  );
}
