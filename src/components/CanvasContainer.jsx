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
  const containerRef = useRef(null);
  const location = useLocation();


  console.log("CanvasContainer rendering! Path:", location.pathname);


  const isMobilesPage = location.pathname === '/mobiles';


  const isElectronicsPage = location.pathname === '/electronics';
  const isFurniturePage = location.pathname === '/furniture';
  const isJewelleryPage = location.pathname === '/jewellery';
  const isFashionPage = location.pathname === '/fashion';
  const isOffersPage = location.pathname === '/offers';
  const isContactPage = location.pathname === '/contact';
  const isAdminPage = location.pathname === '/admin';

  return (
    <div ref={containerRef} className="relative w-full min-h-screen">
      {/* Scrollable HTML content */}
      <div className="relative z-10 w-full min-h-screen">
        {children}
      </div>

      {/* Global Cinematic 3D background switcher based on routing, wrapped in DOM View */}
      {!isAdminPage && (
        <View className="fixed inset-0 w-full h-full pointer-events-none -z-10">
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
      )}

      {/* Single Fixed Background Canvas rendering everything */}
      {!isAdminPage && (
        <Canvas
          eventSource={containerRef}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 999
          }}
          className="pointer-events-none"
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
          {/* View.Port renders all the active Drei View tracks onto their HTML locations */}
          <View.Port />
        </Canvas>
      )}
    </div>
  );
}
