import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FurnitureBackground({ isLightTheme }) {
  const dustRef = useRef(null);
  const archesRef = useRef(null);
  const shelvesRef = useRef(null);
  const bokehGroupRef = useRef(null);
  const beamRefs = useRef([]);

  // 1. Generate bokeh orbs parameters (10 warm spheres in the background)
  const bokehs = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 10; i++) {
      arr.push({
        position: [
          (Math.random() - 0.5) * 20,       // X
          (Math.random() - 0.5) * 12 + 1,   // Y
          -Math.random() * 8 - 6,           // Z: mid-ground
        ],
        size: Math.random() * 0.6 + 0.3,
        color: Math.random() > 0.5 ? '#ffa64d' : '#ffe4b5', // warm amber vs peach
        opacity: Math.random() * 0.15 + 0.05,
        speed: Math.random() * 0.5 + 0.2,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, []);

  // 2. Generate 400 slow-floating dust motes
  const count = 400;
  const [dustPositions, dustSpeeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;        // X
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;    // Y
      pos[i * 3 + 2] = -Math.random() * 12 - 2;       // Z
      spd[i * 3] = (Math.random() - 0.5) * 0.001;      // dx
      spd[i * 3 + 1] = (Math.random() * 0.002 + 0.0015); // dy (slow float up)
      spd[i * 3 + 2] = (Math.random() - 0.5) * 0.001;  // dz
    }
    return [pos, spd];
  }, []);

  useFrame((state) => {
    const { pointer, clock, camera } = state;
    const time = clock.getElapsedTime();

    // A. Animate dust motes floating up
    if (dustRef.current) {
      const posAttr = dustRef.current.geometry.getAttribute('position');
      const array = posAttr.array;
      for (let i = 0; i < count; i++) {
        array[i * 3] += dustSpeeds[i * 3];
        array[i * 3 + 1] += dustSpeeds[i * 3 + 1];
        array[i * 3 + 2] += dustSpeeds[i * 3 + 2];

        // Reset to bottom if floats too high
        if (array[i * 3 + 1] > 6) {
          array[i * 3 + 1] = -6;
          array[i * 3] = (Math.random() - 0.5) * 16;
        }
      }
      posAttr.needsUpdate = true;
    }

    // B. Sway light shafts
    beamRefs.current.forEach((beam, idx) => {
      if (beam) {
        beam.rotation.z = Math.sin(time * 0.2 + idx) * 0.05 + (idx === 0 ? 0.3 : -0.3);
      }
    });

    // C. Slow float for bokeh orbs
    if (bokehGroupRef.current) {
      bokehGroupRef.current.children.forEach((mesh, idx) => {
        const item = bokehs[idx];
        if (mesh && item) {
          mesh.position.y = item.position[1] + Math.sin(time * item.speed + item.phase) * 0.4;
          mesh.position.x = item.position[0] + Math.cos(time * 0.2 + item.phase) * 0.2;
        }
      });
    }

    // D. Slow float/spin for background shelves/arches
    if (archesRef.current) {
      archesRef.current.rotation.y = time * 0.03;
    }
    if (shelvesRef.current) {
      shelvesRef.current.rotation.y = -time * 0.02;
      shelvesRef.current.position.y = -1.0 + Math.sin(time * 0.4) * 0.1;
    }

    // E. Horizontal Cinematic Camera Sweep Arc + Mouse Parallax + Scroll Parallax
    const scrollY = window.scrollY || 0;
    const arcAngle = time * 0.025; // slow circular arc movement
    const targetCamX = Math.sin(arcAngle) * 1.5 + pointer.x * 1.2;
    const targetCamY = 1.0 + pointer.y * 0.5 - (scrollY * 0.004);
    const targetCamZ = 8.5 + Math.cos(arcAngle) * 0.4 + (scrollY * 0.001);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.04);
    camera.lookAt(0, -scrollY * 0.0015, -2);
  });

  return (
    <>
      {/* Warm Showroom Ambient Lights */}
      <ambientLight intensity={0.7} color="#fffcf2" />
      <directionalLight position={[5, 12, 5]} intensity={0.8} color="#ffe8cc" castShadow />
      <directionalLight position={[-5, 5, -5]} intensity={0.4} color="#f5f0e6" />
      <pointLight position={[0, 4, -4]} intensity={2.0} color="#ffa500" distance={10} decay={2} />

      {/* Volumetric Warm Golden Light Shafts */}
      <mesh 
        ref={(el) => (beamRefs.current[0] = el)} 
        position={[-4, 6, -9]} 
        rotation={[0.3, 0, 0.3]}
      >
        <cylinderGeometry args={[0.02, 2.5, 18, 32]} />
        <meshBasicMaterial
          color="#ffe2b3"
          transparent
          opacity={0.05}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh 
        ref={(el) => (beamRefs.current[1] = el)} 
        position={[4, 6, -9]} 
        rotation={[0.3, 0, -0.3]}
      >
        <cylinderGeometry args={[0.02, 2.5, 18, 32]} />
        <meshBasicMaterial
          color="#ffe2b3"
          transparent
          opacity={0.04}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Floating Architectural Arches in the Background */}
      <group ref={archesRef} position={[0, 2, -14]}>
        {/* Large abstract arch 1 */}
        <mesh position={[-5, -1, 0]} rotation={[0, 0, 0]}>
          <ringGeometry args={[3.5, 3.7, 64, 1, 0, Math.PI]} />
          <meshStandardMaterial color="#ebdcb9" roughness={0.6} metalness={0.1} side={THREE.DoubleSide} />
        </mesh>
        {/* Large abstract arch 2 */}
        <mesh position={[5, -1, -2]} rotation={[0, Math.PI / 4, 0]}>
          <ringGeometry args={[3.0, 3.2, 64, 1, 0, Math.PI]} />
          <meshStandardMaterial color="#dfcc9f" roughness={0.6} metalness={0.1} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Floating Wooden Shelving Structures */}
      <group ref={shelvesRef} position={[0, -1.0, -10]}>
        {/* Shelf plank 1 */}
        <mesh position={[-3, 1.5, -2]} rotation={[0.2, 0.5, 0.1]}>
          <boxGeometry args={[4.0, 0.1, 1.2]} />
          <meshStandardMaterial color="#8b5a2b" roughness={0.4} metalness={0.1} />
        </mesh>
        {/* Shelf plank 2 */}
        <mesh position={[3, 2.5, -3]} rotation={[-0.15, -0.4, 0.1]}>
          <boxGeometry args={[3.2, 0.08, 1.0]} />
          <meshStandardMaterial color="#a0522d" roughness={0.4} metalness={0.1} />
        </mesh>
        {/* Abstract Sofa Silhouette Blocks */}
        <mesh position={[-4, -0.6, -1]} rotation={[0, 0.4, 0]}>
          <boxGeometry args={[2.5, 0.8, 1.5]} />
          <meshStandardMaterial color="#ebdcb9" roughness={0.8} metalness={0.0} />
        </mesh>
      </group>

      {/* Warm Ambient Bokeh Orbs */}
      <group ref={bokehGroupRef}>
        {bokehs.map((orb, idx) => (
          <mesh key={idx} position={orb.position}>
            <sphereGeometry args={[orb.size, 16, 16]} />
            <meshBasicMaterial
              color={orb.color}
              transparent
              opacity={orb.opacity}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* Slow-Drifting Dust Motes */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#ffeed9"
          transparent
          opacity={0.8}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Shiny Glossy Ivory Floor Plane */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -3.8, -4]}
      >
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial
          color={isLightTheme ? "#FAF6EE" : "#030305"}
          roughness={0.15}
          metalness={0.08}
          roughnessMap={null}
        />
      </mesh>
    </>
  );
}
