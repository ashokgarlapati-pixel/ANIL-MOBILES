import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import LoadingScreen from './components/LoadingScreen';
import CanvasContainer from './components/CanvasContainer';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryShowcase from './components/CategoryShowcase';
import MarqueeStrip from './components/MarqueeStrip';
import WhyChooseUs from './components/WhyChooseUs';
import ContactSection from './components/ContactSection';
import MobilesPage from './pages/MobilesPage';
import ElectronicsPage from './pages/ElectronicsPage';
import FurniturePage from './pages/FurniturePage';
import JewelleryPage from './pages/JewelleryPage';
import FashionPage from './pages/FashionPage';
import OffersPage from './pages/OffersPage';
import ContactPage from './pages/ContactPage';
import WhatsAppFloatingButton from './components/contact/WhatsAppFloatingButton';
import OffersModal from './components/OffersModal';
import AdminPage from './pages/AdminPage';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isOffersOpen, setIsOffersOpen] = useState(false);
  const location = useLocation();
  const isAdminPage = location.pathname === '/admin';

  // Read initial theme from localStorage. Default to 'dark' if not set.
  const [isLightTheme, setIsLightTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'light';
  });

  // Persist and apply the theme to the document element
  useEffect(() => {
    localStorage.setItem('theme', isLightTheme ? 'light' : 'dark');
    if (isLightTheme) {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, [isLightTheme]);

  const toggleTheme = () => setIsLightTheme((prev) => !prev);

  // Scroll to top on route change (except when there's a hash, which we handle below)
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  // Handle smooth scroll when navigating to a hash link from another page
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const timer = setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300); // 300ms delay to allow the page rendering and animations to settle
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <div className={`relative min-h-screen ${
      isLightTheme 
        ? 'text-amber-950 selection:bg-luxury-gold/30 selection:text-amber-950' 
        : 'text-white selection:bg-luxury-blue/30 selection:text-white'
    } overflow-x-hidden`}>
      {/* Solid Luxury Background Color Base */}
      <div className={`fixed inset-0 -z-20 transition-colors duration-500 ${
        isLightTheme ? 'bg-[#FAF6EE]' : 'bg-[#030305]'
      }`} />

      {/* Fixed global background noise texture overlay for high-end cinematic paper/grain feel */}
      <div className="fixed inset-0 bg-noise pointer-events-none z-30" />
      
      {/* 
        Luxury Loading Screen: 
        Draws the vector logo, displays progress, and when finished, slides up.
        When the slide-up curtain finishes, it calls onComplete to activate pointer events on the homepage.
      */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {/* 
        Main Homepage Container: 
        Mounted immediately behind the loader to "pre-warm" the WebGL context and compile custom shaders,
        ensuring a perfectly fluid 60 FPS entrance animation with zero shader compilation stutter.
      */}
      <div 
        className={`w-full min-h-screen transition-all duration-[1500ms] ease-[0.25,1,0.5,1] ${
          isLoading 
            ? 'opacity-0 pointer-events-none scale-98' 
            : 'opacity-100 scale-100'
        }`}
      >
        <CanvasContainer isLightTheme={isLightTheme}>
          {/* Transparent Glassmorphism Header */}
          {!isAdminPage && <Navbar isLightTheme={isLightTheme} toggleTheme={toggleTheme} />}
          
          {/* Interactive Showroom Offers Modal */}
          {!isAdminPage && <OffersModal isOpen={isOffersOpen} onClose={() => setIsOffersOpen(false)} />}
          
          {/* Scrollable Layout Sections */}
          <main className="w-full">
            <Routes>
              <Route path="/" element={
                <>
                  {/* Cinematic Hero */}
                  <Hero />
                  
                  {/* 3D Multi-View Category Cards */}
                  <CategoryShowcase />
                  
                  {/* Infinite Brands Marquee */}
                  <MarqueeStrip />
                  
                  {/* Staggered Benefits Grid */}
                  <WhyChooseUs />
                  
                  {/* Luxury Member-Card Contact Panel & Showroom Footer */}
                  <ContactSection />
                </>
              } />
              <Route path="/mobiles" element={<MobilesPage />} />
              <Route path="/electronics" element={<ElectronicsPage />} />
              <Route path="/furniture" element={<FurniturePage />} />
              <Route path="/jewellery" element={<JewelleryPage />} />
              <Route path="/fashion" element={<FashionPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </main>
          
          {/* Global Sticky Floating WhatsApp Button */}
          {!isAdminPage && <WhatsAppFloatingButton />}
        </CanvasContainer>
      </div>
    </div>
  );
}
