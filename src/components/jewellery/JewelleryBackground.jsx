import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function JewelleryBackground({ isLightTheme }) {
  const rainRef = useRef();

  // 1. Generate 350 falling gold dust particles (slightly increased count)
  const particleCount = 350;
  const [positions, colors, speeds] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);
    const spd = new Float32Array(particleCount);

    // Warm golds for Dark Mode
    const darkPalette = [
      new THREE.Color('#fff0c2'), // Light warm gold
      new THREE.Color('#e6c35c'), // Amber gold
    ];

    // Dusty mauve color for Light Mode
    const lightColor = new THREE.Color('#B08898');

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = Math.random() * 12 - 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;

      // Theme-dependent colors
      const col = isLightTheme
        ? lightColor
        : darkPalette[Math.floor(Math.random() * darkPalette.length)];

      cols[i * 3] = col.r;
      cols[i * 3 + 1] = col.g;
      cols[i * 3 + 2] = col.b;

      // Slightly increased falling speed (calm but noticeable)
      spd[i] = 0.004 + Math.random() * 0.006;
    }
    return [pos, cols, spd];
  }, [isLightTheme]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Particles fall very slowly
    if (rainRef.current) {
      const posAttr = rainRef.current.geometry.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i);
        y -= speeds[i];
        if (y < -6) {
          y = 6;
        }
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      // Extremely slow rotation of the whole field
      rainRef.current.rotation.y = time * 0.005;
    }
  });

  return (
    <>
      <ambientLight intensity={isLightTheme ? 0.85 : 0.4} />
      <directionalLight position={[5, 5, 2]} intensity={isLightTheme ? 0.35 : 0.6} color={isLightTheme ? '#ffffff' : '#f59e0b'} />

      <points ref={rainRef}>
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
