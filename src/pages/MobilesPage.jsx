import React, { useState, useEffect } from 'react';
import MobilesHero from '../components/mobiles/MobilesHero';
import BrandsRow from '../components/mobiles/BrandsRow';
import MobilesGrid from '../components/mobiles/MobilesGrid';
import CompareSection from '../components/mobiles/CompareSection';
import WhyBuyMobiles from '../components/mobiles/WhyBuyMobiles';
import MobilesContactCTA from '../components/mobiles/MobilesContactCTA';
import ProductDetailModal from '../components/ProductDetailModal';

export default function MobilesPage() {
  const [selectedBrand, setSelectedBrand] = useState('All');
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
      <MobilesHero />
      
      <BrandsRow 
        selectedBrand={selectedBrand} 
        onSelectBrand={setSelectedBrand} 
      />
      
      <MobilesGrid 
        selectedBrand={selectedBrand} 
        onViewDetails={handleOpenDetails} 
      />
      
      <CompareSection />
      
      <WhyBuyMobiles />
      
      <MobilesContactCTA />

      {/* Reusable Luxury Product Detail Modal */}
      <ProductDetailModal
        categoryId="mobiles"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialProductIndex={selectedProductIndex}
      />
    </div>
  );
}
