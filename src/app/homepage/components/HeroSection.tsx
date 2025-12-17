import React from 'react';
import Link from 'next/link';

import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden bg-background ${className}`}>
      {/* Logo Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
        <img
          src="/logo.png"
          alt="Parvam TechSolutions Logo"
          className="w-1/2 h-auto object-contain"
        />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-gradient rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-secondary rounded-full opacity-15 animate-pulse-brand"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-accent rounded-full opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-brand-gradient rounded-full opacity-25 animate-pulse-brand" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `linear-gradient(rgba(255, 140, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 140, 0, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
              Transform Your
              <span className="block text-brand-gradient animate-pulse-brand">
                Digital Future
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Parvam TechSolutions bridges ancient wisdom with cutting-edge technology, 
              reimagining how businesses operate in the digital age through innovative AI, 
              cloud solutions, and strategic consulting.
            </p>
          </div>

          {/* Value Propositions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
            <div className="bg-card/50 backdrop-blur-brand border border-border rounded-lg p-6 hover:shadow-brand transition-all duration-300 hover-lift">
              <Icon name="CogIcon" size={32} className="text-brand-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">AI-Powered Solutions</h3>
              <p className="text-muted-foreground text-sm">
                Harness the power of artificial intelligence to automate processes and drive innovation
              </p>
            </div>
            <div className="bg-card/50 backdrop-blur-brand border border-border rounded-lg p-6 hover:shadow-brand transition-all duration-300 hover-lift">
              <Icon name="CloudIcon" size={32} className="text-brand-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Cloud Excellence</h3>
              <p className="text-muted-foreground text-sm">
                Scalable cloud infrastructure that grows with your business needs and ambitions
              </p>
            </div>
            <div className="bg-card/50 backdrop-blur-brand border border-border rounded-lg p-6 hover:shadow-brand transition-all duration-300 hover-lift">
              <Icon name="ChartBarIcon" size={32} className="text-brand-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Strategic Consulting</h3>
              <p className="text-muted-foreground text-sm">
                Expert guidance to navigate digital transformation and achieve measurable results
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
            <Link
              href="/contact"
              className="bg-brand-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-brand hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300 hover-lift"
            >
              Start Your Transformation
            </Link>
            <Link
              href="/solutions"
              className="border border-brand-primary text-brand-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-primary hover:text-white transition-all duration-300"
            >
              Explore Solutions
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-8 border-t border-border">
            <p className="text-muted-foreground text-sm mb-6">Trusted by industry leaders worldwide</p>
            <div className="flex items-center justify-center space-x-8 opacity-60">
              <div className="text-2xl font-bold text-foreground">500+</div>
              <div className="text-muted-foreground">|</div>
              <div className="text-2xl font-bold text-foreground">99.9%</div>
              <div className="text-muted-foreground">|</div>
              <div className="text-2xl font-bold text-foreground">24/7</div>
            </div>
            <div className="flex items-center justify-center space-x-8 mt-2 text-xs text-muted-foreground">
              <span>Projects Delivered</span>
              <span>Uptime Guarantee</span>
              <span>Expert Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Icon name="ChevronDownIcon" size={24} className="text-brand-primary" />
      </div>
    </section>
  );
};

export default HeroSection;