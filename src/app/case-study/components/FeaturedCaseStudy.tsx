'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface FeaturedMetric {
  label: string;
  value: string;
  change: string;
  icon: string;
}

interface FeaturedCaseStudyData {
  id: string;
  title: string;
  client: string;
  industry: string;
  description: string;
  challenge: string;
  solution: string;
  image: string;
  alt: string;
  duration: string;
  teamSize: number;
  technologies: string[];
  metrics: FeaturedMetric[];
  videoUrl: string;
  testimonial: {
    quote: string;
    author: string;
    position: string;
    avatar: string;
    avatarAlt: string;
  };
}

interface FeaturedCaseStudyProps {
  caseStudy: FeaturedCaseStudyData;
  className?: string;
}

const FeaturedCaseStudy = ({ caseStudy, className = '' }: FeaturedCaseStudyProps) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'challenge' | 'solution'>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'EyeIcon' },
    { id: 'challenge', label: 'Challenge', icon: 'ExclamationTriangleIcon' },
    { id: 'solution', label: 'Solution', icon: 'LightBulbIcon' }
  ];

  return (
    <div className={`bg-gradient-to-br from-card via-card to-muted/30 border border-border rounded-2xl overflow-hidden shadow-brand-lg ${className}`}>
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Left Column - Image & Video */}
        <div className="relative">
          <div className="aspect-[4/3] lg:aspect-auto lg:h-full relative overflow-hidden">
            <AppImage
              src={caseStudy.image}
              alt={caseStudy.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/40"></div>
            
            {/* Featured Badge */}
            <div className="absolute top-6 left-6 bg-brand-gradient text-white px-4 py-2 rounded-full text-sm font-semibold shadow-brand">
              <Icon name="StarIcon" size={16} className="inline mr-2" />
              Featured Case Study
            </div>

            {/* Video Play Button */}
            <button className="absolute inset-0 flex items-center justify-center group">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
                <Icon name="PlayIcon" size={32} className="text-white ml-1" />
              </div>
            </button>

            {/* Industry Tag */}
            <div className="absolute bottom-6 left-6 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
              {caseStudy.industry}
            </div>
          </div>
        </div>

        {/* Right Column - Content */}
        <div className="p-8 lg:p-10">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3 leading-tight">
              {caseStudy.title}
            </h2>
            <p className="text-lg text-brand-primary font-semibold mb-2">
              {caseStudy.client}
            </p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="ClockIcon" size={16} />
                <span>{caseStudy.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="UserGroupIcon" size={16} />
                <span>{caseStudy.teamSize} team members</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-6">
            <div className="flex space-x-1 bg-muted/50 rounded-lg p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-brand-primary text-white shadow-brand'
                      : 'text-muted-foreground hover:text-foreground hover:bg-hover'
                  }`}
                >
                  <Icon name={tab.icon as any} size={16} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="mb-6">
            {activeTab === 'overview' && (
              <p className="text-muted-foreground leading-relaxed">
                {caseStudy.description}
              </p>
            )}
            {activeTab === 'challenge' && (
              <p className="text-muted-foreground leading-relaxed">
                {caseStudy.challenge}
              </p>
            )}
            {activeTab === 'solution' && (
              <p className="text-muted-foreground leading-relaxed">
                {caseStudy.solution}
              </p>
            )}
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {caseStudy.metrics.map((metric, index) => (
              <div key={index} className="bg-background/50 border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name={metric.icon as any} size={18} className="text-brand-primary" />
                  <span className="text-sm text-muted-foreground">{metric.label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-foreground">{metric.value}</span>
                  <span className="text-sm text-success font-medium">{metric.change}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Technologies */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {caseStudy.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-sm font-medium rounded-full border border-brand-primary/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-muted/30 border border-border rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <AppImage
                src={caseStudy.testimonial.avatar}
                alt={caseStudy.testimonial.avatarAlt}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground italic mb-2">
                  "{caseStudy.testimonial.quote}"
                </p>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {caseStudy.testimonial.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {caseStudy.testimonial.position}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <Link
            href={`/case-study/${caseStudy.id}`}
            className="inline-flex items-center space-x-2 bg-brand-gradient text-white px-6 py-3 rounded-lg font-semibold hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300"
          >
            <span>Explore Full Case Study</span>
            <Icon name="ArrowRightIcon" size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeaturedCaseStudy;