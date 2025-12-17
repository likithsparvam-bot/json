'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface CaseStudyMetric {
  label: string;
  value: string;
  change: string;
  icon: string;
}

interface CaseStudyData {
  id: string;
  title: string;
  client: string;
  industry: string;
  description: string;
  image: string;
  alt: string;
  duration: string;
  teamSize: number;
  technologies: string[];
  metrics: CaseStudyMetric[];
  featured: boolean;
  videoUrl?: string;
}

interface CaseStudyCardProps {
  caseStudy: CaseStudyData;
  className?: string;
}

const CaseStudyCard = ({ caseStudy, className = '' }: CaseStudyCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`group relative bg-card border border-border rounded-xl overflow-hidden hover:shadow-brand-lg transition-all duration-500 hover-lift ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Featured Badge */}
      {caseStudy.featured && (
        <div className="absolute top-4 left-4 z-10 bg-brand-gradient text-white px-3 py-1 rounded-full text-xs font-semibold shadow-brand">
          Featured
        </div>
      )}

      {/* Video Play Button */}
      {caseStudy.videoUrl && (
        <button className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all duration-300">
          <Icon name="PlayIcon" size={16} />
        </button>
      )}

      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={caseStudy.image}
          alt={caseStudy.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="inline-block px-2 py-1 bg-brand-primary/10 text-brand-primary text-xs font-medium rounded-full">
              {caseStudy.industry}
            </span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">{caseStudy.duration}</span>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-brand-primary transition-colors duration-300">
            {caseStudy.title}
          </h3>
          <p className="text-sm text-muted-foreground font-medium mb-3">
            {caseStudy.client}
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {caseStudy.description}
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {caseStudy.metrics.slice(0, 2).map((metric, index) => (
            <div key={index} className="bg-muted/50 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name={metric.icon as any} size={14} className="text-brand-primary" />
                <span className="text-xs text-muted-foreground">{metric.label}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-foreground">{metric.value}</span>
                <span className="text-xs text-success font-medium">{metric.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Technologies */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {caseStudy.technologies.slice(0, 3).map((tech, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-background border border-border text-xs font-medium text-muted-foreground rounded-md"
              >
                {tech}
              </span>
            ))}
            {caseStudy.technologies.length > 3 && (
              <span className="px-2 py-1 bg-background border border-border text-xs font-medium text-muted-foreground rounded-md">
                +{caseStudy.technologies.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="UserGroupIcon" size={14} />
            <span>{caseStudy.teamSize} team members</span>
          </div>
          <Link
            href={`/case-study/${caseStudy.id}`}
            className="inline-flex items-center space-x-2 text-sm font-medium text-brand-primary hover:text-brand-accent transition-colors duration-300"
          >
            <span>View Details</span>
            <Icon 
              name="ArrowRightIcon" 
              size={14} 
              className={`transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} 
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyCard;