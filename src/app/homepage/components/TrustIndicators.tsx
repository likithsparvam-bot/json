import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Client {
  id: number;
  name: string;
  logo: string;
  alt: string;
  industry: string;
}

interface Certification {
  id: number;
  name: string;
  icon: string;
  description: string;
}

interface TrustIndicatorsProps {
  className?: string;
}

const TrustIndicators = ({ className = '' }: TrustIndicatorsProps) => {
  const clients: Client[] = [
  {
    id: 1,
    name: "TechCorp Global",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_180482059-1762336951942.png",
    alt: "TechCorp Global company logo with blue and white geometric design",
    industry: "Technology"
  },
  {
    id: 2,
    name: "FinanceFirst",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_164bba569-1762336952317.png",
    alt: "FinanceFirst logo featuring modern typography and financial symbols",
    industry: "Financial Services"
  },
  {
    id: 3,
    name: "HealthTech Solutions",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1364df4e3-1762336954299.png",
    alt: "HealthTech Solutions logo with medical cross and technology elements",
    industry: "Healthcare"
  },
  {
    id: 4,
    name: "RetailMax",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1ca713ccf-1762336952192.png",
    alt: "RetailMax brand logo with shopping cart and modern retail design",
    industry: "Retail"
  },
  {
    id: 5,
    name: "EduTech Innovations",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_11c7772e2-1762336953472.png",
    alt: "EduTech Innovations logo featuring book and digital learning symbols",
    industry: "Education"
  },
  {
    id: 6,
    name: "ManufacturePro",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_170ab031f-1762336952201.png",
    alt: "ManufacturePro industrial logo with gear and automation elements",
    industry: "Manufacturing"
  }];


  const certifications: Certification[] = [
  {
    id: 1,
    name: "ISO 27001",
    icon: "ShieldCheckIcon",
    description: "Information Security Management"
  },
  {
    id: 2,
    name: "SOC 2 Type II",
    icon: "LockClosedIcon",
    description: "Security & Availability Controls"
  },
  {
    id: 3,
    name: "AWS Partner",
    icon: "CloudIcon",
    description: "Advanced Consulting Partner"
  },
  {
    id: 4,
    name: "Microsoft Gold",
    icon: "StarIcon",
    description: "Cloud Platform Competency"
  }];


  const stats = [
  { label: "Years of Excellence", value: "15+", icon: "CalendarIcon" },
  { label: "Projects Delivered", value: "500+", icon: "RocketLaunchIcon" },
  { label: "Client Satisfaction", value: "99.8%", icon: "HeartIcon" },
  { label: "Global Reach", value: "25+", icon: "GlobeAltIcon" }];


  return (
    <section className={`py-20 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Trusted by
            <span className="text-brand-gradient"> Industry Leaders</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join hundreds of forward-thinking companies that have transformed their 
            operations with our cutting-edge technology solutions.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="homepage-wrapper mb-16">
          <div className="homepage-inner" style={{ '--quantity': stats.length } as React.CSSProperties}>
            {stats.map((stat, index) => (
              <div
                key={index}
                className="homepage-card"
                style={{
                  '--index': index,
                  '--color-card': index === 0 ? '142, 249, 252' :
                                   index === 1 ? '142, 252, 204' :
                                   index === 2 ? '142, 252, 157' :
                                   '215, 252, 142'
                } as React.CSSProperties}
              >
                <div className="homepage-img flex flex-col items-center justify-center">
                  <Icon
                    name={stat.icon as any}
                    size={32}
                    className="text-brand-primary mb-4" />
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Logos */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            Powering Innovation Across Industries
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {clients.map((client) =>
            <div
              key={client.id}
              className="group bg-card border border-border rounded-lg p-4 hover:shadow-brand transition-all duration-300 hover-lift">

                <div className="aspect-video relative overflow-hidden rounded-md mb-3">
                  <AppImage
                  src={client.logo}
                  alt={client.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-foreground text-sm mb-1">{client.name}</h4>
                  <p className="text-xs text-muted-foreground">{client.industry}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-muted/30 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            Security & Compliance Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert) =>
            <div
              key={cert.id}
              className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-brand transition-all duration-300 hover-lift group">

                <div className="w-12 h-12 bg-brand-gradient rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon name={cert.icon as any} size={24} className="text-white" />
                </div>
                <h4 className="font-bold text-foreground mb-2">{cert.name}</h4>
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-card border border-border rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss how we can help transform your business with our proven technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="bg-brand-gradient text-white px-8 py-3 rounded-lg font-semibold hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300 hover-lift inline-block"
              >
                Schedule Consultation
              </Link>
              <Link
                href="/case-study"
                className="border border-brand-primary text-brand-primary px-8 py-3 rounded-lg font-semibold hover:bg-brand-primary hover:text-white transition-all duration-300 inline-block"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TrustIndicators;