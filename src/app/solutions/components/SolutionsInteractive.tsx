'use client';

import React, { useState, useEffect } from 'react';
import SolutionCard from './SolutionCard';
import CategoryFilter from './CategoryFilter';
import ROICalculator from './ROICalculator';
import SolutionComparison from './SolutionComparison';
import ImplementationTimeline from './ImplementationTimeline';
import TechnologyStack from './TechnologyStack';
import Icon from '@/components/ui/AppIcon';

interface Solution {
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
}

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

const SolutionsInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isROICalculatorOpen, setIsROICalculatorOpen] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'comparison'>('grid');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockSolutions: Solution[] = [
  {
    id: '1',
    title: 'Cloud Infrastructure Modernization',
    description: 'Transform your legacy systems with scalable cloud architecture, automated deployment pipelines, and enterprise-grade security protocols for enhanced performance and reliability.',
    category: 'cloud',
    image: "https://images.unsplash.com/photo-1472696599328-db2570cd2021",
    alt: 'Modern data center with glowing server racks and network cables in blue lighting',
    features: [
    'Multi-cloud deployment strategy',
    'Automated CI/CD pipelines',
    'Infrastructure as Code (IaC)',
    'Real-time monitoring & alerting',
    'Cost optimization algorithms'],

    timeline: '3-6 months',
    roi: '300%',
    complexity: 'Enterprise',
    technologies: ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'Docker', 'Jenkins']
  },
  {
    id: '2',
    title: 'AI-Powered Analytics Platform',
    description: 'Leverage machine learning algorithms and predictive analytics to unlock actionable insights from your data, enabling data-driven decision making across your organization.',
    category: 'ai',
    image: "https://images.unsplash.com/photo-1678995635432-d9e89c7a8fc5",
    alt: 'Futuristic AI interface with holographic data visualizations and neural network patterns',
    features: [
    'Real-time data processing',
    'Predictive modeling',
    'Natural language queries',
    'Custom dashboard creation',
    'Automated report generation'],

    timeline: '4-8 months',
    roi: '450%',
    complexity: 'Advanced',
    technologies: ['Python', 'TensorFlow', 'Apache Spark', 'Elasticsearch', 'React', 'PostgreSQL']
  },
  {
    id: '3',
    title: 'Cybersecurity Framework',
    description: 'Comprehensive security solution with advanced threat detection, zero-trust architecture, and compliance management to protect your digital assets and sensitive data.',
    category: 'security',
    image: "https://images.unsplash.com/photo-1654588827084-b6f27735ba7d",
    alt: 'Digital security concept with glowing shield icon and network protection visualization',
    features: [
    'Zero-trust security model',
    'Advanced threat detection',
    'Compliance automation',
    'Identity & access management',
    'Security incident response'],

    timeline: '2-4 months',
    roi: '250%',
    complexity: 'Enterprise',
    technologies: ['Splunk', 'CrowdStrike', 'Okta', 'Palo Alto', 'Microsoft Sentinel', 'Nessus']
  },
  {
    id: '4',
    title: 'Digital Transformation Suite',
    description: 'End-to-end digital transformation with process automation, customer experience optimization, and digital workflow management for operational excellence.',
    category: 'digital',
    image: "https://images.unsplash.com/photo-1668854249321-d115fa311f71",
    alt: 'Digital transformation concept with interconnected business processes and technology icons',
    features: [
    'Process automation',
    'Customer journey mapping',
    'Digital workflow design',
    'Integration platform',
    'Performance analytics'],

    timeline: '6-12 months',
    roi: '380%',
    complexity: 'Enterprise',
    technologies: ['Salesforce', 'Microsoft Power Platform', 'UiPath', 'ServiceNow', 'Tableau', 'MuleSoft']
  },
  {
    id: '5',
    title: 'DevOps Acceleration',
    description: 'Streamline your development lifecycle with automated testing, continuous integration, and deployment orchestration for faster, more reliable software delivery.',
    category: 'devops',
    image: "https://images.unsplash.com/photo-1593720218365-b2076cfdefee",
    alt: 'DevOps workflow visualization with code deployment pipeline and automation tools',
    features: [
    'Automated testing frameworks',
    'Continuous integration/deployment',
    'Infrastructure monitoring',
    'Code quality analysis',
    'Release management'],

    timeline: '2-3 months',
    roi: '200%',
    complexity: 'Advanced',
    technologies: ['GitLab', 'Jenkins', 'SonarQube', 'Prometheus', 'Grafana', 'Ansible']
  },
  {
    id: '6',
    title: 'IoT Solutions Platform',
    description: 'Connect and manage IoT devices with real-time data collection, edge computing capabilities, and intelligent automation for smart business operations.',
    category: 'iot',
    image: "https://images.unsplash.com/photo-1584761650834-efc7932b9c4d",
    alt: 'IoT network visualization with connected devices and data flow in smart city environment',
    features: [
    'Device connectivity management',
    'Real-time data streaming',
    'Edge computing integration',
    'Predictive maintenance',
    'Remote monitoring dashboard'],

    timeline: '3-5 months',
    roi: '320%',
    complexity: 'Advanced',
    technologies: ['Azure IoT', 'AWS IoT Core', 'Node.js', 'MQTT', 'InfluxDB', 'Grafana']
  }];


  const mockCategories: Category[] = [
  { id: 'all', name: 'All Solutions', icon: 'Squares2X2Icon', count: mockSolutions.length },
  { id: 'cloud', name: 'Cloud & Infrastructure', icon: 'CloudIcon', count: mockSolutions.filter((s) => s.category === 'cloud').length },
  { id: 'ai', name: 'AI & Analytics', icon: 'CpuChipIcon', count: mockSolutions.filter((s) => s.category === 'ai').length },
  { id: 'security', name: 'Cybersecurity', icon: 'ShieldCheckIcon', count: mockSolutions.filter((s) => s.category === 'security').length },
  { id: 'digital', name: 'Digital Transformation', icon: 'ArrowPathIcon', count: mockSolutions.filter((s) => s.category === 'digital').length },
  { id: 'devops', name: 'DevOps & Automation', icon: 'CogIcon', count: mockSolutions.filter((s) => s.category === 'devops').length },
  { id: 'iot', name: 'IoT Solutions', icon: 'WifiIcon', count: mockSolutions.filter((s) => s.category === 'iot').length }];


  const mockComparisonFeatures = [
  { name: 'Implementation Time', basic: '1-2 months', advanced: '3-6 months', enterprise: '6-12 months' },
  { name: 'Custom Integrations', basic: false, advanced: true, enterprise: true },
  { name: '24/7 Support', basic: false, advanced: true, enterprise: true },
  { name: 'Advanced Analytics', basic: false, advanced: true, enterprise: true },
  { name: 'Multi-Cloud Support', basic: false, advanced: false, enterprise: true },
  { name: 'Compliance Frameworks', basic: 'Basic', advanced: 'Extended', enterprise: 'Enterprise' },
  { name: 'API Access', basic: 'Limited', advanced: 'Full', enterprise: 'Full + Custom' },
  { name: 'Training & Onboarding', basic: 'Self-service', advanced: 'Guided', enterprise: 'Dedicated' }];


  const mockTimelinePhases = [
  {
    id: '1',
    title: 'Discovery & Assessment',
    description: 'Comprehensive analysis of current systems, requirements gathering, and solution architecture design.',
    duration: '2-4 weeks',
    deliverables: [
    'Current state assessment report',
    'Technical requirements document',
    'Solution architecture blueprint',
    'Implementation roadmap'],

    icon: 'MagnifyingGlassIcon'
  },
  {
    id: '2',
    title: 'Design & Planning',
    description: 'Detailed system design, technology selection, and project planning with stakeholder alignment.',
    duration: '3-6 weeks',
    deliverables: [
    'Detailed technical specifications',
    'UI/UX design mockups',
    'Integration architecture',
    'Project timeline & milestones'],

    icon: 'PencilSquareIcon'
  },
  {
    id: '3',
    title: 'Development & Integration',
    description: 'Core development, system integration, and initial testing phases with regular progress reviews.',
    duration: '8-16 weeks',
    deliverables: [
    'Core system development',
    'Third-party integrations',
    'Initial testing & QA',
    'Progress demonstrations'],

    icon: 'CodeBracketIcon'
  },
  {
    id: '4',
    title: 'Testing & Deployment',
    description: 'Comprehensive testing, user acceptance testing, and production deployment with monitoring setup.',
    duration: '2-4 weeks',
    deliverables: [
    'Complete system testing',
    'User acceptance testing',
    'Production deployment',
    'Monitoring & alerting setup'],

    icon: 'RocketLaunchIcon'
  },
  {
    id: '5',
    title: 'Training & Support',
    description: 'User training, documentation handover, and ongoing support setup for smooth operations.',
    duration: '2-3 weeks',
    deliverables: [
    'User training sessions',
    'Technical documentation',
    'Support procedures',
    'Knowledge transfer'],

    icon: 'AcademicCapIcon'
  }];


  const mockTechnologies = [
  {
    name: 'Amazon Web Services',
    category: 'Cloud Platforms',
    description: 'Comprehensive cloud computing platform with scalable infrastructure services.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ce3ecf75-1762336952172.png",
    alt: 'AWS cloud services logo on digital background',
    expertise: 'Expert' as const
  },
  {
    name: 'Microsoft Azure',
    category: 'Cloud Platforms',
    description: 'Enterprise cloud platform with integrated AI and analytics capabilities.',
    image: "https://images.unsplash.com/photo-1667984390538-3dea7a3fe33d",
    alt: 'Microsoft Azure cloud platform interface',
    expertise: 'Expert' as const
  },
  {
    name: 'Kubernetes',
    category: 'Container Orchestration',
    description: 'Container orchestration platform for automated deployment and scaling.',
    image: "https://images.unsplash.com/photo-1542503892-f5bca333f3bc",
    alt: 'Kubernetes container orchestration dashboard',
    expertise: 'Advanced' as const
  },
  {
    name: 'TensorFlow',
    category: 'AI & Machine Learning',
    description: 'Open-source machine learning framework for building AI applications.',
    image: "https://images.unsplash.com/photo-1693106603969-a6116a49b6e9",
    alt: 'TensorFlow machine learning framework visualization',
    expertise: 'Expert' as const
  },
  {
    name: 'React',
    category: 'Frontend Development',
    description: 'Modern JavaScript library for building interactive user interfaces.',
    image: "https://images.unsplash.com/photo-1670057046254-3b5095eb4b66",
    alt: 'React JavaScript framework code editor',
    expertise: 'Expert' as const
  },
  {
    name: 'PostgreSQL',
    category: 'Databases',
    description: 'Advanced open-source relational database with powerful features.',
    image: "https://images.unsplash.com/photo-1718891132109-faa9f7943a30",
    alt: 'PostgreSQL database management interface',
    expertise: 'Advanced' as const
  }];


  const filteredSolutions = mockSolutions.filter((solution) => {
    const matchesCategory = activeCategory === 'all' || solution.category === activeCategory;
    const matchesSearch = solution.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    solution.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLearnMore = (solutionId: string) => {
    // Mock navigation to solution detail
    console.log('Navigate to solution:', solutionId);
  };

  const handleCalculateROI = (solutionId: string) => {
    const solution = mockSolutions.find((s) => s.id === solutionId);
    if (solution) {
      setSelectedSolution(solution.title);
      setIsROICalculatorOpen(true);
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-6 py-24">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) =>
              <div key={i} className="h-96 bg-muted rounded-xl"></div>
              )}
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-secondary/5"></div>
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Technology Solutions That
              <span className="text-brand-gradient block">Transform Business</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Discover our comprehensive suite of cutting-edge technology solutions designed to accelerate your digital transformation journey and drive measurable business outcomes.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Icon name="MagnifyingGlassIcon" size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search solutions, technologies, or use cases..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-xl text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent" />

              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                viewMode === 'grid' ? 'bg-brand-gradient text-white shadow-brand' : 'bg-card text-foreground border border-border hover:border-brand-primary'}`
                }>

                <Icon name="Squares2X2Icon" size={18} />
                <span>Grid View</span>
              </button>
              <button
                onClick={() => setViewMode('comparison')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                viewMode === 'comparison' ? 'bg-brand-gradient text-white shadow-brand' : 'bg-card text-foreground border border-border hover:border-brand-primary'}`
                }>

                <Icon name="TableCellsIcon" size={18} />
                <span>Compare</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Content */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          {viewMode === 'grid' ?
          <>
              {/* Category Filter */}
              <CategoryFilter
              categories={mockCategories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory} />


              {/* Solutions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {filteredSolutions.map((solution) =>
              <SolutionCard
                key={solution.id}
                solution={solution}
                onLearnMore={handleLearnMore}
                onCalculateROI={handleCalculateROI} />

              )}
              </div>

              {filteredSolutions.length === 0 &&
            <div className="text-center py-16">
                  <Icon name="MagnifyingGlassIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No solutions found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search criteria or browse all categories.
                  </p>
                </div>
            }
            </> :

          <SolutionComparison features={mockComparisonFeatures} />
          }

          {/* Implementation Timeline */}
          <div className="mb-16">
            <ImplementationTimeline phases={mockTimelinePhases} />
          </div>

          {/* Technology Stack */}
          <div className="mb-16">
            <TechnologyStack technologies={mockTechnologies} />
          </div>

          {/* CTA Section */}
          <div className="bg-brand-gradient rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss how our technology solutions can drive your digital transformation and deliver measurable results for your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator Modal */}
      <ROICalculator
        isOpen={isROICalculatorOpen}
        onClose={() => setIsROICalculatorOpen(false)}
        solutionTitle={selectedSolution} />

    </div>);

};

export default SolutionsInteractive;