import React, { useEffect, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import { useLocation } from 'react-router-dom';
import ThreeBackground from './ThreeBackground';
import MobilesBackground from './mobiles/MobilesBackground';
import ElectronicsBackground from './electronics/ElectronicsBackground';
import FurnitureBackground from './furniture/FurnitureBackground';
import JewelleryBackground from './jewellery/JewelleryBackground';
import FashionBackground from './fashion/FashionBackground';
import OffersBackground from './offers/OffersBackground';
import ContactBackground from './contact/ContactBackground';

export default function CanvasContainer({ children, isLightTheme }) {
  const [eventSource, setEventSource] = useState(null);
  const bgRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    // Set the event source to the root container once mounted
    const root = document.getElementById('root');
    if (root) {
      setEventSource(root);
    }
  }, []);

  const isMobilesPage = location.pathname === '/mobiles';
  const isElectronicsPage = location.pathname === '/electronics';
  const isFurniturePage = location.pathname === '/furniture';
  const isJewelleryPage = location.pathname === '/jewellery';
  const isFashionPage = location.pathname === '/fashion';
  const isOffersPage = location.pathname === '/offers';
  const isContactPage = location.pathname === '/contact';
  const isAdminPage = location.pathname === '/admin';

  return (
    <div className="relative w-full min-h-screen">
      {/* Scrollable HTML content */}
      <div className="relative z-10 w-full min-h-screen">
        {children}
      </div>

      {/* Hidden HTML element to track for full-screen 3D background rendering */}
      <div ref={bgRef} className="fixed inset-0 w-full h-full pointer-events-none -z-10" />

      {/* Single Fixed Background Canvas rendering everything */}
      {!isAdminPage && eventSource && (
        <Canvas
          eventSource={eventSource}
          className="fixed inset-0 w-full h-full pointer-events-none z-[999]"
          camera={{ position: [0, 0, 8], fov: 45 }}
          dpr={[1, 2]} // Performance optimized device pixel ratio cap
          gl={{ 
            antialias: true, 
            alpha: true, 
            powerPreference: 'high-performance',
            stencil: false,
            depth: true 
          }}
        >
          {/* Global Cinematic 3D background switcher based on routing, wrapped in View */}
          <View track={bgRef}>
            {isMobilesPage ? (
              <MobilesBackground isLightTheme={isLightTheme} />
            ) : isElectronicsPage ? (
              <ElectronicsBackground isLightTheme={isLightTheme} />
            ) : isFurniturePage ? (
              <FurnitureBackground isLightTheme={isLightTheme} />
            ) : isJewelleryPage ? (
              <JewelleryBackground isLightTheme={isLightTheme} />
            ) : isFashionPage ? (
              <FashionBackground isLightTheme={isLightTheme} />
            ) : isOffersPage ? (
              <OffersBackground isLightTheme={isLightTheme} />
            ) : isContactPage ? (
              <ContactBackground isLightTheme={isLightTheme} />
            ) : (
              <ThreeBackground isLightTheme={isLightTheme} />
            )}
          </View>

          {/* View.Port renders all the active Drei View tracks onto their HTML locations */}
          <View.Port />
        </Canvas>
      )}
    </div>
  );
}
