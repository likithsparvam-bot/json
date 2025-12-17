import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ClientLogo {
  id: string;
  name: string;
  logo: string;
  alt: string;
  industry: string;
  projectCount: number;
  featured: boolean;
}

interface ClientLogosProps {
  className?: string;
}

const ClientLogos = ({ className = '' }: ClientLogosProps) => {
  const clients: ClientLogo[] = [
  {
    id: '1',
    name: 'TechFlow Solutions',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1286a6cf6-1762336953286.png",
    alt: 'TechFlow Solutions logo with modern geometric design in blue and white',
    industry: 'FinTech',
    projectCount: 3,
    featured: true
  },
  {
    id: '2',
    name: 'MediCore Health',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1549b7687-1762336952327.png",
    alt: 'MediCore Health logo featuring medical cross symbol in green and white',
    industry: 'Healthcare',
    projectCount: 2,
    featured: true
  },
  {
    id: '3',
    name: 'RetailMax Pro',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1b24834e2-1762336955487.png",
    alt: 'RetailMax Pro logo with shopping cart icon in orange and black',
    industry: 'E-commerce',
    projectCount: 4,
    featured: false
  },
  {
    id: '4',
    name: 'ManufactureX',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1645c157f-1762336954296.png",
    alt: 'ManufactureX logo with industrial gear design in gray and blue',
    industry: 'Manufacturing',
    projectCount: 2,
    featured: false
  },
  {
    id: '5',
    name: 'EduTech Global',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1eb888e75-1762336952521.png",
    alt: 'EduTech Global logo with graduation cap symbol in purple and white',
    industry: 'Education',
    projectCount: 1,
    featured: false
  },
  {
    id: '6',
    name: 'SecureBank',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1896528c6-1762336953700.png",
    alt: 'SecureBank logo with shield and lock icon in dark blue and gold',
    industry: 'FinTech',
    projectCount: 5,
    featured: true
  },
  {
    id: '7',
    name: 'CloudFirst Inc',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1d6805d4b-1762336953291.png",
    alt: 'CloudFirst Inc logo with cloud computing symbols in light blue and white',
    industry: 'Technology',
    projectCount: 3,
    featured: false
  },
  {
    id: '8',
    name: 'DataVision Analytics',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1176bf942-1762336953639.png",
    alt: 'DataVision Analytics logo with chart and graph elements in green and black',
    industry: 'Analytics',
    projectCount: 2,
    featured: false
  }];


  const featuredClients = clients.filter((client) => client.featured);
  const otherClients = clients.filter((client) => !client.featured);

  return (
    <section className={`py-16 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-border rounded-full px-4 py-2 mb-6">
            <Icon name="BuildingOfficeIcon" size={16} className="text-brand-primary" />
            <span className="text-sm font-medium text-brand-primary">Trusted Partners</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Clients Who Trust <span className="text-brand-gradient">Parvam</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From startups to enterprise organizations, we've delivered transformative solutions 
            across diverse industries and business scales.
          </p>
        </div>

        {/* Featured Clients */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center space-x-2">
            <Icon name="StarIcon" size={20} className="text-brand-primary" />
            <span>Featured Success Stories</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredClients.map((client) =>
            <div
              key={client.id}
              className="group bg-card border border-border rounded-xl p-6 hover:shadow-brand-lg transition-all duration-300 hover-lift">

                <div className="flex items-center justify-between mb-4">
                  <div className="w-16 h-16 bg-background rounded-lg overflow-hidden flex items-center justify-center">
                    <AppImage
                    src={client.logo}
                    alt={client.alt}
                    className="w-full h-full object-contain" />

                  </div>
                  <div className="bg-brand-primary/10 text-brand-primary px-2 py-1 rounded-full text-xs font-medium">
                    Featured
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-brand-primary transition-colors duration-300">
                  {client.name}
                </h4>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span className="bg-muted px-2 py-1 rounded-md">{client.industry}</span>
                  <span className="flex items-center space-x-1">
                    <Icon name="BriefcaseIcon" size={14} />
                    <span>{client.projectCount} projects</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* All Clients Grid */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center space-x-2">
            <Icon name="UserGroupIcon" size={20} className="text-brand-primary" />
            <span>Our Client Portfolio</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {otherClients.map((client) =>
            <div
              key={client.id}
              className="group bg-card border border-border rounded-lg p-4 hover:shadow-brand transition-all duration-300 hover-lift">

                <div className="w-full h-16 bg-background rounded-md overflow-hidden flex items-center justify-center mb-3">
                  <AppImage
                  src={client.logo}
                  alt={client.alt}
                  className="w-full h-full object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

                </div>
                <h5 className="text-sm font-medium text-foreground mb-1 text-center group-hover:text-brand-primary transition-colors duration-300">
                  {client.name}
                </h5>
                <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
                  <span className="bg-muted px-2 py-0.5 rounded-full">{client.industry}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 bg-gradient-to-r from-card via-muted/30 to-card border border-border rounded-2xl p-8">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-brand-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Successful Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-primary mb-2">25+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-primary mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-primary mb-2">5</div>
              <div className="text-sm text-muted-foreground">Industries Served</div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default ClientLogos;