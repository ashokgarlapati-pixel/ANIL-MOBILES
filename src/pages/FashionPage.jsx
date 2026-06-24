import React, { useState, useEffect } from 'react';
import FashionHero from '../components/fashion/FashionHero';
import FashionCategories from '../components/fashion/FashionCategories';
import FashionGrid from '../components/fashion/FashionGrid';
import SeasonBanner from '../components/fashion/SeasonBanner';
import StyleFeatures from '../components/fashion/StyleFeatures';
import FashionContact from '../components/fashion/FashionContact';
import ProductDetailModal from '../components/ProductDetailModal';

export default function FashionPage() {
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
      <FashionHero />
      
      <FashionCategories 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />
      
      <FashionGrid 
        selectedCategory={selectedCategory} 
        onViewDetails={handleOpenDetails} 
      />
      
      <SeasonBanner />
      
      <StyleFeatures />
      
      <FashionContact />

      {/* Reusable Product Detail Modal */}
      <ProductDetailModal
        categoryId="fashion"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialProductIndex={selectedProductIndex}
      />
    </div>
  );
}
