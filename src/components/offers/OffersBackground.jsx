import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 1. Confetti shapes falling and tumbling
function Confetti() {
  const groupRef = useRef();
  
  const items = useMemo(() => {
    const colors = ['#e6c35c', '#00f0ff', '#ffffff']; // Gold, Cyan, White
    return Array.from({ length: 60 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 16,
        Math.random() * 14 - 7,
        (Math.random() - 0.5) * 12,
      ],
      scale: 0.04 + Math.random() * 0.08,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -0.4 - Math.random() * 0.6,
      speedZ: (Math.random() - 0.5) * 0.4,
      rotSpeedX: Math.random() * 2.5,
      rotSpeedY: Math.random() * 2.5,
      rotSpeedZ: Math.random() * 2.5,
      type: Math.floor(Math.random() * 3), // 0: square, 1: triangle, 2: ribbon
    }));
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const data = items[i];
        if (!data) return;
        
        child.position.y += data.speedY * delta;
        child.position.x += data.speedX * delta;
        child.position.z += data.speedZ * delta;

        child.rotation.x += data.rotSpeedX * delta;
        child.rotation.y += data.rotSpeedY * delta;
        child.rotation.z += data.rotSpeedZ * delta;

        // Reset confetti back to top when falling past bottom threshold
        if (child.position.y < -7) {
          child.position.y = 7;
          child.position.x = (Math.random() - 0.5) * 16;
          child.position.z = (Math.random() - 0.5) * 12;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {items.map((item, idx) => (
        <mesh key={idx} position={item.position} scale={item.scale}>
          {item.type === 0 ? (
            <planeGeometry args={[1, 1]} />
          ) : item.type === 1 ? (
            <coneGeometry args={[0.5, 1, 3]} />
          ) : (
            <boxGeometry args={[0.25, 1.2, 0.03]} />
          )}
          <meshBasicMaterial color={item.color} side={THREE.DoubleSide} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

// 2. Large abstract rotating gift box
function GiftBox() {
  const ref = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = time * 0.12;
      ref.current.rotation.x = Math.sin(time * 0.1) * 0.08;
    }
  });
  
  return (
    <group ref={ref} position={[0, -1.2, -6]} scale={1.2}>
      {/* Box Outer Wireframe */}
      <mesh>
        <boxGeometry args={[2.5, 2.5, 2.5]} />
        <meshStandardMaterial metalness={0.9} roughness={0.1} color="#e6c35c" wireframe />
      </mesh>
      {/* Horizontal Ribbon Plane */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.55, 0.3, 2.55]} />
        <meshBasicMaterial color="#ff5100" transparent opacity={0.25} />
      </mesh>
      {/* Vertical Ribbon Plane */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.3, 2.55, 2.55]} />
        <meshBasicMaterial color="#ff5100" transparent opacity={0.25} />
      </mesh>
      {/* Central glow core */}
      <mesh>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

// 3. Bold translucent 3D percentage symbol
function PercentageSymbol() {
  const ref = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = -time * 0.15;
      ref.current.rotation.x = Math.cos(time * 0.15) * 0.12;
      ref.current.position.y = 1.8 + Math.sin(time * 0.6) * 0.25;
    }
  });

  return (
    <group ref={ref} position={[-3.8, 1.8, -5]} scale={0.75}>
      {/* Diagonal Slash */}
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.08, 0.08, 2.4, 16]} />
        <meshStandardMaterial color="#00f0ff" transparent opacity={0.4} roughness={0.2} metalness={0.8} />
      </mesh>
      {/* Top Left Circle */}
      <mesh position={[-0.65, 0.65, 0]}>
        <torusGeometry args={[0.26, 0.07, 12, 24]} />
        <meshStandardMaterial color="#e6c35c" transparent opacity={0.4} roughness={0.2} metalness={0.8} />
      </mesh>
      {/* Bottom Right Circle */}
      <mesh position={[0.65, -0.65, 0]}>
        <torusGeometry args={[0.26, 0.07, 12, 24]} />
        <meshStandardMaterial color="#e6c35c" transparent opacity={0.4} roughness={0.2} metalness={0.8} />
      </mesh>
    </group>
  );
}

// 4. Volumetric spot light cones
function SpotlightCones() {
  const ref1 = useRef();
  const ref2 = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ref1.current) {
      ref1.current.rotation.z = Math.sin(time * 0.4) * 0.18;
      ref1.current.rotation.x = Math.cos(time * 0.3) * 0.08;
    }
    if (ref2.current) {
      ref2.current.rotation.z = -Math.sin(time * 0.5) * 0.18;
      ref2.current.rotation.x = -Math.cos(time * 0.25) * 0.08;
    }
  });

  return (
    <group position={[0, -5, -4]}>
      {/* Electric Orange Left Cone */}
      <group ref={ref1} position={[-3.5, 0, 0]} rotation={[0, 0, 0.25]}>
        <mesh position={[0, 4.5, 0]}>
          <coneGeometry args={[1.2, 9, 32, 1, true]} />
          <meshBasicMaterial color="#ff5100" transparent opacity={0.08} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* Neon Gold Right Cone */}
      <group ref={ref2} position={[3.5, 0, 0]} rotation={[0, 0, -0.25]}>
        <mesh position={[0, 4.5, 0]}>
          <coneGeometry args={[1.2, 9, 32, 1, true]} />
          <meshBasicMaterial color="#e6c35c" transparent opacity={0.08} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

