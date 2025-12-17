'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface TimelineEvent {
  id: number;
  year: string;
  quarter: string;
  title: string;
  description: string;
  category: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  impact: string;
  technologies: string[];
}

interface TechnologyTimelineProps {
  className?: string;
}

const TechnologyTimeline = ({ className = '' }: TechnologyTimelineProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const timelineEvents: TimelineEvent[] = [
    {
      id: 1,
      year: "2024",
      quarter: "Q4",
      title: "Quantum-AI Hybrid Platform Launch",
      description: "Revolutionary platform combining quantum computing with artificial intelligence for unprecedented computational power.",
      category: "Quantum Computing",
      status: "In Progress",
      impact: "1000x processing speed improvement",
      technologies: ["Quantum Algorithms", "Machine Learning", "Cloud Computing"]
    },
    {
      id: 2,
      year: "2024",
      quarter: "Q3",
      title: "Blockchain Security Protocol 3.0",
      description: "Next-generation blockchain security framework with quantum-resistant encryption and zero-knowledge proofs.",
      category: "Cybersecurity",
      status: "Completed",
      impact: "99.99% security enhancement",
      technologies: ["Blockchain", "Cryptography", "Zero-Knowledge Proofs"]
    },
    {
      id: 3,
      year: "2024",
      quarter: "Q2",
      title: "Edge AI Computing Framework",
      description: "Distributed AI processing at the edge for real-time decision making with minimal latency.",
      category: "Artificial Intelligence",
      status: "Completed",
      impact: "90% latency reduction",
      technologies: ["Edge Computing", "Neural Networks", "5G Integration"]
    },
    {
      id: 4,
      year: "2024",
      quarter: "Q1",
      title: "Immersive AR Workspace",
      description: "Revolutionary augmented reality platform for collaborative work environments and remote team interaction.",
      category: "Extended Reality",
      status: "Completed",
      impact: "400% productivity increase",
      technologies: ["Augmented Reality", "Spatial Computing", "Computer Vision"]
    },
    {
      id: 5,
      year: "2025",
      quarter: "Q1",
      title: "Neural Interface Development",
      description: "Brain-computer interface technology for direct neural control of digital systems and applications.",
      category: "Neurotechnology",
      status: "Planned",
      impact: "Direct thought-to-action control",
      technologies: ["Neural Networks", "Brain-Computer Interface", "Signal Processing"]
    },
    {
      id: 6,
      year: "2025",
      quarter: "Q2",
      title: "Sustainable Computing Initiative",
      description: "Carbon-negative computing solutions powered by renewable energy and advanced cooling systems.",
      category: "Green Technology",
      status: "Planned",
      impact: "100% carbon neutrality",
      technologies: ["Green Computing", "Renewable Energy", "Advanced Cooling"]
    }
  ];

  const categories = ['All', 'Quantum Computing', 'Cybersecurity', 'Artificial Intelligence', 'Extended Reality', 'Neurotechnology', 'Green Technology'];

  const filteredEvents = selectedCategory === 'All' 
    ? timelineEvents 
    : timelineEvents.filter(event => event.category === selectedCategory);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'In Progress':
        return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'Planned':
        return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      default:
        return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'CheckCircleIcon';
      case 'In Progress':
        return 'ClockIcon';
      case 'Planned':
        return 'CalendarIcon';
      default:
        return 'QuestionMarkCircleIcon';
    }
  };

  return (
    <section className={`py-24 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-orange-500/20 rounded-full px-6 py-3 mb-6">
            <Icon name="ClockIcon" size={20} className="text-brand-primary" />
            <span className="text-sm font-medium text-brand-primary">Innovation Timeline</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Technology <span className="text-brand-gradient">Roadmap</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Track our journey of breakthrough innovations and upcoming technological milestones that will shape the future.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-brand-gradient text-white shadow-brand'
                  : 'bg-card/50 text-muted-foreground hover:text-brand-primary hover:bg-brand-primary/10 border border-border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-brand-primary via-orange-400 to-yellow-500 h-full rounded-full"></div>

          {/* Timeline Events */}
          <div className="space-y-12">
            {filteredEvents.map((event, index) => (
              <div
                key={event.id}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-brand-gradient rounded-full border-4 border-background shadow-brand z-10">
                  <div className="w-2 h-2 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                </div>

                {/* Event Card */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:shadow-brand-lg transition-all duration-500 hover:scale-105 hover-lift">
                    {/* Year & Quarter */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-brand-primary">{event.year}</span>
                        <span className="text-sm text-muted-foreground">{event.quarter}</span>
                      </div>
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(event.status)}`}>
                        <Icon name={getStatusIcon(event.status) as any} size={14} />
                        <span>{event.status}</span>
                      </div>
                    </div>

                    {/* Title & Category */}
                    <h3 className="text-xl font-bold text-foreground mb-2">{event.title}</h3>
                    <span className="inline-block bg-brand-gradient text-white px-3 py-1 rounded-full text-xs font-medium mb-4">
                      {event.category}
                    </span>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {event.description}
                    </p>

                    {/* Impact */}
                    <div className="flex items-center space-x-2 mb-4">
                      <Icon name="ChartBarIcon" size={16} className="text-brand-primary" />
                      <span className="text-sm font-medium text-brand-primary">{event.impact}</span>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {event.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Empty Space for Alternating Layout */}
                <div className="w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Future Vision CTA */}
        <div className="mt-16 text-center">
          <div className="bg-card/30 backdrop-blur-sm border border-border rounded-xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Shape the Future with Us
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join our innovation journey and be part of the technological revolution that's transforming industries worldwide.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyTimeline;