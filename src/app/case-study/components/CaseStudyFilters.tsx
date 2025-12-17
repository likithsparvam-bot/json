'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterOption {
  id: string;
  label: string;
  count: number;
}

interface CaseStudyFiltersProps {
  onFilterChange: (filters: string[]) => void;
  className?: string;
}

const CaseStudyFilters = ({ onFilterChange, className = '' }: CaseStudyFiltersProps) => {
  const [activeFilters, setActiveFilters] = useState<string[]>(['all']);
  const [isExpanded, setIsExpanded] = useState(false);

  const industries: FilterOption[] = [
    { id: 'all', label: 'All Industries', count: 24 },
    { id: 'fintech', label: 'FinTech', count: 8 },
    { id: 'healthcare', label: 'Healthcare', count: 6 },
    { id: 'ecommerce', label: 'E-commerce', count: 5 },
    { id: 'manufacturing', label: 'Manufacturing', count: 3 },
    { id: 'education', label: 'Education', count: 2 }
  ];

  const solutions: FilterOption[] = [
    { id: 'ai-ml', label: 'AI & Machine Learning', count: 12 },
    { id: 'cloud', label: 'Cloud Migration', count: 10 },
    { id: 'automation', label: 'Process Automation', count: 8 },
    { id: 'analytics', label: 'Data Analytics', count: 7 },
    { id: 'security', label: 'Cybersecurity', count: 5 }
  ];

  const handleFilterToggle = (filterId: string) => {
    let newFilters: string[];
    
    if (filterId === 'all') {
      newFilters = ['all'];
    } else {
      const updatedFilters = activeFilters.includes(filterId)
        ? activeFilters.filter(f => f !== filterId)
        : [...activeFilters.filter(f => f !== 'all'), filterId];
      
      newFilters = updatedFilters.length === 0 ? ['all'] : updatedFilters;
    }
    
    setActiveFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    setActiveFilters(['all']);
    onFilterChange(['all']);
  };

  return (
    <div className={`bg-card border border-border rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
          <Icon name="FunnelIcon" size={20} className="text-brand-primary" />
          <span>Filter Case Studies</span>
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="lg:hidden p-2 rounded-lg hover:bg-hover transition-colors duration-300"
        >
          <Icon 
            name={isExpanded ? "ChevronUpIcon" : "ChevronDownIcon"} 
            size={20} 
            className="text-muted-foreground" 
          />
        </button>
      </div>

      <div className={`space-y-6 ${isExpanded ? 'block' : 'hidden lg:block'}`}>
        {/* Industry Filters */}
        <div>
          <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">
            Industry
          </h4>
          <div className="space-y-2">
            {industries.map((industry) => (
              <button
                key={industry.id}
                onClick={() => handleFilterToggle(industry.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeFilters.includes(industry.id)
                    ? 'bg-brand-primary text-white shadow-brand'
                    : 'bg-muted hover:bg-hover text-muted-foreground hover:text-foreground'
                }`}
              >
                <span>{industry.label}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activeFilters.includes(industry.id)
                    ? 'bg-white/20 text-white' :'bg-background text-muted-foreground'
                }`}>
                  {industry.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Solution Type Filters */}
        <div>
          <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">
            Solution Type
          </h4>
          <div className="space-y-2">
            {solutions.map((solution) => (
              <button
                key={solution.id}
                onClick={() => handleFilterToggle(solution.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeFilters.includes(solution.id)
                    ? 'bg-brand-primary text-white shadow-brand'
                    : 'bg-muted hover:bg-hover text-muted-foreground hover:text-foreground'
                }`}
              >
                <span>{solution.label}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activeFilters.includes(solution.id)
                    ? 'bg-white/20 text-white' :'bg-background text-muted-foreground'
                }`}>
                  {solution.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        {activeFilters.length > 1 || !activeFilters.includes('all') ? (
          <button
            onClick={clearAllFilters}
            className="w-full flex items-center justify-center space-x-2 p-3 border border-border rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-hover transition-all duration-300"
          >
            <Icon name="XMarkIcon" size={16} />
            <span>Clear All Filters</span>
          </button>
        ) : null}
      </div>
    </div>
  );
};

export default CaseStudyFilters;