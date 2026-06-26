import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Custom GLSL Shaders for the luxury golden particle showroom background
const GoldParticleShader = {
  uniforms: {
    uTime: { value: 0 },
    uScrollY: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  },
  vertexShader: `
    uniform float uTime;
    uniform float uScrollY;
    uniform vec2 uMouse;
    attribute float aSize;
    attribute float aSpeed;
    attribute vec3 aColor;
    varying vec3 vColor;
    varying float vAlpha;

    void main() {
      vec3 pos = position;
      
      // 1. Slow, elegant floating motion in 3D space
      pos.y += sin(uTime * 0.12 * aSpeed + pos.x) * 0.45;
      pos.x += cos(uTime * 0.08 * aSpeed + pos.y) * 0.35;
      pos.z += sin(uTime * 0.06 * aSpeed) * 0.35;
      
      // 2. Parallax mouse attraction: particles near cursor shift softly towards it
      // Map mouse coordinates (-1 to 1) to approximate 3D grid space (~10x6 range)
      vec2 targetMouse = uMouse * vec2(10.0, 6.0);
      float distToMouse = distance(pos.xy, targetMouse);
      
      if (distToMouse < 6.5) {
        float force = (6.5 - distToMouse) / 6.5;
        // Float softly in direction of cursor
        pos.xy += normalize(targetMouse - pos.xy) * force * 0.4 * aSpeed;
      }
      
      // 3. Scroll parallax offset integration
      pos.y += uScrollY * 0.0035;
      
      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_Position = projectionMatrix * mvPosition;
      
      // 4. Perspective size attenuation (larger when closer, smaller far away)
      gl_PointSize = aSize * (350.0 / -mvPosition.z);
      
      vColor = aColor;
      
      // 5. Depth fade alpha (fades out if they get too close to the camera lens or drift too deep)
      vAlpha = smoothstep(-15.0, -9.0, pos.z) * (1.0 - smoothstep(-4.5, -2.0, pos.z));
    }
  `,
  fragmentShader: `
    varying vec3 vColor;
    varying float vAlpha;

    void main() {
      // Create soft, round glowing halos for particles
      vec2 coord = gl_PointCoord - vec2(0.5);
      float dist = length(coord);
      if (dist > 0.5) discard;
      
      // Ambient radial glow gradient
      float glow = smoothstep(0.5, 0.05, dist);
      // High-intensity central hot-spot
      float core = smoothstep(0.15, 0.0, dist) * 1.6;
      
      float finalOpacity = (glow + core) * vAlpha * 0.75;
      
      gl_FragColor = vec4(vColor, finalOpacity);
    }
  `
};


