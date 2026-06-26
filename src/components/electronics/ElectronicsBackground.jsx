import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

export default function ElectronicsBackground({ isLightTheme }) {
  const pointsRef = useRef(null);
  const plasmaRef = useRef(null);
  const teslaRef = useRef(null);
  const ringsGroupRef = useRef(null);
  const beamRefs = useRef([]);

  // Shaders uniforms
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColorPurple: { value: new THREE.Color('#7000ff') },
    uColorWhite: { value: new THREE.Color('#ffffff') },
  }), []);

  const floorUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColorPurple: { value: new THREE.Color('#7000ff') },
    uColorGold: { value: new THREE.Color('#e6c35c') },
  }), []);

  // 1. Toroidal rings parameters
  const rings = useMemo(() => [
    { position: [-6, 3, -8], args: [2.0, 0.06, 16, 100], color: '#7000ff', speedX: 0.1, speedY: 0.2 },
    { position: [6, -2, -8], args: [1.6, 0.05, 16, 100], color: '#00f0ff', speedX: -0.15, speedY: 0.1 },
    { position: [-2, -3, -9], args: [1.8, 0.05, 16, 100], color: '#e6c35c', speedX: 0.2, speedY: -0.15 },
  ], []);

  // 2. Loop-traveling spark particles setup (600 count)
  const count = 600;
  const [particlePositions, particlePaths] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const paths = [];
    for (let i = 0; i < count; i++) {
      const radius = Math.random() * 3.5 + 0.8;
      const speed = (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1);
      const angle = Math.random() * Math.PI * 2;
      const center = [
        (Math.random() - 0.5) * 18,        // X
        (Math.random() - 0.5) * 10 + 2,    // Y
        -Math.random() * 10 - 2,           // Z
      ];
      paths.push({ radius, speed, angle, center });
      pos[i * 3] = center[0] + Math.cos(angle) * radius;
      pos[i * 3 + 1] = center[1] + Math.sin(angle) * radius;
      pos[i * 3 + 2] = center[2];
    }
    return [pos, paths];
  }, []);

  useFrame((state) => {
    const { pointer, clock, camera } = state;
    const time = clock.getElapsedTime();

    // Update shaders uTime
    uniforms.uTime.value = time;
    floorUniforms.uTime.value = time;

    // A. Animate plasma wave sheet backplane
    if (plasmaRef.current) {
      plasmaRef.current.rotation.y = Math.sin(time * 0.15) * 0.05;
      plasmaRef.current.rotation.x = Math.cos(time * 0.1) * 0.03;
    }

    // B. Rotate Tesla coil frames
    if (teslaRef.current) {
      teslaRef.current.rotation.y = time * 0.12;
      // Oscillating glow pulse
      const tGlow = 0.05 + Math.sin(time * 3.0) * 0.03;
      teslaRef.current.children[2].material.opacity = tGlow;
    }

    // C. Rotate toroidal rings
    if (ringsGroupRef.current) {
      ringsGroupRef.current.children.forEach((mesh, idx) => {
        const params = rings[idx];
        if (mesh && params) {
          mesh.rotation.x = time * params.speedX;
          mesh.rotation.y = time * params.speedY;
          // Emissive intensity flash
          mesh.material.emissiveIntensity = 1.0 + Math.sin(time * 4.0 + idx) * 0.5;
        }
      });
    }

    // D. Sway light beams
    beamRefs.current.forEach((beam, idx) => {
      if (beam) {
        beam.rotation.z = Math.sin(time * 0.3 + idx) * 0.08 + (idx === 0 ? 0.25 : -0.25);
      }
    });

    // E. Loop motion for spark particles
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.getAttribute('position');
      const array = posAttr.array;
      for (let i = 0; i < count; i++) {
        const path = particlePaths[i];
        path.angle += path.speed;

        array[i * 3] = path.center[0] + Math.cos(path.angle) * path.radius;
        array[i * 3 + 1] = path.center[1] + Math.sin(path.angle) * path.radius;
        array[i * 3 + 2] = path.center[2] + Math.sin(time * 0.5 + i) * 0.15;
      }
      posAttr.needsUpdate = true;
    }

    // F. Parallax Scroll + Camera breathing zoom oscillation
    const scrollY = window.scrollY || 0;
    const breathe = Math.sin(time * 0.25) * 0.35; // camera breathe range ~0.70m
    const targetCamX = pointer.x * 1.5;
    const targetCamY = 1.2 + pointer.y * 0.6 - (scrollY * 0.005);
    const targetCamZ = 8.5 + breathe + (scrollY * 0.002);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.04);
    camera.lookAt(0, -scrollY * 0.002, 0);
  });

  return (
    <>
      {/* Background Lights */}
      <ambientLight intensity={0.16} />
      <directionalLight position={[10, 10, -5]} intensity={0.4} color="#7000ff" />
      <directionalLight position={[-10, -5, -5]} intensity={0.3} color="#00f0ff" />
      <directionalLight position={[0, -5, 0]} intensity={0.2} color="#e6c35c" />

      {/* Dynamic Star backdrop */}
      {!isLightTheme && (
        <Stars 
          radius={110} 
          depth={50} 
          count={2000} 
          factor={5.0} 
          saturation={0.5} 
          fade 
          speed={1.0} 
        />
      )}

      {/* Volumetric Purple/White Light Shafts */}
      <mesh 
        ref={(el) => (beamRefs.current[0] = el)} 
        position={[-6, 5, -11]} 
        rotation={[0.4, 0, 0.25]}
      >
        <cylinderGeometry args={[0.02, 2.0, 18, 32]} />
        <meshBasicMaterial
          color="#7000ff"
          transparent
          opacity={0.06}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh 
        ref={(el) => (beamRefs.current[1] = el)} 
        position={[6, 5, -11]} 
        rotation={[0.4, 0, -0.25]}
      >
        <cylinderGeometry args={[0.02, 2.0, 18, 32]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.04}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Undulating Waving Plasma Sheet */}
      <mesh
        ref={plasmaRef}
        position={[0, 2, -10]}
        rotation={[0.2, 0, 0]}
      >
        <planeGeometry args={[32, 18, 48, 48]} />
        <shaderMaterial
          vertexShader={`
            varying vec2 vUv;
            varying float vElevation;
            uniform float uTime;
            void main() {
              vUv = uv;
              float elevation = sin(position.x * 0.35 + uTime * 1.4) * cos(position.y * 0.35 + uTime * 0.9) * 0.55;
              vec3 newPos = position;
              newPos.z += elevation;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
              vElevation = elevation;
            }
          `}
          fragmentShader={`
            varying vec2 vUv;
            varying float vElevation;
            uniform float uTime;
            uniform vec3 uColorPurple;
            uniform vec3 uColorWhite;
            void main() {
              float intensity = (vElevation + 0.55) / 1.1;
              vec3 color = mix(uColorPurple, uColorWhite, intensity * 0.5);
              float fade = smoothstep(0.8, 0.25, length(vUv - vec2(0.5)));
              gl_FragColor = vec4(color, fade * 0.16);
            }
          `}
          uniforms={uniforms}
          transparent={true}
          depthWrite={false}
          wireframe={true}
        />
      </mesh>

      {/* Tesla Coil Energy Structures */}
      <group ref={teslaRef} position={[0, 4, -13]}>
        <mesh>
          <cylinderGeometry args={[1.6, 1.6, 8, 16, 8, true]} />
          <meshBasicMaterial color="#7000ff" wireframe transparent opacity={0.16} />
        </mesh>
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <cylinderGeometry args={[1.2, 1.2, 8, 16, 8, true]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.1} />
        </mesh>
        {/* Top discharge sphere */}
        <mesh position={[0, 4.3, 0]}>
          <sphereGeometry args={[2.2, 16, 16]} />
          <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.08} />
        </mesh>
      </group>

      {/* Shiny Toroidal Energy Rings */}
      <group ref={ringsGroupRef}>
        {rings.map((ring, idx) => (
          <mesh key={idx} position={ring.position}>
            <torusGeometry args={ring.args} />
            <meshStandardMaterial 
              metalness={0.9} 
              roughness={0.08} 
              color={ring.color} 
              emissive={ring.color} 
              emissiveIntensity={1.0} 
            />
          </mesh>
        ))}
      </group>

      {/* Loop Spark Particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#ffffff"
          transparent
          opacity={0.65}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Glowing Circuit Board Floor Grid */}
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
            uniform vec3 uColorPurple;
            uniform vec3 uColorGold;

            void main() {
              // Scale coordinates for dense grid
              vec2 gridUv = vUv * 60.0;
              
              // Basic grid lines
              float gridX = step(0.98, fract(gridUv.x));
              float gridY = step(0.98, fract(gridUv.y));
              float grid = max(gridX, gridY);
              
              // Microcircuit traces - paths with current moving along them
              float trace1 = step(0.992, fract(gridUv.x * 0.3 - uTime * 0.12)) * step(0.7, sin(gridUv.y * 0.15));
              float trace2 = step(0.992, fract(gridUv.y * 0.3 - uTime * 0.1)) * step(0.7, cos(gridUv.x * 0.15));
              float traces = max(trace1, trace2);
              
              // Fades
              float depthFade = smoothstep(0.0, 0.9, vUv.y);
              float edgeFade = smoothstep(0.5, 0.1, abs(vUv.x - 0.5));
              
              // Mix colors: grid gets purple, moving traces get gold/neon-white
              vec3 gridColor = uColorPurple * 0.2;
              vec3 traceColor = mix(uColorGold, vec3(1.0), sin(uTime * 5.0) * 0.5 + 0.5);
              
              vec3 finalColor = gridColor * grid + traceColor * traces * 2.0;
              float alpha = (grid * 0.12 + traces * 0.7) * depthFade * edgeFade * 0.45;
              
              gl_FragColor = vec4(finalColor, alpha);
            }
          `}
          uniforms={floorUniforms}
          transparent={true}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}
