'use client';

import React, { useState, useEffect } from 'react';
import CaseStudyFilters from './CaseStudyFilters';
import CaseStudyCard from './CaseStudyCard';
import FeaturedCaseStudy from './FeaturedCaseStudy';
import ROICalculator from './ROICalculator';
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
  tags: string[];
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
  metrics: CaseStudyMetric[];
  videoUrl: string;
  testimonial: {
    quote: string;
    author: string;
    position: string;
    avatar: string;
    avatarAlt: string;
  };
}

interface CaseStudiesInteractiveProps {
  className?: string;
}

const CaseStudiesInteractive = ({ className = '' }: CaseStudiesInteractiveProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>(['all']);
  const [filteredCaseStudies, setFilteredCaseStudies] = useState<CaseStudyData[]>([]);
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'roi'>('recent');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const featuredCaseStudy: FeaturedCaseStudyData = {
    id: 'fintech-transformation',
    title: 'AI-Powered Trading Platform Revolution',
    client: 'TechFlow Solutions',
    industry: 'FinTech',
    description: 'Complete digital transformation of a traditional trading platform using cutting-edge AI and machine learning technologies, resulting in 300% increase in trading volume and 85% reduction in processing time.',
    challenge: 'TechFlow Solutions faced significant challenges with their legacy trading platform: slow transaction processing, limited scalability, outdated user interface, and inability to handle high-frequency trading demands. The system was losing clients to more modern competitors.',
    solution: 'We implemented a comprehensive AI-powered solution including real-time market analysis, automated risk assessment, intelligent portfolio optimization, and a modern React-based interface. The platform now processes thousands of transactions per second with 99.9% uptime.',
    image: "https://images.unsplash.com/photo-1642052502475-80b12419d548",
    alt: 'Modern trading platform dashboard showing real-time market data, charts, and AI-powered analytics on multiple screens',
    duration: '8 months',
    teamSize: 12,
    technologies: ['React', 'Node.js', 'Python', 'TensorFlow', 'AWS', 'Redis', 'PostgreSQL'],
    metrics: [
    { label: 'Trading Volume', value: '+300%', change: '+285%', icon: 'TrendingUpIcon' },
    { label: 'Processing Speed', value: '85%', change: 'faster', icon: 'BoltIcon' },
    { label: 'User Satisfaction', value: '96%', change: '+45%', icon: 'FaceSmileIcon' },
    { label: 'Revenue Growth', value: '$2.4M', change: '+180%', icon: 'BanknotesIcon' }],

    videoUrl: 'https://example.com/video',
    testimonial: {
      quote: 'Parvam transformed our entire business model. The AI-powered platform exceeded all our expectations and positioned us as a market leader.',
      author: 'Sarah Chen',
      position: 'CEO, TechFlow Solutions',
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_14533b71d-1762273286220.png",
      avatarAlt: 'Professional headshot of Sarah Chen, Asian woman with short black hair in navy business suit'
    }
  };

  const allCaseStudies: CaseStudyData[] = [
  {
    id: 'healthcare-ai',
    title: 'AI Diagnostic System Implementation',
    client: 'MediCore Health',
    industry: 'Healthcare',
    description: 'Revolutionary AI-powered diagnostic system that reduced diagnosis time by 70% and improved accuracy by 45% across multiple medical specialties.',
    image: "https://images.unsplash.com/photo-1625295624642-b0c226d59ad6",
    alt: 'Medical professional using AI diagnostic system on tablet showing patient scan results and analysis',
    duration: '6 months',
    teamSize: 8,
    technologies: ['Python', 'TensorFlow', 'React', 'FastAPI', 'Docker'],
    metrics: [
    { label: 'Diagnosis Speed', value: '70%', change: 'faster', icon: 'ClockIcon' },
    { label: 'Accuracy Rate', value: '94%', change: '+45%', icon: 'CheckCircleIcon' }],

    featured: true,
    videoUrl: 'https://example.com/video',
    tags: ['ai-ml', 'healthcare']
  },
  {
    id: 'ecommerce-automation',
    title: 'E-commerce Process Automation',
    client: 'RetailMax Pro',
    industry: 'E-commerce',
    description: 'End-to-end automation of inventory management, order processing, and customer service operations, resulting in 60% cost reduction.',
    image: "https://images.unsplash.com/photo-1701313056413-0915e1adf204",
    alt: 'Automated warehouse with robotic systems managing inventory and order fulfillment processes',
    duration: '4 months',
    teamSize: 6,
    technologies: ['Node.js', 'MongoDB', 'React', 'AWS Lambda', 'Stripe API'],
    metrics: [
    { label: 'Cost Reduction', value: '60%', change: '-$480K', icon: 'ArrowDownIcon' },
    { label: 'Order Processing', value: '3x', change: 'faster', icon: 'TruckIcon' }],

    featured: false,
    tags: ['automation', 'ecommerce']
  },
  {
    id: 'manufacturing-iot',
    title: 'Smart Manufacturing IoT Platform',
    client: 'ManufactureX',
    industry: 'Manufacturing',
    description: 'IoT-enabled smart manufacturing platform with predictive maintenance and real-time monitoring, increasing efficiency by 40%.',
    image: "https://images.unsplash.com/photo-1557053198-a8c0fa8b6c12",
    alt: 'Industrial IoT sensors and monitoring systems in modern manufacturing facility with real-time data displays',
    duration: '10 months',
    teamSize: 10,
    technologies: ['IoT', 'Python', 'InfluxDB', 'Grafana', 'MQTT', 'Edge Computing'],
    metrics: [
    { label: 'Efficiency Gain', value: '40%', change: '+35%', icon: 'CogIcon' },
    { label: 'Downtime Reduction', value: '65%', change: '-8 hours', icon: 'WrenchScrewdriverIcon' }],

    featured: false,
    tags: ['automation', 'manufacturing']
  },
  {
    id: 'education-platform',
    title: 'Virtual Learning Platform',
    client: 'EduTech Global',
    industry: 'Education',
    description: 'Comprehensive virtual learning platform with AI-powered personalized learning paths and real-time collaboration tools.',
    image: "https://images.unsplash.com/photo-1558301285-c3d15a72670b",
    alt: 'Students using virtual learning platform on laptops with interactive educational content and video conferencing',
    duration: '5 months',
    teamSize: 7,
    technologies: ['React', 'Node.js', 'WebRTC', 'MongoDB', 'Socket.io'],
    metrics: [
    { label: 'Student Engagement', value: '+85%', change: '+60%', icon: 'AcademicCapIcon' },
    { label: 'Learning Outcomes', value: '+50%', change: 'improved', icon: 'ChartBarIcon' }],

    featured: false,
    tags: ['ai-ml', 'education']
  },
  {
    id: 'fintech-security',
    title: 'Advanced Cybersecurity Framework',
    client: 'SecureBank',
    industry: 'FinTech',
    description: 'Multi-layered cybersecurity framework with AI-powered threat detection and automated incident response capabilities.',
    image: "https://images.unsplash.com/photo-1467105965775-f749f2ca0411",
    alt: 'Cybersecurity command center with multiple monitors showing threat detection dashboards and security analytics',
    duration: '7 months',
    teamSize: 9,
    technologies: ['Python', 'Elasticsearch', 'Kibana', 'Machine Learning', 'AWS Security'],
    metrics: [
    { label: 'Threat Detection', value: '99.8%', change: '+25%', icon: 'ShieldCheckIcon' },
    { label: 'Response Time', value: '90%', change: 'faster', icon: 'BoltIcon' }],

    featured: true,
    videoUrl: 'https://example.com/video',
    tags: ['security', 'fintech']
  },
  {
    id: 'cloud-migration',
    title: 'Enterprise Cloud Migration',
    client: 'CloudFirst Inc',
    industry: 'Technology',
    description: 'Complete migration of legacy enterprise systems to cloud infrastructure with zero downtime and 50% cost savings.',
    image: "https://images.unsplash.com/photo-1586085030200-6d20de872ecd",
    alt: 'Cloud infrastructure visualization showing data migration and distributed computing systems across global networks',
    duration: '12 months',
    teamSize: 15,
    technologies: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins'],
    metrics: [
    { label: 'Cost Savings', value: '50%', change: '-$1.2M', icon: 'BanknotesIcon' },
    { label: 'Performance', value: '3x', change: 'faster', icon: 'RocketLaunchIcon' }],

    featured: false,
    tags: ['cloud', 'technology']
  }];


  useEffect(() => {
    if (!isHydrated) return;

    let filtered = allCaseStudies;

    // Apply filters
    if (!activeFilters.includes('all')) {
      filtered = allCaseStudies.filter((caseStudy) =>
      activeFilters.some((filter) =>
      caseStudy.industry.toLowerCase().includes(filter) ||
      caseStudy.tags.includes(filter)
      )
      );
    }

    // Apply sorting
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        case 'roi':
          return b.metrics.length - a.metrics.length;
        case 'recent':
        default:
          return 0; // Keep original order for recent
      }
    });

    setFilteredCaseStudies(filtered);
  }, [activeFilters, sortBy, isHydrated]);

  const handleFilterChange = (filters: string[]) => {
    setActiveFilters(filters);
  };

  if (!isHydrated) {
    return (
      <div className={`py-16 ${className}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="animate-pulse space-y-8">
            <div className="h-96 bg-muted rounded-2xl"></div>
            <div className="grid lg:grid-cols-4 gap-8">
              <div className="h-64 bg-muted rounded-xl"></div>
              <div className="lg:col-span-3 grid md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) =>
                <div key={i} className="h-64 bg-muted rounded-xl"></div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className={`py-16 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Featured Case Study */}
        <div className="mb-16">
          <FeaturedCaseStudy caseStudy={featuredCaseStudy} />
        </div>

        {/* ROI Calculator */}
        <div className="mb-16">
          <ROICalculator />
        </div>

        {/* Case Studies Grid */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <CaseStudyFilters onFilterChange={handleFilterChange} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Header & Sort */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  All Case Studies
                </h2>
                <p className="text-muted-foreground">
                  Showing {filteredCaseStudies.length} of {allCaseStudies.length} case studies
                </p>
              </div>
              <div className="mt-4 sm:mt-0">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent">

                  <option value="recent">Most Recent</option>
                  <option value="popular">Most Popular</option>
                  <option value="roi">Highest ROI</option>
                </select>
              </div>
            </div>

            {/* Case Studies Grid */}
            {filteredCaseStudies.length > 0 ?
            <div className="grid md:grid-cols-2 gap-6">
                {filteredCaseStudies.map((caseStudy) =>
              <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
              )}
              </div> :

            <div className="text-center py-16">
                <Icon name="MagnifyingGlassIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No case studies found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters to see more results
                </p>
                <button
                onClick={() => setActiveFilters(['all'])}
                className="bg-brand-gradient text-white px-6 py-2 rounded-lg font-semibold hover:shadow-brand transition-all duration-300">

                  Clear Filters
                </button>
              </div>
            }
          </div>
        </div>
      </div>
    </div>);

};

export default CaseStudiesInteractive;