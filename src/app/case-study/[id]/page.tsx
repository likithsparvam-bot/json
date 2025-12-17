import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import { notFound } from 'next/navigation';

// Mock data - in a real app, this would come from a database or API
const caseStudies = [
  {
    id: 'healthcare-ai',
    title: 'AI-Powered Healthcare Analytics Platform',
    client: 'MedTech Solutions',
    industry: 'Healthcare',
    description: 'Revolutionized patient care with predictive analytics and AI-driven diagnostics.',
    challenge: 'The client needed to process massive amounts of patient data in real-time while maintaining HIPAA compliance.',
    solution: 'Developed a scalable AI platform using machine learning algorithms to predict patient outcomes and optimize treatment plans.',
    image: '/images/case-studies/healthcare-ai.jpg',
    alt: 'Healthcare AI platform dashboard',
    duration: '8 months',
    teamSize: 12,
    technologies: ['Python', 'TensorFlow', 'React', 'AWS', 'PostgreSQL'],
    metrics: [
      { label: 'Accuracy Improvement', value: '35%', change: '+35%', icon: 'TrendingUpIcon' },
      { label: 'Processing Speed', value: '10x', change: '10x faster', icon: 'BoltIcon' },
      { label: 'Cost Reduction', value: '$2.5M', change: '-40%', icon: 'CurrencyDollarIcon' },
      { label: 'Patient Outcomes', value: '28%', change: '+28%', icon: 'HeartIcon' }
    ],
    videoUrl: '/videos/healthcare-ai-demo.mp4',
    testimonial: {
      quote: 'This AI platform has transformed how we approach patient care. The predictive analytics have saved countless lives.',
      author: 'Dr. Sarah Johnson',
      position: 'Chief Medical Officer',
      avatar: '/images/testimonials/sarah-johnson.jpg',
      avatarAlt: 'Dr. Sarah Johnson'
    }
  },
  {
    id: 'cloud-migration',
    title: 'Enterprise Cloud Migration & Modernization',
    client: 'Global Finance Corp',
    industry: 'Financial Services',
    description: 'Successfully migrated legacy systems to cloud infrastructure, improving scalability and reducing costs by 60%.',
    challenge: 'The client had outdated legacy systems running on-premises that were expensive to maintain and lacked scalability.',
    solution: 'Executed a comprehensive cloud migration strategy using AWS, modernizing applications and implementing DevOps practices.',
    image: '/images/case-studies/cloud-migration.jpg',
    alt: 'Cloud infrastructure diagram',
    duration: '12 months',
    teamSize: 18,
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins'],
    metrics: [
      { label: 'Cost Reduction', value: '60%', change: '-60%', icon: 'CurrencyDollarIcon' },
      { label: 'Performance', value: '5x', change: '5x faster', icon: 'BoltIcon' },
      { label: 'Uptime', value: '99.9%', change: '+15%', icon: 'ShieldCheckIcon' },
      { label: 'Scalability', value: '10x', change: '10x capacity', icon: 'ArrowUpIcon' }
    ],
    videoUrl: '/videos/cloud-migration-demo.mp4',
    testimonial: {
      quote: 'The cloud migration transformed our business operations. We now have the agility to respond to market changes instantly.',
      author: 'Michael Chen',
      position: 'CTO',
      avatar: '/images/testimonials/michael-chen.jpg',
      avatarAlt: 'Michael Chen'
    }
  },
  {
    id: 'fintech-security',
    title: 'Advanced Security Solutions for FinTech',
    client: 'SecurePay Inc',
    industry: 'Financial Technology',
    description: 'Implemented cutting-edge security measures to protect financial transactions and user data.',
    challenge: 'The client needed robust security solutions to comply with financial regulations and protect against cyber threats.',
    solution: 'Developed a comprehensive security framework using AI-driven threat detection and blockchain technology.',
    image: '/images/case-studies/fintech-security.jpg',
    alt: 'FinTech security dashboard',
    duration: '10 months',
    teamSize: 15,
    technologies: ['Python', 'AI/ML', 'Blockchain', 'AWS', 'Kubernetes'],
    metrics: [
      { label: 'Security Incidents', value: '95%', change: '-95%', icon: 'ShieldCheckIcon' },
      { label: 'Response Time', value: '<1min', change: '10x faster', icon: 'BoltIcon' },
      { label: 'Compliance Score', value: '100%', change: '+100%', icon: 'CheckCircleIcon' },
      { label: 'User Trust', value: '98%', change: '+20%', icon: 'HeartIcon' }
    ],
    videoUrl: '/videos/fintech-security-demo.mp4',
    testimonial: {
      quote: 'Our security has never been stronger. This solution gives us peace of mind and our customers confidence.',
      author: 'Lisa Rodriguez',
      position: 'CISO',
      avatar: '/images/testimonials/lisa-rodriguez.jpg',
      avatarAlt: 'Lisa Rodriguez'
    }
  },
  {
    id: 'ecommerce-automation',
    title: 'E-Commerce Platform Automation',
    client: 'ShopSmart Global',
    industry: 'E-Commerce',
    description: 'Automated order processing and inventory management, increasing efficiency by 300%.',
    challenge: 'Manual processes were causing delays and errors in order processing and inventory tracking.',
    solution: 'Implemented AI-powered automation for order fulfillment, inventory management, and customer service.',
    image: '/images/case-studies/ecommerce-automation.jpg',
    alt: 'E-commerce automation system',
    duration: '9 months',
    teamSize: 14,
    technologies: ['React', 'Node.js', 'AI/ML', 'MongoDB', 'AWS'],
    metrics: [
      { label: 'Processing Speed', value: '300%', change: '+300%', icon: 'BoltIcon' },
      { label: 'Error Rate', value: '0.1%', change: '-99%', icon: 'ExclamationTriangleIcon' },
      { label: 'Customer Satisfaction', value: '95%', change: '+25%', icon: 'HeartIcon' },
      { label: 'Revenue Growth', value: '40%', change: '+40%', icon: 'TrendingUpIcon' }
    ],
    videoUrl: '/videos/ecommerce-automation-demo.mp4',
    testimonial: {
      quote: 'Automation has revolutionized our operations. We can now handle 10x more orders with the same team.',
      author: 'David Kim',
      position: 'Operations Director',
      avatar: '/images/testimonials/david-kim.jpg',
      avatarAlt: 'David Kim'
    }
  },
  {
    id: 'manufacturing-iot',
    title: 'IoT-Driven Smart Manufacturing',
    client: 'Industrio Corp',
    industry: 'Manufacturing',
    description: 'Transformed traditional manufacturing with IoT sensors and predictive maintenance.',
    challenge: 'Equipment downtime and maintenance costs were impacting production efficiency.',
    solution: 'Deployed IoT sensors and AI analytics for real-time monitoring and predictive maintenance.',
    image: '/images/case-studies/manufacturing-iot.jpg',
    alt: 'IoT manufacturing setup',
    duration: '14 months',
    teamSize: 20,
    technologies: ['IoT', 'Python', 'TensorFlow', 'Azure', 'SQL Server'],
    metrics: [
      { label: 'Downtime Reduction', value: '75%', change: '-75%', icon: 'ArrowDownIcon' },
      { label: 'Efficiency Gain', value: '45%', change: '+45%', icon: 'TrendingUpIcon' },
      { label: 'Cost Savings', value: '$3.2M', change: '-50%', icon: 'CurrencyDollarIcon' },
      { label: 'Product Quality', value: '99.5%', change: '+15%', icon: 'CheckCircleIcon' }
    ],
    videoUrl: '/videos/manufacturing-iot-demo.mp4',
    testimonial: {
      quote: 'IoT has given us unprecedented visibility into our operations. Predictive maintenance is a game-changer.',
      author: 'Robert Zhang',
      position: 'Plant Manager',
      avatar: '/images/testimonials/robert-zhang.jpg',
      avatarAlt: 'Robert Zhang'
    }
  },
  {
    id: 'education-platform',
    title: 'Next-Gen Learning Management System',
    client: 'EduTech Academy',
    industry: 'Education',
    description: 'Created an interactive learning platform that personalized education for 50,000+ students.',
    challenge: 'Traditional learning methods were not engaging enough and lacked personalization.',
    solution: 'Developed an AI-powered LMS with adaptive learning paths and interactive content.',
    image: '/images/case-studies/education-platform.jpg',
    alt: 'Education platform interface',
    duration: '11 months',
    teamSize: 16,
    technologies: ['React', 'Python', 'AI/ML', 'PostgreSQL', 'AWS'],
    metrics: [
      { label: 'Student Engagement', value: '85%', change: '+60%', icon: 'HeartIcon' },
      { label: 'Completion Rate', value: '92%', change: '+30%', icon: 'CheckCircleIcon' },
      { label: 'Learning Outcomes', value: '40%', change: '+40%', icon: 'TrendingUpIcon' },
      { label: 'User Satisfaction', value: '96%', change: '+25%', icon: 'StarIcon' }
    ],
    videoUrl: '/videos/education-platform-demo.mp4',
    testimonial: {
      quote: 'Our students are more engaged than ever. The personalized learning approach has transformed education.',
      author: 'Dr. Maria Santos',
      position: 'Academic Director',
      avatar: '/images/testimonials/maria-santos.jpg',
      avatarAlt: 'Dr. Maria Santos'
    }
  },
  {
    id: 'fintech-transformation',
    title: 'AI-Powered Trading Platform Revolution',
    client: 'TechFlow Solutions',
    industry: 'FinTech',
    description: 'Complete digital transformation of a traditional trading platform using cutting-edge AI and machine learning technologies, resulting in 300% increase in trading volume and 85% reduction in processing time.',
    challenge: 'TechFlow Solutions faced significant challenges with their legacy trading platform: slow transaction processing, limited scalability, outdated user interface, and inability to handle high-frequency trading demands. The system was losing clients to more modern competitors.',
    solution: 'We implemented a comprehensive AI-powered solution including real-time market analysis, automated risk assessment, intelligent portfolio optimization, and a modern React-based interface. The platform now processes thousands of transactions per second with 99.9% uptime.',
    image: 'https://images.unsplash.com/photo-1642052502475-80b12419d548',
    alt: 'Modern trading platform dashboard showing real-time market data, charts, and AI-powered analytics on multiple screens',
    duration: '8 months',
    teamSize: 12,
    technologies: ['React', 'Node.js', 'Python', 'TensorFlow', 'AWS', 'Redis', 'PostgreSQL'],
    metrics: [
      { label: 'Trading Volume', value: '+300%', change: '+285%', icon: 'TrendingUpIcon' },
      { label: 'Processing Speed', value: '85%', change: 'faster', icon: 'BoltIcon' },
      { label: 'User Satisfaction', value: '96%', change: '+45%', icon: 'FaceSmileIcon' },
      { label: 'Revenue Growth', value: '$2.4M', change: '+180%', icon: 'BanknotesIcon' }
    ],
    videoUrl: 'https://example.com/video',
    testimonial: {
      quote: 'Parvam transformed our entire business model. The AI-powered platform exceeded all our expectations and positioned us as a market leader.',
      author: 'Sarah Chen',
      position: 'CEO, TechFlow Solutions',
      avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_14533b71d-1762273286220.png',
      avatarAlt: 'Professional headshot of Sarah Chen, Asian woman with short black hair in navy business suit'
    }
  }
  // Add more case studies as needed
];

interface CaseStudyPageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const caseStudy = caseStudies.find(cs => cs.id === params.id);

  if (!caseStudy) {
    return {
      title: 'Case Study Not Found - Parvam TechSolutions'
    };
  }

  return {
    title: `${caseStudy.title} - Parvam TechSolutions`,
    description: caseStudy.description,
  };
}

export default function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const caseStudy = caseStudies.find(cs => cs.id === params.id);

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="pt-16">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-brand-primary/5 via-background to-brand-accent/5 py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary text-sm font-medium rounded-full mb-4">
                {caseStudy.industry}
              </span>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                {caseStudy.title}
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                {caseStudy.description}
              </p>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {caseStudy.metrics.slice(0, 4).map((metric, index) => (
                <div key={index} className="bg-card border border-border rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-brand-primary mb-2">{metric.value}</div>
                  <div className="text-sm text-muted-foreground mb-1">{metric.label}</div>
                  <div className="text-xs text-success font-medium">{metric.change}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Challenge */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">The Challenge</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {caseStudy.challenge}
                </p>
                <div className="bg-muted/50 border border-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Project Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium">{caseStudy.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Team Size:</span>
                      <span className="font-medium">{caseStudy.teamSize} members</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Solution */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Solution</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {caseStudy.solution}
                </p>
                <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {caseStudy.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-sm font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-20 bg-muted/20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <blockquote className="text-2xl text-muted-foreground italic mb-8">
              "{caseStudy.testimonial.quote}"
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <img
                src={caseStudy.testimonial.avatar}
                alt={caseStudy.testimonial.avatarAlt}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="text-left">
                <div className="font-semibold text-foreground">{caseStudy.testimonial.author}</div>
                <div className="text-sm text-muted-foreground">{caseStudy.testimonial.position}</div>
                <div className="text-sm text-brand-primary font-medium">{caseStudy.client}</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
