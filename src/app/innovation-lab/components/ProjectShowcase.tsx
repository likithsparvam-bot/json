import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  status: 'In Progress' | 'Completed' | 'Beta Testing';
  progress: number;
  technologies: string[];
  impact: string;
}

interface ProjectShowcaseProps {
  className?: string;
}

const ProjectShowcase = ({ className = '' }: ProjectShowcaseProps) => {
  const projects: Project[] = [
  {
    id: 1,
    title: "Quantum Computing Simulator",
    category: "Quantum Technology",
    description: "Revolutionary quantum computing simulation platform that enables businesses to test quantum algorithms before hardware implementation.",
    image: "https://images.unsplash.com/photo-1728305932524-4abdb62bf11d",
    alt: "Futuristic quantum computing visualization with glowing blue circuits and data streams",
    status: "In Progress",
    progress: 75,
    technologies: ["Quantum Algorithms", "Python", "Qiskit", "Machine Learning"],
    impact: "50x faster complex calculations"
  },
  {
    id: 2,
    title: "AI-Powered Predictive Analytics",
    category: "Artificial Intelligence",
    description: "Advanced machine learning platform that predicts market trends and business outcomes with unprecedented accuracy.",
    image: "https://images.unsplash.com/photo-1719650592946-55163c4994cb",
    alt: "Abstract AI neural network visualization with orange and blue data nodes connecting",
    status: "Beta Testing",
    progress: 90,
    technologies: ["TensorFlow", "PyTorch", "Neural Networks", "Big Data"],
    impact: "95% prediction accuracy"
  },
  {
    id: 3,
    title: "Blockchain Security Protocol",
    category: "Cybersecurity",
    description: "Next-generation blockchain security framework that provides quantum-resistant encryption for enterprise applications.",
    image: "https://images.unsplash.com/photo-1643599001801-66ef08ef6bbd",
    alt: "Digital blockchain network with golden cryptocurrency symbols and security locks",
    status: "Completed",
    progress: 100,
    technologies: ["Blockchain", "Cryptography", "Smart Contracts", "Solidity"],
    impact: "99.9% security enhancement"
  },
  {
    id: 4,
    title: "Edge Computing Framework",
    category: "Cloud Technology",
    description: "Distributed computing architecture that brings processing power closer to data sources for ultra-low latency applications.",
    image: "https://images.unsplash.com/photo-1682559736721-c2e77ff4c650",
    alt: "Modern server room with glowing orange LED lights and network equipment racks",
    status: "In Progress",
    progress: 60,
    technologies: ["Edge Computing", "Kubernetes", "Docker", "5G Networks"],
    impact: "80% latency reduction"
  },
  {
    id: 5,
    title: "Augmented Reality Interface",
    category: "Extended Reality",
    description: "Immersive AR platform that transforms how users interact with digital content in physical environments.",
    image: "https://images.unsplash.com/photo-1675668408848-47504a82b002",
    alt: "Person wearing AR headset with holographic interface projections in modern office",
    status: "Beta Testing",
    progress: 85,
    technologies: ["ARKit", "Unity", "Computer Vision", "3D Rendering"],
    impact: "300% user engagement"
  },
  {
    id: 6,
    title: "Sustainable Tech Initiative",
    category: "Green Technology",
    description: "Carbon-neutral computing solutions that reduce energy consumption while maintaining peak performance levels.",
    image: "https://images.unsplash.com/photo-1728073395364-b7c8f9211750",
    alt: "Wind turbines and solar panels in green landscape with digital overlay showing energy data",
    status: "In Progress",
    progress: 45,
    technologies: ["Green Computing", "Renewable Energy", "IoT", "Energy Analytics"],
    impact: "70% carbon footprint reduction"
  }];


  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Beta Testing':
        return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'In Progress':
        return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      default:
        return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  return (
    <section className={`py-24 bg-gradient-to-b from-background to-gray-900/50 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-orange-500/20 rounded-full px-6 py-3 mb-6">
            <Icon name="CubeIcon" size={20} className="text-brand-primary" />
            <span className="text-sm font-medium text-brand-primary">Project Showcase</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Breakthrough <span className="text-brand-gradient">Innovations</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our cutting-edge research projects that are shaping the future of technology and transforming industries worldwide.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) =>
          <div
            key={project.id}
            className="group bg-card/50 backdrop-blur-sm border border-border rounded-xl overflow-hidden hover:shadow-brand-lg transition-all duration-500 hover:scale-105 hover-lift">

              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <AppImage
                src={project.image}
                alt={project.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Status Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                  {project.status}
                </div>

                {/* Category */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-brand-gradient text-white px-3 py-1 rounded-full text-xs font-medium">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-brand-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-muted-foreground">Progress</span>
                    <span className="text-xs font-medium text-brand-primary">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                    className="bg-brand-gradient h-2 rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}>
                  </div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, index) =>
                  <span
                    key={index}
                    className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs">

                        {tech}
                      </span>
                  )}
                    {project.technologies.length > 3 &&
                  <span className="text-xs text-brand-primary">
                        +{project.technologies.length - 3} more
                      </span>
                  }
                  </div>
                </div>

                {/* Impact */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="ChartBarIcon" size={16} className="text-brand-primary" />
                    <span className="text-sm font-medium text-brand-primary">{project.impact}</span>
                  </div>
                  <button className="text-brand-primary hover:text-orange-400 transition-colors duration-300">
                    <Icon name="ArrowRightIcon" size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
      
        </div>
      </div>
    </section>);

};

export default ProjectShowcase;
