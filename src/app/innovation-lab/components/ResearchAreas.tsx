import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface ResearchArea {
  id: number;
  title: string;
  description: string;
  icon: string;
  projects: number;
  investment: string;
  breakthroughs: string[];
  color: string;
}

interface ResearchAreasProps {
  className?: string;
}

const ResearchAreas = ({ className = '' }: ResearchAreasProps) => {
  const researchAreas: ResearchArea[] = [
    {
      id: 1,
      title: "Artificial Intelligence",
      description: "Advanced machine learning algorithms, neural networks, and cognitive computing systems that mimic human intelligence.",
      icon: "CpuChipIcon",
      projects: 12,
      investment: "$2.5M",
      breakthroughs: ["GPT-4 Integration", "Computer Vision", "Natural Language Processing"],
      color: "from-blue-500 to-purple-600"
    },
    {
      id: 2,
      title: "Quantum Computing",
      description: "Revolutionary quantum algorithms and hardware solutions for solving complex computational problems.",
      icon: "BeakerIcon",
      projects: 8,
      investment: "$3.2M",
      breakthroughs: ["Quantum Supremacy", "Error Correction", "Quantum Cryptography"],
      color: "from-green-500 to-teal-600"
    },
    {
      id: 3,
      title: "Blockchain Technology",
      description: "Decentralized systems, smart contracts, and distributed ledger technologies for secure transactions.",
      icon: "ShieldCheckIcon",
      projects: 15,
      investment: "$1.8M",
      breakthroughs: ["DeFi Protocols", "NFT Platforms", "Cross-chain Solutions"],
      color: "from-yellow-500 to-orange-600"
    },
    {
      id: 4,
      title: "Internet of Things",
      description: "Connected devices, sensor networks, and edge computing solutions for smart environments.",
      icon: "WifiIcon",
      projects: 20,
      investment: "$2.1M",
      breakthroughs: ["5G Integration", "Edge Analytics", "Smart Cities"],
      color: "from-pink-500 to-red-600"
    },
    {
      id: 5,
      title: "Cybersecurity",
      description: "Advanced threat detection, zero-trust architectures, and quantum-resistant security protocols.",
      icon: "LockClosedIcon",
      projects: 10,
      investment: "$2.8M",
      breakthroughs: ["Zero-Day Detection", "Behavioral Analytics", "Quantum Encryption"],
      color: "from-indigo-500 to-blue-600"
    },
    {
      id: 6,
      title: "Extended Reality",
      description: "Immersive AR/VR experiences, spatial computing, and mixed reality applications for various industries.",
      icon: "EyeIcon",
      projects: 7,
      investment: "$1.9M",
      breakthroughs: ["Haptic Feedback", "Spatial Mapping", "Neural Interfaces"],
      color: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <section className={`py-24 bg-gradient-to-b from-gray-900/50 to-background ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-orange-500/20 rounded-full px-6 py-3 mb-6">
            <Icon name="AcademicCapIcon" size={20} className="text-brand-primary" />
            <span className="text-sm font-medium text-brand-primary">Research Focus</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Research <span className="text-brand-gradient">Areas</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our multidisciplinary research spans across cutting-edge technologies, driving innovation and creating breakthrough solutions for tomorrow's challenges.
          </p>
        </div>

        {/* Research Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {researchAreas.map((area) => (
            <div
              key={area.id}
              className="group relative bg-card/30 backdrop-blur-sm border border-border rounded-xl p-8 hover:shadow-brand-lg transition-all duration-500 hover:scale-105 hover-lift overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${area.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${area.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon name={area.icon as any} size={32} className="text-white" />
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-brand-primary transition-colors duration-300">
                  {area.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {area.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-primary">{area.projects}</div>
                    <div className="text-xs text-muted-foreground">Active Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-primary">{area.investment}</div>
                    <div className="text-xs text-muted-foreground">Investment</div>
                  </div>
                </div>

                {/* Breakthroughs */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Key Breakthroughs</h4>
                  <div className="space-y-2">
                    {area.breakthroughs.map((breakthrough, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-brand-primary rounded-full"></div>
                        <span className="text-xs text-muted-foreground">{breakthrough}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-primary/20 rounded-xl transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Investment Summary */}
        <div className="mt-16 bg-card/30 backdrop-blur-sm border border-border rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-brand-primary mb-2">$14.3M</div>
              <div className="text-sm text-muted-foreground">Total R&D Investment</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-brand-primary mb-2">72</div>
              <div className="text-sm text-muted-foreground">Active Projects</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-brand-primary mb-2">150+</div>
              <div className="text-sm text-muted-foreground">Research Papers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-brand-primary mb-2">25</div>
              <div className="text-sm text-muted-foreground">Patent Applications</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchAreas;