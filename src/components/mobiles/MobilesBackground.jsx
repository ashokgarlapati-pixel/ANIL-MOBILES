import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function MobilesBackground({ isLightTheme }) {
  const pointsRef = useRef(null);

  // 1. Generate 350 rising particles (slightly increased count)
  const count = 350;
  const [positions, colors, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const spds = new Float32Array(count);

    // Cyan and purple colors for Mobiles section (in Dark Mode)
    const darkPalette = [
      new THREE.Color('#00f0ff'), // Neon Cyan
      new THREE.Color('#7000ff'), // Purple
    ];

    // Dusty mauve color for Light Mode
    const lightColor = new THREE.Color('#B08898');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;      // X
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;  // Y
      pos[i * 3 + 2] = -Math.random() * 15 - 1;     // Z

      // Theme-dependent colors
      const col = isLightTheme 
        ? lightColor 
        : darkPalette[Math.floor(Math.random() * darkPalette.length)];
      
      cols[i * 3] = col.r;
      cols[i * 3 + 1] = col.g;
      cols[i * 3 + 2] = col.b;

      // Slightly increased rising speed (calm but noticeable)
      spds[i] = Math.random() * 0.007 + 0.005;
    }
    return [pos, cols, spds];
  }, [isLightTheme]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Animate particle positions rising upward slowly
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.getAttribute('position');
      const array = posAttr.array;
      for (let i = 0; i < count; i++) {
        // Rise slowly
        array[i * 3 + 1] += speeds[i];
        
        // Reset particle if it goes above the viewport
        if (array[i * 3 + 1] > 6) {
          array[i * 3 + 1] = -6;
          array[i * 3] = (Math.random() - 0.5) * 18;
        }
        
        // Subtle drift sway
        array[i * 3] += Math.sin(time * 0.5 + i) * 0.0015;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <>
      <ambientLight intensity={isLightTheme ? 0.8 : 0.25} />
      <directionalLight position={[0, 10, -10]} intensity={isLightTheme ? 0.3 : 0.5} color={isLightTheme ? '#ffffff' : '#00f0ff'} />

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          key={isLightTheme ? 'light' : 'dark'}
          size={0.03}
          vertexColors={true}
          transparent={true}
          opacity={isLightTheme ? 0.65 : 0.8}
          sizeAttenuation={true}
          depthWrite={false}
          blending={isLightTheme ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}
