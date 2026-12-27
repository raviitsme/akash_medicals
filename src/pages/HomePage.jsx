import React from 'react';
import HeroSection from '../components/HeroSection';
import LicenceSection from '../components/LicenceSection';
import PharmacistSection from '../components/PharmacistSection';
import StockSection from '../components/StockSection';
import CounterQRSection from '../components/CounterQRSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LicenceSection />
      <PharmacistSection />
      <StockSection />
      <CounterQRSection />
      <ContactSection />
    </>
  );
}
