import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface SolutionCardProps {
  solution: {
    id: string;
    title: string;
    description: string;
    category: string;
    image: string;
    alt: string;
    features: string[];
    timeline: string;
    roi: string;
    complexity: 'Basic' | 'Advanced' | 'Enterprise';
    technologies: string[];
  };
  onLearnMore: (id: string) => void;
  onCalculateROI: (id: string) => void;
}

const SolutionCard = ({ solution, onLearnMore, onCalculateROI }: SolutionCardProps) => {
  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'Basic':
        return 'text-green-400 bg-green-400/10';
      case 'Advanced':
        return 'text-yellow-400 bg-yellow-400/10';
      case 'Enterprise':
        return 'text-orange-400 bg-orange-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-brand-lg transition-all duration-500 hover:-translate-y-2">
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={solution.image}
          alt={solution.alt}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getComplexityColor(solution.complexity)}`}>
            {solution.complexity}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-brand-primary text-black rounded-full text-xs font-medium">
            {solution.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-brand-primary transition-colors duration-300">
          {solution.title}
        </h3>
        
        <p className="text-muted-foreground mb-4 line-clamp-3">
          {solution.description}
        </p>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="ClockIcon" size={16} className="text-brand-primary" />
              <span className="text-foreground font-medium">{solution.timeline}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="TrendingUpIcon" size={16} className="text-green-400" />
              <span className="text-green-400 font-medium">{solution.roi} ROI</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Key Features:</h4>
            <ul className="space-y-1">
              {solution.features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="CheckIcon" size={14} className="text-brand-primary flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Technologies:</h4>
            <div className="flex flex-wrap gap-2">
              {solution.technologies.slice(0, 4).map((tech, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
              {solution.technologies.length > 4 && (
                <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs font-medium">
                  +{solution.technologies.length - 4} more
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex space-x-3 mt-6">
         
          <button
            onClick={() => onCalculateROI(solution.id)}
            className="px-4 py-2.5 border border-brand-primary text-brand-primary rounded-lg font-semibold text-sm hover:bg-brand-primary hover:text-black transition-all duration-300"
          >
            <Icon name="CalculatorIcon" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolutionCard;