import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// We will animate the positions in Javascript inside useFrame.
// This is extremely robust and avoids custom shader compatibility issues.
export default function ThreeBackground({ isLightTheme }) {
  const ringRef = useRef(null);
  const ringRef2 = useRef(null);
  const mouseLightRef = useRef(null);
  const pointsRef = useRef(null);


  // Refs for tracking mouse velocity
  const lastMouse = useRef(new THREE.Vector2(0, 0));
  const mouseVelocity = useRef(0);

  // Dynamic Canvas Texture for perfect, soft-glowing circular particles
  const particleTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    // Draw circular radial gradient (pure white to transparent, allowing perfect tinting via vertexColors)
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1.0)');     // Bright white core
    gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.85)');    // Soft white inner halo
    gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.40)');    // Fade outer bloom
    gradient.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');          // Smooth edge falloff

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }, []);

  // 1. Generate random particle base positions and theme-dependent attributes
  const particleCount = 900;
  const [basePositions, positions, colors, sizes, speeds] = useMemo(() => {
    const basePos = new Float32Array(particleCount * 3);
    const pos = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);
    const szs = new Float32Array(particleCount);
    const spds = new Float32Array(particleCount);

    // Premium light gold / champagne color palette (for dark mode)
    const goldPalette = [
      new THREE.Color('#FFF8DC'), // Cornsilk / Warm White Gold
      new THREE.Color('#FFF3CC'), // Soft Champagne Gold
      new THREE.Color('#FFE8A3'), // Light Bright Gold
      new THREE.Color('#F6D365'), // Golden Shimmer
    ];

    // Dusty mauve palette (for light mode)
    const mauvePalette = [
      new THREE.Color('#B08898'), // Dusty Mauve
    ];

    const currentPalette = isLightTheme ? mauvePalette : goldPalette;

    for (let i = 0; i < particleCount; i++) {
      // Evenly distributed in a wider 3D box range for light speed warp effect
      const x = (Math.random() - 0.5) * 22;
      const y = (Math.random() - 0.5) * 14;
      const z = -Math.random() * 26 - 2; // Range Z: [-28, -2]

      basePos[i * 3] = x;
      basePos[i * 3 + 1] = y;
      basePos[i * 3 + 2] = z;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      // Assign a random color from the current palette
      const col = currentPalette[Math.floor(Math.random() * currentPalette.length)];
      cols[i * 3] = col.r;
      cols[i * 3 + 1] = col.g;
      cols[i * 3 + 2] = col.b;

      // Size of each particle (slightly randomized but fine and small)
      szs[i] = 0.04 + Math.random() * 0.08;
      // Slow, steady speed factor for each particle to keep movement calm and consistent
      spds[i] = 0.3 + Math.random() * 0.7;
    }

    return [basePos, pos, cols, szs, spds];
  }, [isLightTheme]);

  useFrame((state) => {


    const { clock, pointer, camera } = state;
    const time = clock.getElapsedTime();
    const scrollY = window.scrollY || 0;

    // Calculate mouse velocity/speed
    const deltaMouse = pointer.distanceTo(lastMouse.current);
    // Lerp to smooth it out (decay velocity)
    mouseVelocity.current = THREE.MathUtils.lerp(mouseVelocity.current, deltaMouse * 15.0, 0.08);
    lastMouse.current.copy(pointer);

    // Update particle positions in JS
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.getAttribute('position');
      const array = posAttr.array;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const baseX = basePositions[i3];
        const baseY = basePositions[i3 + 1];
        const baseZ = basePositions[i3 + 2];
        const speed = speeds[i];

        // 1. Move at warp speed (light speed) along Z towards the camera.
        // Camera is at Z = 8. We wrap particles when they reach Z = 6 to avoid clipping.
        // The Z range is from -30.0 to 6.0.
        const zMin = -30.0;
        const zMax = 6.0;
        const zRange = zMax - zMin;

        let x = baseX;
        // Move along the Z axis at a slightly increased, elegant speed
        let z = baseZ + speed * time * 2.0;
        // Wrap around using positive modulo logic
        z = zMin + (((z - zMin) % zRange) + zRange) % zRange;

        // 2. Base Y position (no scroll or mouse interaction to keep speed constant)
        let y = baseY;

        array[i3] = x;
        array[i3 + 1] = y;
        array[i3 + 2] = z;
      }
      posAttr.needsUpdate = true;
      if (pointsRef.current) {
        pointsRef.current.geometry.computeBoundingSphere();
      }
    }

    // 2. Rotate background holographic gold wire rings
    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.04;
      ringRef.current.rotation.x = Math.sin(time * 0.08) * 0.15;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.z = -time * 0.06;
      ringRef2.current.rotation.y = Math.cos(time * 0.08) * 0.15;
    }

    // 3. Static warm spotlight (no mouse tracking to keep particles static)
    if (mouseLightRef.current) {
      mouseLightRef.current.position.x = 0;
      mouseLightRef.current.position.y = 0;
    }

    // 4. Cinematic camera viewport (no scroll parallax or cursor drift so background remains completely static)
    const targetCamX = 0;
    const targetCamY = 2;
    const targetCamZ = 8;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.035);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.035);

    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      {/* Background Lights */}
      <ambientLight intensity={0.06} />
      
      {/* Soft static ambient showroom glow */}
      <directionalLight position={[0, 10, -10]} intensity={0.25} color="#e6c35c" />
      <directionalLight position={[-5, -5, -5]} intensity={0.1} color="#ffffff" />

      {/* Mouse Follow Spot Light (Soft Amber Bloom / Glow) */}
      <pointLight
        ref={mouseLightRef}
        position={[0, 0, 4]}
        intensity={6.0}
        distance={12}
        color="#F6D365"
        decay={2.0}
      />

      {/* Luxury Golden Interactive Particles */}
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
          size={isLightTheme ? 0.10 : 0.08}
          vertexColors={true}
          transparent={true}
          opacity={isLightTheme ? 0.65 : 0.80}
          sizeAttenuation={true}
          depthWrite={false}
          blending={isLightTheme ? THREE.NormalBlending : THREE.AdditiveBlending}
          map={particleTexture}
        />
      </points>

    </>
  );
}
