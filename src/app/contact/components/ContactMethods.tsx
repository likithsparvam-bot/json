import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface ContactMethod {
  id: string;
  title: string;
  description: string;
  icon: string;
  availability: string;
  isAvailable: boolean;
  action: string;
  details: string[];
}

interface ContactMethodsProps {
  className?: string;
}

const ContactMethods = ({ className = '' }: ContactMethodsProps) => {
  const contactMethods: ContactMethod[] = [
    {
      id: 'consultation',
      title: 'Strategic Consultation',
      description: 'Book a personalized session with our technology strategists',
      icon: 'CalendarDaysIcon',
      availability: 'Available Now',
      isAvailable: true,
      action: 'Schedule Meeting',
      details: ['45-minute session', 'Technology roadmap', 'ROI analysis', 'Custom recommendations'],
      a:'https://mail.google.com/mail/u/0/#inbox?compose=GTvVlcSBmXDWNXrRmxgtXcsmhmFmgzWXPhcjJzMlVPmjjpbnrtkmDtvSDbBTRKkFczqrPqqJrMSGV'
    },
    {
      id: 'technical',
      title: 'Technical Discussion',
      description: 'Connect with our technical architects and specialists',
      icon: 'CogIcon',
      availability: 'Next available: Today 2:30 PM',
      isAvailable: true,
      action: 'Start Discussion',
      details: ['Architecture review', 'Technical feasibility', 'Implementation planning', 'Best practices'],
      a:'https://mail.google.com/mail/u/0/#inbox?compose=GTvVlcSBmXDWNXrRmxgtXcsmhmFmgzWXPhcjJzMlVPmjjpbnrtkmDtvSDbBTRKkFczqrPqqJrMSGV'
    },
    {
      id: 'partnership',
      title: 'Partnership Inquiry',
      description: 'Explore collaboration opportunities and joint ventures',
      icon: 'HandshakeIcon',
      availability: 'Available Now',
      isAvailable: true,
      action: 'Explore Partnership',
      details: ['Strategic alliances', 'Joint ventures', 'Technology partnerships', 'Channel programs'],
      a:'https://mail.google.com/mail/u/0/#inbox?compose=GTvVlcSBmXDWNXrRmxgtXcsmhmFmgzWXPhcjJzMlVPmjjpbnrtkmDtvSDbBTRKkFczqrPqqJrMSGV'
    },
    {
      id: 'support',
      title: 'Immediate Support',
      description: 'Get instant help with urgent technical issues',
      icon: 'LifebuoyIcon',
      availability: 'Live Chat Active',
      isAvailable: true,
      action: 'Get Help Now',
      details: ['24/7 availability', 'Instant response', 'Screen sharing', 'Priority escalation'],
      a:'https://mail.google.com/mail/u/0/#inbox?compose=GTvVlcSBmXDWNXrRmxgtXcsmhmFmgzWXPhcjJzMlVPmjjpbnrtkmDtvSDbBTRKkFczqrPqqJrMSGV'
    }
  ];

  return (
    <section className={`py-20 bg-card ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-card-foreground mb-4">
            Choose Your <span className="text-brand-gradient">Connection Method</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Multiple pathways to connect with our experts, each optimized for different needs and urgency levels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {contactMethods.map((method) => (
            <div
              key={method.id}
              className="bg-background border border-border rounded-2xl p-8 hover:shadow-brand-lg transition-all duration-300 hover-lift group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-gradient rounded-xl flex items-center justify-center shadow-brand">
                    <Icon name={method.icon as any} size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">{method.title}</h3>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${method.isAvailable ? 'bg-success' : 'bg-warning'}`}></div>
                      <span className={`text-sm font-medium ${method.isAvailable ? 'text-success' : 'text-warning'}`}>
                        {method.availability}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {method.description}
              </p>

              <div className="space-y-3 mb-8">
                {method.details.map((detail, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Icon name="CheckIcon" size={16} className="text-brand-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{detail}</span>
                  </div>
                ))}
              </div>
              <a href={method.a}>
              <button className="w-full bg-brand-gradient text-white py-3 px-6 rounded-lg font-semibold hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300 group-hover:scale-105">
                {method.action}
              </button></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactMethods;