import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ElectronicsBackground({ isLightTheme }) {
  const pointsRef = useRef(null);

  // 1. Loop-traveling spark particles setup (350 count)
  const count = 350;
  const [positions, colors, paths] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const pts = [];

    // Cyan and purple colors for Dark Mode
    const darkPalette = [
      new THREE.Color('#00f0ff'), // Cyan
      new THREE.Color('#7000ff'), // Purple
    ];

    // Dusty mauve color for Light Mode
    const lightColor = new THREE.Color('#B08898');

    for (let i = 0; i < count; i++) {
      const radius = Math.random() * 3.5 + 0.8;
      // Slightly increased speed (calm but noticeable)
      const speed = (Math.random() * 0.004 + 0.002) * (Math.random() > 0.5 ? 1 : -1);
      const angle = Math.random() * Math.PI * 2;
      const center = [
        (Math.random() - 0.5) * 18,        // X
        (Math.random() - 0.5) * 10 + 2,    // Y
        -Math.random() * 10 - 2,           // Z
      ];
      pts.push({ radius, speed, angle, center });

      pos[i * 3] = center[0] + Math.cos(angle) * radius;
      pos[i * 3 + 1] = center[1] + Math.sin(angle) * radius;
      pos[i * 3 + 2] = center[2];

      // Assign theme-dependent colors
      const col = isLightTheme
        ? lightColor
        : darkPalette[Math.floor(Math.random() * darkPalette.length)];
      
      cols[i * 3] = col.r;
      cols[i * 3 + 1] = col.g;
      cols[i * 3 + 2] = col.b;
    }
    return [pos, cols, pts];
  }, [isLightTheme]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Loop motion for spark particles (slowed down)
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.getAttribute('position');
      const array = posAttr.array;
      for (let i = 0; i < count; i++) {
        const path = paths[i];
        path.angle += path.speed;

        array[i * 3] = path.center[0] + Math.cos(path.angle) * path.radius;
        array[i * 3 + 1] = path.center[1] + Math.sin(path.angle) * path.radius;
        array[i * 3 + 2] = path.center[2] + Math.sin(time * 0.5 + i) * 0.15;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <>
      <ambientLight intensity={isLightTheme ? 0.8 : 0.25} />
      <directionalLight position={[0, 10, -10]} intensity={isLightTheme ? 0.3 : 0.5} color={isLightTheme ? '#ffffff' : '#7000ff'} />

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
