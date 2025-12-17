import React from 'react';
import AppImage from '@/components/ui/AppImage';

interface Technology {
  name: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  expertise: 'Expert' | 'Advanced' | 'Intermediate';
}

interface TechnologyStackProps {
  technologies: Technology[];
}

const TechnologyStack = ({ technologies }: TechnologyStackProps) => {
  const getExpertiseColor = (level: string) => {
    switch (level) {
      case 'Expert':
        return 'text-green-400 bg-green-400/10';
      case 'Advanced':
        return 'text-yellow-400 bg-yellow-400/10';
      case 'Intermediate':
        return 'text-blue-400 bg-blue-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const categories = [...new Set(technologies.map(tech => tech.category))];

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-foreground mb-2">Technology Stack</h3>
        <p className="text-muted-foreground">Cutting-edge technologies we leverage for solutions</p>
      </div>

      <div className="space-y-8">
        {categories.map((category) => (
          <div key={category}>
            <h4 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">
              {category}
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technologies
                .filter(tech => tech.category === category)
                .map((tech, index) => (
                  <div
                    key={index}
                    className="group p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-all duration-300 hover:shadow-brand"
                  >
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-background">
                        <AppImage
                          src={tech.image}
                          alt={tech.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="font-semibold text-foreground group-hover:text-brand-primary transition-colors duration-300">
                          {tech.name}
                        </h5>
                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${getExpertiseColor(tech.expertise)}`}>
                          {tech.expertise}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      {tech.description}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechnologyStack;