import React, { useRef, useEffect, useState } from 'react';
import { View } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { useNavigate } from 'react-router-dom';
import ProductDetailModal from './ProductDetailModal';

gsap.registerPlugin(ScrollTrigger);

// ----------------------------------------------------------------------
// 3D MINI-SCENES FOR EACH CARD (Rendered inside the global canvas context)
// ----------------------------------------------------------------------

// 1. Mobiles 3D Scene: Torus Knot + Holographic Rings
function MobilesScene() {
  const knotRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (knotRef.current) {
      knotRef.current.rotation.x = time * 0.4;
      knotRef.current.rotation.y = time * 0.3;
    }
    if (ringRef1.current) {
      ringRef1.current.rotation.y = -time * 0.5;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.x = time * 0.6;
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]} color="#00f0ff" intensity={5} />
      <pointLight position={[-3, -3, -3]} color="#7000ff" intensity={3} />
      
      {/* Central metallic torus knot */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[0.7, 0.22, 100, 16]} />
        <meshStandardMaterial metalness={0.95} roughness={0.15} color="#00f0ff" />
      </mesh>

      {/* Outer Holographic Ring 1 */}
      <mesh ref={ringRef1} rotation={[Math.PI / 4, 0, 0]}>
        <ringGeometry args={[1.3, 1.33, 64]} />
        <meshBasicMaterial color="#7000ff" transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>

      {/* Outer Holographic Ring 2 */}
      <mesh ref={ringRef2} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
        <ringGeometry args={[1.6, 1.63, 64]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

// 2. Electronics 3D Scene: Waving Neon Particle Grid
function ElectronicsScene() {
  const pointsRef = useRef();
  const particleCount = 400;

  const [positions] = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.3 + Math.random() * 1.5;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (Math.random() - 0.5) * 0.2;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }
    return [pos];
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        const x = posAttr.getX(i);
        const z = posAttr.getZ(i);
        // Create an energy wave ripples effect
        const dist = Math.sqrt(x * x + z * z);
        const newY = Math.sin(dist * 3.0 - time * 4.0) * 0.25;
        posAttr.setY(i, newY);
      }
      posAttr.needsUpdate = true;
      pointsRef.current.rotation.y = time * 0.15;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 2, 0]} color="#7000ff" intensity={8} />
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.045} color="#00f0ff" transparent opacity={0.8} />
      </points>
    </>
  );
}

// 3. Furniture 3D Scene: Modernist Architectural Gold Wireframe
function FurnitureScene() {
  const groupRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.25;
      groupRef.current.rotation.x = Math.sin(time * 0.2) * 0.15;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 4, 2]} color="#e6c35c" intensity={6} />
      <pointLight position={[-2, -2, -2]} color="#ffffff" intensity={2} />

      <group ref={groupRef}>
        {/* Modern chair-like abstract structural wireframes */}
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[1.2, 0.15, 1.2]} />
          <meshStandardMaterial metalness={0.7} roughness={0.2} color="#e6c35c" wireframe />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.8, 4, 1, true]} />
          <meshStandardMaterial metalness={0.8} roughness={0.1} color="#ffffff" wireframe />
        </mesh>
        <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[0.4, 0.08, 8, 32]} />
          <meshStandardMaterial metalness={0.9} roughness={0.1} color="#e6c35c" />
        </mesh>
      </group>
    </>
  );
}

// 4. Jewellery 3D Scene: Shiny Gold Diamond Polyhedron + Swarm
function JewelleryScene() {
  const crystalRef = useRef();
  const swarmRef = useRef();
  const particleCount = 80;

  // Swarm coordinates
  const positions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const dist = 1.0 + Math.random() * 0.6;
      pos[i * 3] = Math.sin(phi) * Math.cos(theta) * dist;
      pos[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * dist;
      pos[i * 3 + 2] = Math.cos(phi) * dist;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (crystalRef.current) {
      crystalRef.current.rotation.y = time * 0.35;
      crystalRef.current.rotation.x = time * 0.2;
      // Hover floating
      crystalRef.current.position.y = Math.sin(time * 1.2) * 0.1;
    }
    if (swarmRef.current) {
      swarmRef.current.rotation.y = -time * 0.15;
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[3, 3, 3]} color="#fff0c2" intensity={6} />
      <pointLight position={[-3, -3, -3]} color="#e6c35c" intensity={4} />

      {/* Highly polished icosahedron gemstone */}
      <mesh ref={crystalRef}>
        <icosahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial metalness={0.95} roughness={0.05} color="#e6c35c" />
      </mesh>

      {/* Floating golden sparkle particles */}
      <points ref={swarmRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.035} color="#fff0c2" transparent opacity={0.7} />
      </points>
    </>
  );
}

