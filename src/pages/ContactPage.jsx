import React, { useEffect } from 'react';
import ContactHero from '../components/contact/ContactHero';
import ContactCardsRow from '../components/contact/ContactCardsRow';
import BusinessHoursCard from '../components/contact/BusinessHoursCard';
import ContactForm from '../components/contact/ContactForm';
import MapSection from '../components/contact/MapSection';

export default function ContactPage() {
  // Force scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="w-full relative min-h-screen">
      {/* Sections */}
      <ContactHero />
      
      <ContactCardsRow />
      
      <BusinessHoursCard />
      
      <ContactForm />
      
      <MapSection />
    </div>
  );
}
