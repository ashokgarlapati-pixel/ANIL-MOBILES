import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

export default function MobilesBackground({ isLightTheme }) {
  const mouseLightRef = useRef(null);
  const pulse1Ref = useRef(null);
  const pulse2Ref = useRef(null);
  const pointsRef = useRef(null);
  const ringRefs = useRef([]);
  const phoneRefs = useRef([]);
  const beamRefs = useRef([]);

  // Create memoized uniforms for the custom floor shader
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColorBlue: { value: new THREE.Color('#00f0ff') },
    uColorPurple: { value: new THREE.Color('#7000ff') },
  }), []);

  // 1. Generate 12 unique holographic ring portals with varying sizes, positions, and rotation speeds
  const rings = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 12; i++) {
      const radius = Math.random() * 1.5 + 1.2;
      arr.push({
        position: [
          (Math.random() - 0.5) * 16,        // X: -8 to 8
          (Math.random() - 0.5) * 10,        // Y: -5 to 5
          -Math.random() * 12 - 3,           // Z: -3 to -15
        ],
        innerRadius: radius,
        outerRadius: radius + 0.03,
        rotSpeedX: (Math.random() - 0.5) * 0.15,
        rotSpeedY: (Math.random() - 0.5) * 0.15,
        rotSpeedZ: (Math.random() - 0.5) * 0.25,
        color: Math.random() > 0.5 ? '#00f0ff' : '#7000ff',
        opacity: Math.random() * 0.25 + 0.08,
      });
    }
    return arr;
  }, []);

  // 2. Generate 6 abstract phone silhouettes for the background
  const phones = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 6; i++) {
      arr.push({
        position: [
          (Math.random() - 0.5) * 22,        // X
          (Math.random() - 0.5) * 12 + 1,    // Y
          -Math.random() * 10 - 12,          // Z: far background
        ],
        scale: [1.8, 3.8, 0.15],
        rotSpeed: (Math.random() - 0.5) * 0.1,
        color: Math.random() > 0.5 ? '#00f0ff' : '#7000ff',
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, []);

  // 3. Generate 1800 rising cyan/blue particles
  const count = 1800;
  const [particlePositions, particleSpeeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;      // X
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;  // Y
      pos[i * 3 + 2] = -Math.random() * 15 - 1;     // Z
      spd[i] = Math.random() * 0.02 + 0.015;        // Rise speed
    }
    return [pos, spd];
  }, []);

  useFrame((state) => {
    const { pointer, clock, camera } = state;
    const time = clock.getElapsedTime();

    // Update floor shader uniform
    uniforms.uTime.value = time;

    // A. Smoothly lerp mouse spotlight
    if (mouseLightRef.current) {
      const targetX = pointer.x * 6;
      const targetY = pointer.y * 4;
      mouseLightRef.current.position.x = THREE.MathUtils.lerp(mouseLightRef.current.position.x, targetX, 0.08);
      mouseLightRef.current.position.y = THREE.MathUtils.lerp(mouseLightRef.current.position.y, targetY, 0.08);
    }

    // B. Animate ring rotations
    ringRefs.current.forEach((ring, idx) => {
      if (ring && rings[idx]) {
        ring.rotation.x = time * rings[idx].rotSpeedX;
        ring.rotation.y = time * rings[idx].rotSpeedY;
        ring.rotation.z = time * rings[idx].rotSpeedZ;
      }
    });

    // C. Animate phone silhouettes (rotation & scale pulsing)
    phoneRefs.current.forEach((phone, idx) => {
      if (phone && phones[idx]) {
        phone.rotation.y = time * phones[idx].rotSpeed;
        phone.rotation.x = Math.sin(time * 0.5 + idx) * 0.2;
        // Subtle floating pulse
        const pulse = 1.0 + Math.sin(time * 1.5 + phones[idx].pulseOffset) * 0.05;
        phone.scale.set(1.8 * pulse, 3.8 * pulse, 0.15 * pulse);
      }
    });

    // D. Animate volumetric light beams swaying
    beamRefs.current.forEach((beam, idx) => {
      if (beam) {
        beam.rotation.z = Math.sin(time * 0.4 + idx) * 0.1 + (idx === 0 ? 0.2 : idx === 1 ? -0.2 : 0);
      }
    });

    // E. Animate energy pulse waves expanding outward
    if (pulse1Ref.current) {
      const p1 = pulse1Ref.current;
      p1.scale.x += 0.03;
      p1.scale.y += 0.03;
      p1.material.opacity = Math.max(0, 0.4 - (p1.scale.x - 1) * 0.06);
      if (p1.scale.x > 8.0) {
        p1.scale.set(1, 1, 1);
      }
    }
    if (pulse2Ref.current) {
      const p2 = pulse2Ref.current;
      p2.scale.x += 0.018;
      p2.scale.y += 0.018;
      p2.material.opacity = Math.max(0, 0.3 - (p2.scale.x - 1) * 0.05);
      if (p2.scale.x > 8.0) {
        p2.scale.set(1, 1, 1);
      }
    }

    // F. Animate particle positions rising upward
    if (pointsRef.current) {
      const positionAttribute = pointsRef.current.geometry.getAttribute('position');
      const array = positionAttribute.array;
      for (let i = 0; i < count; i++) {
        array[i * 3 + 1] += particleSpeeds[i]; // Move upward
        
        // Reset particle if it goes above the viewport
        if (array[i * 3 + 1] > 6) {
          array[i * 3 + 1] = -6;
          array[i * 3] = (Math.random() - 0.5) * 18;
        }
        
        // Subtle drift sway
        array[i * 3] += Math.sin(time * 0.5 + i) * 0.0015;
      }
      positionAttribute.needsUpdate = true;
    }

    // G. Cinematic Camera drift + parallax scroll
    const scrollY = window.scrollY || 0;
    const targetCamX = pointer.x * 1.5;
    const targetCamY = 1.0 + pointer.y * 0.8 - (scrollY * 0.005);
    const targetCamZ = 9.0 + (scrollY * 0.002);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.04);
    camera.lookAt(0, -scrollY * 0.0025, 0);
  });

  return (
    <>
      {/* Background Ambient Setup */}
      <ambientLight intensity={0.18} />
      <directionalLight position={[10, 10, -5]} intensity={0.4} color="#00f0ff" />
      <directionalLight position={[-10, -5, -5]} intensity={0.3} color="#7000ff" />

      {/* Mouse Spotlight */}
      <pointLight
        ref={mouseLightRef}
        position={[0, 0, 4]}
        intensity={9.0}
        distance={15}
        color="#00f0ff"
        decay={2}
      />

      {/* Starfield Backdrop */}
      {!isLightTheme && (
        <Stars 
          radius={110} 
          depth={50} 
          count={2500} 
          factor={5.5} 
          saturation={0.6} 
          fade 
          speed={1.2} 
        />
      )}

      {/* Volumetric Neon-Blue Light Beams */}
      <mesh 
        ref={(el) => (beamRefs.current[0] = el)} 
        position={[-5, 3, -11]} 
        rotation={[0.4, 0, 0.2]}
      >
        <cylinderGeometry args={[0.02, 1.8, 16, 32]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.065}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh 
        ref={(el) => (beamRefs.current[1] = el)} 
        position={[5, 3, -11]} 
        rotation={[0.4, 0, -0.2]}
      >
        <cylinderGeometry args={[0.02, 1.8, 16, 32]} />
        <meshBasicMaterial
          color="#7000ff"
          transparent
          opacity={0.05}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh 
        ref={(el) => (beamRefs.current[2] = el)} 
        position={[0, 2, -13]} 
        rotation={[0.5, 0, 0]}
      >
        <cylinderGeometry args={[0.02, 2.2, 20, 32]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.045}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Holographic Ring Portals */}
      {rings.map((ring, idx) => (
        <mesh
          key={idx}
          ref={(el) => (ringRefs.current[idx] = el)}
          position={ring.position}
        >
          <ringGeometry args={[ring.innerRadius, ring.outerRadius, 64]} />
          <meshBasicMaterial
            color={ring.color}
            transparent
            opacity={ring.opacity}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Abstract Holographic Phone Silhouettes */}
      {phones.map((phone, idx) => (
        <mesh
          key={idx}
          ref={(el) => (phoneRefs.current[idx] = el)}
          position={phone.position}
        >
          <boxGeometry args={[1, 1, 1]} /> {/* Base dimensions scaled in useFrame */}
          <meshBasicMaterial
            color={phone.color}
            transparent
            opacity={0.07}
            wireframe
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Data Particle Stream */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#00f0ff"
          transparent
          opacity={0.55}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Expanding Energy Pulse Waves */}
      <mesh ref={pulse1Ref} position={[0, 0, -5]} rotation={[0, 0, 0]}>
        <ringGeometry args={[0.98, 1.0, 64]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={pulse2Ref} position={[0, 0, -4.8]} rotation={[0, 0, 0]}>
        <ringGeometry args={[0.98, 1.0, 64]} />
        <meshBasicMaterial
          color="#7000ff"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Glowing Circuit Floor Plane */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -3.8, -4]}
      >
        <planeGeometry args={[50, 50]} />
        <shaderMaterial
          vertexShader={`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            varying vec2 vUv;
            uniform float uTime;
            uniform vec3 uColorBlue;
            uniform vec3 uColorPurple;

            void main() {
              // A glowing grid/circuit pattern
              vec2 gridUv = vUv * 40.0;
              
              // Basic grid line intensity
              float gridX = step(0.97, fract(gridUv.x + uTime * 0.05));
              float gridY = step(0.97, fract(gridUv.y + uTime * 0.02));
              float grid = max(gridX, gridY);
              
              // Add secondary, sparser "circuit" lines
              float circuitX = step(0.99, fract(gridUv.x * 0.5 - uTime * 0.08)) * step(0.5, sin(gridUv.y * 0.2));
              float circuitY = step(0.99, fract(gridUv.y * 0.5 - uTime * 0.06)) * step(0.5, cos(gridUv.x * 0.2));
              float circuit = max(circuitX, circuitY);
              
              // Base color fading with distance
              float depthFade = smoothstep(0.0, 0.8, vUv.y);
              
              vec3 baseColor = mix(uColorBlue, uColorPurple, sin(uTime * 0.3) * 0.5 + 0.5);
              vec3 finalColor = baseColor * (grid * 0.25 + circuit * 0.8);
              
              // Fade out at edges and in distance
              float edgeFade = smoothstep(0.5, 0.1, abs(vUv.x - 0.5));
              float alpha = (grid * 0.2 + circuit * 0.55) * depthFade * edgeFade * 0.5;
              
              gl_FragColor = vec4(finalColor, alpha);
            }
          `}
          uniforms={uniforms}
          transparent={true}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}