// 5. Floating star burst badge
function FloatingBadge() {
  const ref = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = -1.5 + Math.sin(time * 0.5) * 0.2;
      ref.current.rotation.y = time * 0.25;
    }
  });

  return (
    <mesh ref={ref} position={[3.8, -1.5, -5]} scale={1.2}>
      {/* 8-pointed star badge shape */}
      <cylinderGeometry args={[0.5, 0.5, 0.1, 8]} />
      <meshStandardMaterial color="#ff5100" transparent opacity={0.3} metalness={0.7} roughness={0.2} />
    </mesh>
  );
}

// 6. Neon frame countdown clock grid aesthetic
function NeonClockFrame() {
  return (
    <group position={[0, 0, -5]}>
      {/* Thin framing outer box */}
      <mesh>
        <boxGeometry args={[7.5, 4.2, 0.1]} />
        <meshStandardMaterial color="#00f0ff" wireframe transparent opacity={0.1} />
      </mesh>
      {/* Horizontal tick grid lines */}
      <gridHelper args={[10, 10, '#ff5100', '#00f0ff']} rotation={[Math.PI / 2, 0, 0]} opacity={0.06} transparent />
    </group>
  );
}

// 7. Particle burst explosions occurring periodically
function ParticleExplosions() {
  const pointsRef = useRef();
  const count = 100;
  
  const [positions, velocities, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    
    // Set initially offscreen
    for (let i = 0; i < count; i++) {
      pos[i * 3] = 999;
      pos[i * 3 + 1] = 999;
      pos[i * 3 + 2] = 999;
    }
    return [pos, vel, col];
  }, []);

  const stateRef = useRef({
    active: false,
    age: 0,
    duration: 1.8,
  });

  useEffect(() => {
    const triggerExplosion = () => {
      stateRef.current.active = true;
      stateRef.current.age = 0;
      
      const originX = (Math.random() - 0.5) * 8;
      const originY = (Math.random() - 0.5) * 6;
      const originZ = -3 - Math.random() * 3;

      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        // Reset back to center origin
        positions[idx] = originX;
        positions[idx + 1] = originY;
        positions[idx + 2] = originZ;

        // Spherical velocity dispersal
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        const speed = 1.5 + Math.random() * 3.5;
        
        velocities[idx] = Math.sin(phi) * Math.cos(theta) * speed;
        velocities[idx + 1] = Math.sin(phi) * Math.sin(theta) * speed;
        velocities[idx + 2] = Math.cos(phi) * speed;

        // Randomly color particles Gold or White
        const isGold = Math.random() > 0.4;
        if (isGold) {
          colors[idx] = 230 / 255;   // R
          colors[idx + 1] = 195 / 255; // G
          colors[idx + 2] = 92 / 255;  // B
        } else {
          colors[idx] = 1.0;
          colors[idx + 1] = 1.0;
          colors[idx + 2] = 1.0;
        }
      }
      
      if (pointsRef.current) {
        pointsRef.current.geometry.attributes.position.needsUpdate = true;
        pointsRef.current.geometry.attributes.color.needsUpdate = true;
      }
    };

    // Run trigger loop at interval
    const interval = setInterval(triggerExplosion, 3500);
    return () => clearInterval(interval);
  }, [positions, velocities, colors]);

  useFrame((state, delta) => {
    const es = stateRef.current;
    if (es.active && pointsRef.current) {
      es.age += delta;
      const posAttr = pointsRef.current.geometry.attributes.position;
      
      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        posAttr.setX(i, posAttr.getX(i) + velocities[idx] * delta);
        posAttr.setY(i, posAttr.getY(i) + velocities[idx + 1] * delta);
        posAttr.setZ(i, posAttr.getZ(i) + velocities[idx + 2] * delta);

        // Air friction drag slowing particle velocity
        velocities[idx] *= 0.96;
        velocities[idx + 1] *= 0.96;
        velocities[idx + 2] *= 0.96;
      }
      posAttr.needsUpdate = true;

      // Clean up explosion particles after duration completes
      if (es.age >= es.duration) {
        es.active = false;
        for (let i = 0; i < count; i++) {
          posAttr.setXYZ(i, 999, 999, 999);
        }
        posAttr.needsUpdate = true;
      }
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.065} vertexColors transparent opacity={0.8} />
    </points>
  );
}

// 8. Main Scene orchestrator with camera oscillation
export default function OffersBackground() {
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Oscillation camera depth walkthrough effect
    state.camera.position.z = 8 + Math.sin(time * 0.15) * 0.4;
    state.camera.position.x = Math.sin(time * 0.25) * 0.2;
    state.camera.position.y = Math.cos(time * 0.25) * 0.15;
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} color="#ffffff" intensity={2} />
      <pointLight position={[-5, -5, -5]} color="#ff5100" intensity={1.5} />
      
      {/* Background components */}
      <Confetti />
      <GiftBox />
      <PercentageSymbol />
      <SpotlightCones />
      <FloatingBadge />
      <NeonClockFrame />
      <ParticleExplosions />
    </>
  );
}
