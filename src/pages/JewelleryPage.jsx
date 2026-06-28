import React, { useState, useEffect } from 'react';
import JewelleryHero from '../components/jewellery/JewelleryHero';
import JewelleryCategories from '../components/jewellery/JewelleryCategories';
import CreativeCategories from '../components/jewellery/CreativeCategories';
import JewelleryGrid from '../components/jewellery/JewelleryGrid';
import TrustBadges from '../components/jewellery/TrustBadges';
import BridalCTA from '../components/jewellery/BridalCTA';
import JewelleryContact from '../components/jewellery/JewelleryContact';
import ProductDetailModal from '../components/ProductDetailModal';

export default function JewelleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);

  // Force scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleOpenDetails = (index) => {
    setSelectedProductIndex(index);
    setIsModalOpen(true);
  };

  const handleSelectCategory = (category) => {
    if (selectedCategory === category) {
      setSelectedCategory('All');
    } else {
      setSelectedCategory(category);
      // Automatically scroll to the grid section so the user can see filtered products
      const el = document.getElementById('jewellery-catalog');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="w-full relative min-h-screen">
      {/* Sections */}
      <JewelleryHero />
      
      <JewelleryCategories 
        selectedCategory={selectedCategory} 
        onSelectCategory={handleSelectCategory} 
      />
      
      <CreativeCategories
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />
      
      <JewelleryGrid 
        selectedCategory={selectedCategory} 
        onViewDetails={handleOpenDetails} 
      />
      
      <TrustBadges />
      
      <BridalCTA />
      
      <JewelleryContact />

      {/* Reusable Product Detail Modal */}
      <ProductDetailModal
        categoryId="jewellery"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialProductIndex={selectedProductIndex}
      />
    </div>
  );
}