// 5. Fashion 3D Scene: Elegant Flowing Silk Wave
function FashionScene() {
  const silkRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (silkRef.current) {
      const posAttr = silkRef.current.geometry.attributes.position;
      const count = posAttr.count;
      
      for (let i = 0; i < count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        
        // Waving formula simulating silk flag
        const wave1 = Math.sin(x * 1.5 - time * 2.0) * 0.18;
        const wave2 = Math.cos(y * 1.5 + time * 1.5) * 0.12;
        posAttr.setZ(i, wave1 + wave2);
      }
      posAttr.needsUpdate = true;
      
      // Gentle rotation
      silkRef.current.rotation.y = time * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 3, 2]} color="#ff007f" intensity={8} />
      <pointLight position={[-2, -3, -2]} color="#7000ff" intensity={4} />

      <mesh ref={silkRef} rotation={[-Math.PI / 4, 0, 0]}>
        <planeGeometry args={[2.0, 1.5, 20, 20]} />
        <meshStandardMaterial
          color="#ff007f"
          roughness={0.2}
          metalness={0.4}
          side={THREE.DoubleSide}
          wireframe={true} // High tech luxury couture representation
        />
      </mesh>
    </>
  );
}

// ----------------------------------------------------------------------
// CATEGORY CARDS DATA & MAIN COMPONENT
// ----------------------------------------------------------------------

const categoriesData = [
  {
    id: 'mobiles',
    title: 'Mobiles',
    emoji: '📱',
    tagline: 'Futuristic flagships & foldable tech',
    accentColor: 'shadow-luxury-blue/20 hover:border-luxury-blue/30',
    glowHex: 'rgba(0, 240, 255, 0.15)',
    scene: <MobilesScene />,
  },
  {
    id: 'electronics',
    title: 'Electronics',
    emoji: '⚡',
    tagline: 'Smart home ecosystem & audio gear',
    accentColor: 'shadow-luxury-purple/20 hover:border-luxury-purple/30',
    glowHex: 'rgba(112, 0, 255, 0.15)',
    scene: <ElectronicsScene />,
  },
  {
    id: 'furniture',
    title: 'Furniture',
    emoji: '🛋️',
    tagline: 'Architectural forms & designer items',
    accentColor: 'shadow-luxury-gold/20 hover:border-luxury-gold/30',
    glowHex: 'rgba(230, 195, 92, 0.15)',
    scene: <FurnitureScene />,
  },
  {
    id: 'jewellery',
    title: 'Jewellery',
    emoji: '💍',
    tagline: 'Crafted gold pieces & elite gemstones',
    accentColor: 'shadow-luxury-gold/20 hover:border-luxury-gold/30',
    glowHex: 'rgba(230, 195, 92, 0.15)',
    scene: <JewelleryScene />,
  },
  {
    id: 'fashion',
    title: 'Fashion',
    emoji: '👕',
    tagline: 'Avant-garde luxury & dynamic fits',
    accentColor: 'shadow-luxury-pink/20 hover:border-luxury-pink/30',
    glowHex: 'rgba(255, 0, 127, 0.15)',
    scene: <FashionScene />,
  },
];

