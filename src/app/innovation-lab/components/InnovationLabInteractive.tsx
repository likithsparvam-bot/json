'use client';

import React, { useState, useEffect } from 'react';
import HeroSection from './HeroSection';
import ProjectShowcase from './ProjectShowcase';
import ResearchAreas from './ResearchAreas';
import TechnologyTimeline from './TechnologyTimeline';
import InteractiveDemo from './InteractiveDemo';

interface InnovationLabInteractiveProps {
  className?: string;
}

const InnovationLabInteractive = ({ className = '' }: InnovationLabInteractiveProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className={`min-h-screen bg-background ${className}`}>
        <div className="animate-pulse">
          <div className="h-screen bg-gray-900"></div>
          <div className="h-96 bg-gray-800"></div>
          <div className="h-96 bg-gray-900"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-background ${className}`}>
      <HeroSection />
      <ProjectShowcase />
      <ResearchAreas />
      <TechnologyTimeline />
      <InteractiveDemo />
    </div>
  );
};

export default InnovationLabInteractive;