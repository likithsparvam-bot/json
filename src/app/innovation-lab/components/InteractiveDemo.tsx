'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface DemoProject {
  id: number;
  title: string;
  description: string;
  category: string;
  demoUrl: string;
  features: string[];
  metrics: {
    performance: number;
    accuracy: number;
    efficiency: number;
  };
}

interface InteractiveDemoProps {
  className?: string;
}

const InteractiveDemo = ({ className = '' }: InteractiveDemoProps) => {
  const [selectedDemo, setSelectedDemo] = useState<number>(1);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const demoProjects: DemoProject[] = [
    {
      id: 1,
      title: "AI-Powered Code Generator",
      description: "Experience our revolutionary AI system that generates production-ready code from natural language descriptions.",
      category: "Artificial Intelligence",
      demoUrl: "https://example.com/ai-demo",
      features: ["Natural Language Processing", "Code Generation", "Multi-language Support", "Real-time Compilation"],
      metrics: {
        performance: 95,
        accuracy: 92,
        efficiency: 88
      }
    },
    {
      id: 2,
      title: "Quantum Simulation Platform",
      description: "Interact with our quantum computing simulator that demonstrates quantum algorithms and their real-world applications.",
      category: "Quantum Computing",
      demoUrl: "https://example.com/quantum-demo",
      features: ["Quantum Algorithms", "Visualization Tools", "Performance Metrics", "Educational Modules"],
      metrics: {
        performance: 89,
        accuracy: 96,
        efficiency: 91
      }
    },
    {
      id: 3,
      title: "Blockchain Analytics Dashboard",
      description: "Explore our advanced blockchain analytics platform with real-time transaction monitoring and predictive insights.",
      category: "Blockchain",
      demoUrl: "https://example.com/blockchain-demo",
      features: ["Real-time Analytics", "Predictive Modeling", "Security Monitoring", "Cross-chain Support"],
      metrics: {
        performance: 93,
        accuracy: 89,
        efficiency: 94
      }
    }
  ];

  const selectedProject = demoProjects.find(project => project.id === selectedDemo) || demoProjects[0];

  if (!isHydrated) {
    return (
      <section className={`py-24 bg-gradient-to-b from-background to-gray-900/50 ${className}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-1/3 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-700 rounded w-2/3 mx-auto mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="h-96 bg-gray-700 rounded-xl"></div>
              <div className="h-96 bg-gray-700 rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-24 bg-gradient-to-b from-background to-gray-900/50 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-orange-500/20 rounded-full px-6 py-3 mb-6">
            <Icon name="PlayIcon" size={20} className="text-brand-primary" />
            <span className="text-sm font-medium text-brand-primary">Interactive Demos</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Experience <span className="text-brand-gradient">Innovation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get hands-on experience with our cutting-edge technologies through interactive demonstrations and live prototypes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Demo Selection */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-6">Choose a Demo</h3>
            
            {demoProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedDemo(project.id)}
                className={`cursor-pointer p-6 rounded-xl border transition-all duration-300 hover:scale-105 hover-lift ${
                  selectedDemo === project.id
                    ? 'bg-brand-primary/10 border-brand-primary shadow-brand'
                    : 'bg-card/50 border-border hover:border-brand-primary/30'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className={`text-lg font-bold mb-2 ${
                      selectedDemo === project.id ? 'text-brand-primary' : 'text-foreground'
                    }`}>
                      {project.title}
                    </h4>
                    <span className="inline-block bg-brand-gradient text-white px-3 py-1 rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedDemo === project.id
                      ? 'border-brand-primary bg-brand-primary' :'border-gray-400'
                  }`}>
                    {selectedDemo === project.id && (
                      <Icon name="CheckIcon" size={16} className="text-white" />
                    )}
                  </div>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {project.features.slice(0, 2).map((feature, index) => (
                    <span
                      key={index}
                      className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs"
                    >
                      {feature}
                    </span>
                  ))}
                  {project.features.length > 2 && (
                    <span className="text-xs text-brand-primary">
                      +{project.features.length - 2} more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Demo Display */}
          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl overflow-hidden">
            {/* Demo Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-foreground">{selectedProject.title}</h4>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm">{selectedProject.description}</p>
            </div>

            {/* Demo Content */}
            <div className="p-6">
              {/* Simulated Demo Interface */}
              <div className="bg-background rounded-lg p-6 mb-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Icon name="CommandLineIcon" size={20} className="text-brand-primary" />
                  <span className="text-sm font-medium text-foreground">Live Demo Interface</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
                    <span className="text-sm text-muted-foreground">Initializing {selectedProject.category} engine...</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Loading neural networks...</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-muted-foreground">Processing real-time data...</span>
                  </div>
                </div>

                {/* Interactive Button */}
                
              </div>

              {/* Performance Metrics */}
              <div className="space-y-4">
                <h5 className="text-lg font-semibold text-foreground">Performance Metrics</h5>
                
                {Object.entries(selectedProject.metrics).map(([metric, value]) => (
                  <div key={metric} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground capitalize">{metric}</span>
                      <span className="text-sm font-medium text-brand-primary">{value}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-brand-gradient h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Features List */}
              <div className="mt-6">
                <h5 className="text-lg font-semibold text-foreground mb-3">Key Features</h5>
                <div className="grid grid-cols-2 gap-2">
                  {selectedProject.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Icon name="CheckCircleIcon" size={16} className="text-brand-primary" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-card/30 backdrop-blur-sm border border-border rounded-xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Build Something Amazing?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Schedule a personalized demo session with our innovation team and explore how these technologies can transform your business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;