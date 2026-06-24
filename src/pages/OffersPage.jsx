import React, { useState, useEffect } from 'react';
import OffersHero from '../components/offers/OffersHero';
import OffersCategories from '../components/offers/OffersCategories';
import OffersGrid from '../components/offers/OffersGrid';
import OffersEMIBanner from '../components/offers/OffersEMIBanner';
import OffersLimitedDeals from '../components/offers/OffersLimitedDeals';
import OffersContact from '../components/offers/OffersContact';
import ProductDetailModal from '../components/ProductDetailModal';

export default function OffersPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState(null);
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);

  // Force scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleOpenDetails = (categoryId, index) => {
    setModalCategory(categoryId);
    setSelectedProductIndex(index);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full relative min-h-screen">
      {/* Sections */}
      <OffersHero />
      
      <OffersCategories 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />
      
      <OffersGrid 
        selectedCategory={selectedCategory} 
        onViewDetails={handleOpenDetails} 
      />
      
      <OffersEMIBanner />
      
      <OffersLimitedDeals />
      
      <OffersContact />

      {/* Dynamic Sourced detail modal */}
      {modalCategory && (
        <ProductDetailModal
          categoryId={modalCategory}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialProductIndex={selectedProductIndex}
        />
      )}
    </div>
  );
}