export default function ThreeBackground({ isLightTheme }) {
  const ringRef = useRef(null);
  const ringRef2 = useRef(null);
  const mouseLightRef = useRef(null);
  const pointsRef = useRef(null);

  // 1. Create memoized shader uniforms to prevent recreation on re-render
  const particleUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uScrollY: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  }), []);

  // 2. Generate random gold particle attributes in 3D space
  const particleCount = 280;
  const [positions, colors, sizes, speeds] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);
    const szs = new Float32Array(particleCount);
    const spds = new Float32Array(particleCount);

    // Luxury amber/gold color palettes
    const goldPalette = [
      new THREE.Color('#D4AF37'), // Classic Gold
      new THREE.Color('#F6D365'), // Soft Gold / Champagne
      new THREE.Color('#B8860B'), // Dark Goldenrod / Amber
    ];

    for (let i = 0; i < particleCount; i++) {
      // Evenly distributed in 3D box range: X[-10, 10], Y[-6, 6], Z[-14, -2]
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = -Math.random() * 12 - 2;

      // Assign a random luxury gold color
      const col = goldPalette[Math.floor(Math.random() * goldPalette.length)];
      cols[i * 3] = col.r;
      cols[i * 3 + 1] = col.g;
      cols[i * 3 + 2] = col.b;

      // Mix of sizes: 65% small, 25% medium, 10% large
      const rand = Math.random();
      if (rand < 0.65) {
        szs[i] = 0.15 + Math.random() * 0.1; // Small
      } else if (rand < 0.9) {
        szs[i] = 0.28 + Math.random() * 0.12; // Medium
      } else {
        szs[i] = 0.45 + Math.random() * 0.15; // Large
      }

      // Floating drift speed
      spds[i] = 0.4 + Math.random() * 0.6;
    }

    return [pos, cols, szs, spds];
  }, []);

  useFrame((state) => {
    const { clock, pointer, camera } = state;
    const time = clock.getElapsedTime();

    // 1. Update gold particle shader uniforms
    particleUniforms.uTime.value = time;
    
    const scrollY = window.scrollY || 0;
    particleUniforms.uScrollY.value = scrollY;
    
    // Lerp mouse coordinates in uniforms for silky-smooth particle attraction response
    particleUniforms.uMouse.value.x = THREE.MathUtils.lerp(particleUniforms.uMouse.value.x, pointer.x, 0.05);
    particleUniforms.uMouse.value.y = THREE.MathUtils.lerp(particleUniforms.uMouse.value.y, pointer.y, 0.05);

    // 2. Rotate background holographic gold wire rings
    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.04;
      ringRef.current.rotation.x = Math.sin(time * 0.08) * 0.15;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.z = -time * 0.06;
      ringRef2.current.rotation.y = Math.cos(time * 0.08) * 0.15;
    }

    // 3. Mouse-responsive warm spotlight follow mapping
    if (mouseLightRef.current) {
      const targetX = pointer.x * 6.5;
      const targetY = pointer.y * 4.5;
      mouseLightRef.current.position.x = THREE.MathUtils.lerp(mouseLightRef.current.position.x, targetX, 0.06);
      mouseLightRef.current.position.y = THREE.MathUtils.lerp(mouseLightRef.current.position.y, targetY, 0.06);
    }

    // 4. Cinematic camera viewport drift and scroll parallax (tilts & rotates on cursor)
    const targetCamX = pointer.x * 1.5;
    const targetCamY = 2 + pointer.y * 1.0 - (scrollY * 0.005);
    const targetCamZ = 8 + (scrollY * 0.0015);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.035);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.035);

    camera.lookAt(0, -scrollY * 0.0025, 0);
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
      {!isLightTheme && (
        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[positions, 3]}
            />
            <bufferAttribute
              attach="attributes-aColor"
              args={[colors, 3]}
            />
            <bufferAttribute
              attach="attributes-aSize"
              args={[sizes, 1]}
            />
            <bufferAttribute
              attach="attributes-aSpeed"
              args={[speeds, 1]}
            />
          </bufferGeometry>
          <shaderMaterial
            vertexShader={GoldParticleShader.vertexShader}
            fragmentShader={GoldParticleShader.fragmentShader}
            uniforms={particleUniforms}
            transparent={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      )}

      {/* Elegant Concentric Gold Rings */}
      <mesh ref={ringRef} position={[0, 0, -6]}>
        <ringGeometry args={[6.0, 6.04, 64]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.03} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ringRef2} position={[0, 0, -5.8]}>
        <ringGeometry args={[4.2, 4.22, 64]} />
        <meshBasicMaterial color="#e6c35c" transparent opacity={0.02} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Volumetric ambient gold light ray simulations */}
      <mesh position={[-4, 4, -8]} rotation={[0.5, 0, 0.4]}>
        <cylinderGeometry args={[0.01, 1.5, 12, 32]} />
        <meshBasicMaterial
          color="#e6c35c"
          transparent
          opacity={0.02}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[4, 4, -8]} rotation={[0.5, 0, -0.4]}>
        <cylinderGeometry args={[0.01, 1.5, 12, 32]} />
        <meshBasicMaterial
          color="#D4AF37"
          transparent
          opacity={0.02}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}