export default function CategoryShowcase() {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const trackRefs = useRef([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Reveal cards on scroll
    gsap.fromTo(
      '.category-heading',
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: '.category-heading',
          start: 'top 85%',
        },
      }
    );

    gsap.fromTo(
      cardRefs.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
      }
    );
  }, []);

  // 3D Mouse Tilt and Light Tracking Highlight on hover
  const handleMouseMove = (e, index) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse X in card
    const y = e.clientY - rect.top;  // mouse Y in card

    // Compute tilt angles (max 12 degrees)
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rotateX = ((yc - y) / yc) * 10;
    const rotateY = ((x - xc) / xc) * 10;

    // Apply 3D rotation and scale-up using GSAP
    gsap.to(card, {
      rotationX: rotateX,
      rotationY: rotateY,
      scale: 1.025,
      transformPerspective: 800,
      ease: 'power2.out',
      duration: 0.4,
    });

    // Update custom CSS variables on card for light-tracking highlight position
    card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = (index) => {
    const card = cardRefs.current[index];
    if (!card) return;

    // Smoothly reset tilt and scale
    gsap.to(card, {
      rotationX: 0,
      rotationY: 0,
      scale: 1,
      ease: 'power2.out',
      duration: 0.5,
    });
  };

  return (
    <section
      id="categories"
      ref={containerRef}
      className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-transparent z-10 overflow-hidden"
    >
      {/* Category Section Header */}
      <div className="category-heading max-w-3xl mx-auto text-center mb-16 md:mb-24">
        <div className="inline-block mb-3 px-4 py-1 rounded-full bg-luxury-purple/10 border border-luxury-purple/20 text-[10px] tracking-[0.25em] text-luxury-purple uppercase font-semibold">
          PREMIUM SHOWROOM
        </div>
        <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-6 tracking-wide uppercase">
          Explore Our <span className="text-gradient-gold">Showcases</span>
        </h2>
        <p className="text-slate-300 text-sm md:text-base tracking-wide max-w-2xl mx-auto font-light leading-relaxed">
          Hover over each collection to experience dynamic 3D interactions. Each category represents an elite collection curated for ultimate luxury.
        </p>
      </div>

      {/* Cards Layout Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
        {categoriesData.map((category, idx) => (
          <div
            key={category.id}
            ref={(el) => (cardRefs.current[idx] = el)}
            onMouseMove={(e) => handleMouseMove(e, idx)}
            onMouseLeave={() => handleMouseLeave(idx)}
            onClick={() => {
              if (category.id === 'mobiles') {
                navigate('/mobiles');
              } else if (category.id === 'electronics') {
                navigate('/electronics');
              } else if (category.id === 'furniture') {
                navigate('/furniture');
              } else if (category.id === 'jewellery') {
                navigate('/jewellery');
              } else if (category.id === 'fashion') {
                navigate('/fashion');
              } else {
                setSelectedCategory(category.id);
                setIsModalOpen(true);
              }
            }}
            className={`glass-panel group relative rounded-2xl p-6 flex flex-col justify-between border border-white/5 h-[380px] cursor-pointer shadow-lg overflow-hidden transition-shadow duration-500 hover:shadow-2xl ${category.accentColor}`}
            style={{
              transformStyle: 'preserve-3d',
              // Light tracking highlight using CSS radial gradient
              backgroundImage: 'radial-gradient(circle 200px at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glow-color, rgba(255,255,255,0.03)), transparent 80%)',
              '--glow-color': category.glowHex,
            }}
          >
            {/* Top of Card: Category Title & Emoji */}
            <div className="flex justify-between items-start z-20 pointer-events-none" style={{ transform: 'translateZ(30px)' }}>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase block mb-1">CATEGORY</span>
                <h3 className="font-display font-bold text-xl text-white tracking-wider uppercase group-hover:text-luxury-blue transition-colors duration-300">
                  {category.title}
                </h3>
              </div>
              <span className="text-2xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">{category.emoji}</span>
            </div>

            {/* Middle of Card: 3D Scene View Port DOM Anchor */}
            {/* The R3F View component mounts here, rendering its 3D object inside this specific div */}
            <div
              ref={(el) => (trackRefs.current[idx] = el)}
              className="w-full h-44 my-4 relative z-10 overflow-hidden rounded-xl bg-black/10 border border-white/3 group-hover:border-white/8 transition-colors duration-300"
              style={{ transform: 'translateZ(10px)' }}
            >
              {/* Drei View tracks this element, drawing its scene content inside it */}
              <View track={trackRefs.current[idx]} className="absolute inset-0 w-full h-full">
                {/* Scene lights, meshes, and frame animations */}
                {category.scene}
              </View>
            </div>

            {/* Bottom of Card: Tagline & CTA */}
            <div className="z-20 pointer-events-none" style={{ transform: 'translateZ(40px)' }}>
              <p className="text-slate-400 text-xs font-light leading-relaxed mb-4 group-hover:text-slate-200 transition-colors duration-300">
                {category.tagline}
              </p>
              <div className="flex items-center space-x-1.5 text-[9px] font-bold tracking-[0.2em] text-luxury-gold group-hover:text-white uppercase transition-colors duration-300">
                <span>View Collection</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Futuristic Product Details Dialog Modal */}
      <ProductDetailModal
        categoryId={selectedCategory}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
