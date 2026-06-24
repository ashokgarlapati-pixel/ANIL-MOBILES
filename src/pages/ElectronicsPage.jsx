import React, { useState, useEffect } from 'react';
import ElectronicsHero from '../components/electronics/ElectronicsHero';
import ElectronicsCategoryTabs from '../components/electronics/ElectronicsCategoryTabs';
import ElectronicsGrid from '../components/electronics/ElectronicsGrid';
import ElectronicsOfferBanner from '../components/electronics/ElectronicsOfferBanner';
import WhyBuyElectronics from '../components/electronics/WhyBuyElectronics';
import ElectronicsContactCTA from '../components/electronics/ElectronicsContactCTA';
import ProductDetailModal from '../components/ProductDetailModal';

export default function ElectronicsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);

  // Force scroll to top on page mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleOpenDetails = (index) => {
    setSelectedProductIndex(index);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full relative min-h-screen">
      {/* Sections */}
      <ElectronicsHero />
      
      <ElectronicsCategoryTabs 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />
      
      <ElectronicsGrid 
        selectedCategory={selectedCategory} 
        onViewDetails={handleOpenDetails} 
      />
      
      <ElectronicsOfferBanner />
      
      <WhyBuyElectronics />
      
      <ElectronicsContactCTA />

      {/* Reusable Product Detail Modal */}
      <ProductDetailModal
        categoryId="electronics"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialProductIndex={selectedProductIndex}
      />
    </div>
  );
}
