import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

// Custom GLSL Shaders for the futuristic energy waves
const WaveShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uColorBlue: { value: new THREE.Color('#00f0ff') },
    uColorPurple: { value: new THREE.Color('#7000ff') },
  },
  vertexShader: `
    uniform float uTime;
    varying vec2 vUv;
    varying float vElevation;
    
    // Classic 3D Noise by Ashima Arts
    vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
    vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
    
    float snoise(vec3 v){
      const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
      const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
    
      vec3 i  = floor(v + dot(v, C.yyy) );
      vec3 x0 =   v - i + dot(i, C.xxx) ;
    
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min( g.xyz, l.zxy );
      vec3 i2 = max( g.xyz, l.zxy );
    
      vec3 x1 = x0 - i1 + 1.0 * C.xxx;
      vec3 x2 = x0 - i2 + 2.0 * C.xxx;
      vec3 x3 = x0 - D.yyy;
    
      i = mod(i, 289.0 );
      vec4 p = permute( permute( permute(
                 i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
               + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
               + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
    
      float n_ = 0.142857142857;
      vec3  ns = n_ * D.wyz - D.xzx;
    
      vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
    
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_ );
    
      vec4 x = x_ *ns.x + ns.yyyy;
      vec4 y = y_ *ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
    
      vec4 b0 = vec4( x.xy, y.xy );
      vec4 b1 = vec4( x.zw, y.zw );
    
      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
    
      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
    
      vec3 p0 = vec3(a0.xy,h.x);
      vec3 p1 = vec3(a0.zw,h.y);
      vec3 p2 = vec3(a1.xy,h.z);
      vec3 p3 = vec3(a1.zw,h.w);
    
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;
    
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                    dot(p2,x2), dot(p3,x3) ) );
    }

    void main() {
      vUv = uv;
      
      // Calculate waving displacement using snoise
      vec3 noisePos = vec3(position.x * 0.15, position.y * 0.15 + uTime * 0.2, uTime * 0.1);
      float elevation = snoise(noisePos) * 1.5;
      
      // Displace position along normal (which is Z in planeGeometry)
      vec3 newPosition = position;
      newPosition.z += elevation;
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
      
      vElevation = elevation;
    }
  `,
  fragmentShader: `
    uniform vec3 uColorBlue;
    uniform vec3 uColorPurple;
    varying vec2 vUv;
    varying float vElevation;

    void main() {
      // Color mix based on height elevation
      float mixStrength = (vElevation + 1.5) / 3.0;
      vec3 color = mix(uColorPurple, uColorBlue, mixStrength);
      
      // Add subtle grid effect using uv coordinates
      float gridX = step(0.98, fract(vUv.x * 40.0));
      float gridY = step(0.98, fract(vUv.y * 40.0));
      float grid = max(gridX, gridY);
      
      // Wireframe glow intensity
      vec3 finalColor = color;
      if (grid > 0.1) {
        finalColor += vec3(0.4); // Highlight grid lines
      }
      
      // Fade out at the edges for smooth blending
      float distanceToCenter = length(vUv - vec2(0.5));
      float alpha = smoothstep(0.8, 0.2, distanceToCenter) * 0.45;
      
      gl_FragColor = vec4(finalColor, alpha);
    }
  `
};

export default function ThreeBackground() {
  const meshRef = useRef(null);
  const ringRef = useRef(null);
  const ringRef2 = useRef(null);
  const mouseLightRef = useRef(null);
  

  // Create memoized shader uniforms to prevent recreation on re-render
  const uniforms = useMemo(() => WaveShaderMaterial.uniforms, []);

  useFrame((state) => {
    const { clock, pointer, camera } = state;
    const time = clock.getElapsedTime();

    // 1. Animate GPU energy wave shader time uniform
    if (meshRef.current) {
      meshRef.current.material.uniforms.uTime.value = time;
    }

    // 2. Rotate background holographic rings
    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.05;
      ringRef.current.rotation.x = Math.sin(time * 0.1) * 0.2;
    }
    if (ringRef.current2) {
      ringRef.current2.rotation.z = -time * 0.08;
      ringRef.current2.rotation.y = Math.cos(time * 0.1) * 0.2;
    }

    // 3. Mouse-responsive spotlight mapping (normalized coordinates to 3D space)
    if (mouseLightRef.current) {
      // Lerp light position to follow mouse smoothly
      const targetX = pointer.x * 6;
      const targetY = pointer.y * 4;
      mouseLightRef.current.position.x = THREE.MathUtils.lerp(mouseLightRef.current.position.x, targetX, 0.08);
      mouseLightRef.current.position.y = THREE.MathUtils.lerp(mouseLightRef.current.position.y, targetY, 0.08);
    }

    // 4. Cinematic camera drift and scroll parallax
    const scrollY = window.scrollY || 0;
    // Calculate targets
    const targetCamX = pointer.x * 1.8;
    const targetCamY = 2 + pointer.y * 1.2 - (scrollY * 0.006); // Moves camera down as user scrolls down
    const targetCamZ = 8 + (scrollY * 0.002); // Recedes camera slightly on scroll for depth

    // Smoothly interpolate camera coordinates
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.04);

    // Keep camera focused on the center
    camera.lookAt(0, -scrollY * 0.003, 0);
  });

  return (
    <>
      {/* Background Lights */}
      <ambientLight intensity={0.15} />
      
      {/* Ambient static deep glow lights */}
      <directionalLight position={[5, 10, -5]} intensity={0.3} color="#7000ff" />
      <directionalLight position={[-5, -5, -5]} intensity={0.2} color="#00f0ff" />

      {/* Mouse Follow Spot Light */}
      <pointLight
        ref={mouseLightRef}
        position={[0, 0, 4]}
        intensity={10.0}
        distance={15}
        color="#00f0ff"
        decay={2}
      />

      {/* High-Performance Starfield Background */}
      <Stars 
        radius={120} 
        depth={60} 
        count={2200} 
        factor={6} 
        saturation={0.5} 
        fade 
        speed={1.5} 
      />

      {/* Futuristic GPU Energy Waves Terrain */}
      <mesh
        ref={meshRef}
        rotation={[-Math.PI / 2.2, 0, 0]}
        position={[0, -2.5, -4]}
      >
        <planeGeometry args={[45, 45, 64, 64]} />
        <shaderMaterial
          vertexShader={WaveShaderMaterial.vertexShader}
          fragmentShader={WaveShaderMaterial.fragmentShader}
          uniforms={uniforms}
          transparent={true}
          depthWrite={false}
          wireframe={true}
        />
      </mesh>

      {/* Concentric Holographic Rings */}
      <mesh ref={ringRef} position={[0, 0, -6]}>
        <ringGeometry args={[6.0, 6.05, 64]} />
        <meshBasicMaterial color="#7000ff" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ringRef2} position={[0, 0, -5.8]}>
        <ringGeometry args={[4.2, 4.23, 64]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Dynamic light rays (volumetric light beam simulations) */}
      <mesh position={[-4, 4, -8]} rotation={[0.5, 0, 0.4]}>
        <cylinderGeometry args={[0.01, 1.5, 12, 32]} />
        <meshBasicMaterial
          color="#7000ff"
          transparent
          opacity={0.06}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[4, 4, -8]} rotation={[0.5, 0, -0.4]}>
        <cylinderGeometry args={[0.01, 1.5, 12, 32]} />
        <meshBasicMaterial
          color="#00f0ff"
          transparent
          opacity={0.05}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}
