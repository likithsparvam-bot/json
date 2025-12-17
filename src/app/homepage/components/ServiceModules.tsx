import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
  href: string;
  color: string;
}

interface ServiceModulesProps {
  className?: string;
}

const ServiceModules = ({ className = '' }: ServiceModulesProps) => {
  const services: Service[] = [
    {
      id: 1,
      title: "AI & Machine Learning",
      description: "Intelligent automation and predictive analytics to transform your business operations",
      icon: "CpuChipIcon",
      features: ["Natural Language Processing", "Computer Vision", "Predictive Analytics", "Automated Decision Making"],
      href: "/solutions",
      color: "from-orange-500 to-yellow-500"
    },
    {
      id: 2,
      title: "Cloud Infrastructure",
      description: "Scalable, secure, and cost-effective cloud solutions for modern enterprises",
      icon: "CloudIcon",
      features: ["Multi-Cloud Strategy", "DevOps Automation", "Security & Compliance", "Performance Optimization"],
      href: "/solutions",
      color: "from-yellow-500 to-orange-400"
    },
    {
      id: 3,
      title: "Digital Transformation",
      description: "End-to-end transformation strategies that drive innovation and growth",
      icon: "ArrowTrendingUpIcon",
      features: ["Process Automation", "Legacy Modernization", "Data Analytics", "Change Management"],
      href: "/solutions",
      color: "from-orange-400 to-yellow-600"
    },
    {
      id: 4,
      title: "Cybersecurity",
      description: "Comprehensive security solutions to protect your digital assets and operations",
      icon: "ShieldCheckIcon",
      features: ["Threat Detection", "Risk Assessment", "Compliance Management", "Incident Response"],
      href: "/solutions",
      color: "from-yellow-600 to-orange-500"
    },
    {
      id: 5,
      title: "Data Engineering",
      description: "Build robust data pipelines and analytics platforms for data-driven decisions",
      icon: "CircuitBoardIcon",
      features: ["Data Pipeline Design", "Real-time Analytics", "Data Warehousing", "Business Intelligence"],
      href: "/solutions",
      color: "from-orange-500 to-yellow-400"
    },
    {
      id: 6,
      title: "Innovation Lab",
      description: "Cutting-edge R&D and prototype development for next-generation solutions",
      icon: "BeakerIcon",
      features: ["Proof of Concept", "Rapid Prototyping", "Technology Research", "Innovation Strategy"],
      href: "/innovation-lab",
      color: "from-yellow-400 to-orange-600"
    }
  ];

  return (
    <section className={`py-20 bg-muted/30 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Technology
            <span className="text-brand-gradient"> Solutions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive technology services designed to accelerate your digital transformation 
            and drive sustainable business growth through innovation.
          </p>
        </div>

        <div className="homepage-wrapper">
          <div className="homepage-inner" style={{ '--quantity': services.length } as React.CSSProperties}>
            {services.map((service, index) => (
              <div
                key={service.id}
                className="homepage-card"
                style={{
                  '--index': index,
                  '--color-card': service.color.includes('orange-500') ? '252, 142, 142' :
                                   service.color.includes('yellow-500') ? '252, 252, 142' :
                                   service.color.includes('orange-400') ? '252, 208, 142' :
                                   service.color.includes('yellow-600') ? '252, 142, 239' :
                                   service.color.includes('yellow-400') ? '204, 142, 252' :
                                   '142, 202, 252'
                } as React.CSSProperties}
              >
                <div className="homepage-img">
                  {/* Icon */}
                  <div className="flex items-center justify-center h-full">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center shadow-brand`}>
                      <Icon name={service.icon as any} size={32} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Link
            href="/solutions"
            className="inline-flex items-center bg-brand-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-brand hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300 hover-lift"
          >
            Explore All Solutions
            <Icon name="ArrowRightIcon" size={20} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceModules;