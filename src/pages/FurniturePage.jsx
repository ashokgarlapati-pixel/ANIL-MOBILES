import React, { useState, useEffect } from 'react';
import FurnitureHero from '../components/furniture/FurnitureHero';
import RoomCategories from '../components/furniture/RoomCategories';
import FurnitureGrid from '../components/furniture/FurnitureGrid';
import WhyChooseFurniture from '../components/furniture/WhyChooseFurniture';
import CustomOrderCTA from '../components/furniture/CustomOrderCTA';
import FurnitureContact from '../components/furniture/FurnitureContact';
import ProductDetailModal from '../components/ProductDetailModal';

export default function FurniturePage() {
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

  const handleSelectCategory = (category) => {
    // If the category is already active, toggle it back to 'All'
    if (selectedCategory === category) {
      setSelectedCategory('All');
    } else {
      setSelectedCategory(category);
      // Automatically scroll to the grid section so the user can see filtered products
      const el = document.getElementById('furniture-grid-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="w-full relative min-h-screen">
      {/* Sections */}
      <FurnitureHero />
      
      <RoomCategories 
        selectedCategory={selectedCategory} 
        onSelectCategory={handleSelectCategory} 
      />
      
      <FurnitureGrid 
        selectedCategory={selectedCategory} 
        onViewDetails={handleOpenDetails} 
      />
      
      <WhyChooseFurniture />
      
      <CustomOrderCTA />
      
      <FurnitureContact />

      {/* Reusable Product Detail Modal */}
      <ProductDetailModal
        categoryId="furniture"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialProductIndex={selectedProductIndex}
      />
    </div>
  );
}
