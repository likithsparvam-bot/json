import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CaseStudyHeroProps {
  className?: string;
}

const CaseStudyHero = ({ className = '' }: CaseStudyHeroProps) => {
  return (
    <section className={`relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-gray-900 to-black ${className}`}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-gradient opacity-10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary opacity-10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-accent opacity-10 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `linear-gradient(rgba(255, 140, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 140, 0, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="mb-6">
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-border rounded-full px-4 py-2 mb-6">
            <Icon name="TrophyIcon" size={16} className="text-brand-primary" />
            <span className="text-sm font-medium text-brand-primary">Client Success Theater</span>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          <span className="block">Transformative</span>
          <span className="text-brand-gradient">Case Studies</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-8 leading-relaxed">
          Immerse yourself in our client success stories. Explore measurable outcomes, 
          interactive data visualizations, and the transformative power of strategic technology partnerships.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="ChartBarIcon" size={20} className="text-brand-primary" />
            <span className="text-sm font-medium">Interactive ROI Data</span>
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="PlayIcon" size={20} className="text-brand-primary" />
            <span className="text-sm font-medium">Video Testimonials</span>
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="CubeIcon" size={20} className="text-brand-primary" />
            <span className="text-sm font-medium">3D Visualizations</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Icon name="ChevronDownIcon" size={24} className="text-brand-primary" />
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHero;