'use client';

import React from 'react';
import HeroSection from './HeroSection';
import ServiceModules from './ServiceModules';
import TrustIndicators from './TrustIndicators';
import ROICalculator from './ROICalculator';
import ConsultationBooking from './ConsultationBooking';

const HomepageInteractive = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServiceModules />
      <TrustIndicators />
      <ROICalculator />
      <ConsultationBooking />
    </div>
  );
};

export default HomepageInteractive;