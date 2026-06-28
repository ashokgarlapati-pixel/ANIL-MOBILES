import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FurnitureBackground({ isLightTheme }) {
  const dustRef = useRef(null);

  // 1. Generate 350 slow-floating dust particles (slightly increased count)
  const count = 350;
  const [positions, colors, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const spd = new Float32Array(count * 3);

    // Warm gold/peach colors for Dark Mode
    const darkPalette = [
      new THREE.Color('#ffe4b5'), // Warm Peach
      new THREE.Color('#e6c35c'), // Warm Gold
    ];

    // Dusty mauve color for Light Mode
    const lightColor = new THREE.Color('#B08898');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;        // X
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;    // Y
      pos[i * 3 + 2] = -Math.random() * 12 - 2;       // Z

      // Theme-dependent colors
      const col = isLightTheme
        ? lightColor
        : darkPalette[Math.floor(Math.random() * darkPalette.length)];

      cols[i * 3] = col.r;
      cols[i * 3 + 1] = col.g;
      cols[i * 3 + 2] = col.b;

      // Slightly increased drift speed (calm but noticeable)
      spd[i * 3] = (Math.random() - 0.5) * 0.0006;        // dx
      spd[i * 3 + 1] = (Math.random() * 0.0012 + 0.0008); // dy (slow float up)
      spd[i * 3 + 2] = (Math.random() - 0.5) * 0.0006;    // dz
    }
    return [pos, cols, spd];
  }, [isLightTheme]);

  useFrame((state) => {
    // A. Animate dust particles floating up slowly
    if (dustRef.current) {
      const posAttr = dustRef.current.geometry.getAttribute('position');
      const array = posAttr.array;
      for (let i = 0; i < count; i++) {
        array[i * 3] += speeds[i * 3];
        array[i * 3 + 1] += speeds[i * 3 + 1];
        array[i * 3 + 2] += speeds[i * 3 + 2];

        // Reset to bottom if floats too high
        if (array[i * 3 + 1] > 6) {
          array[i * 3 + 1] = -6;
          array[i * 3] = (Math.random() - 0.5) * 16;
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <>
      <ambientLight intensity={isLightTheme ? 0.85 : 0.4} />
      <directionalLight position={[5, 12, 5]} intensity={isLightTheme ? 0.4 : 0.6} color={isLightTheme ? '#ffffff' : '#ffe8cc'} />

      <points ref={dustRef}>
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
