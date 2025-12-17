import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface ContactInfoProps {
  className?: string;
}

const ContactInfo = ({ className = '' }: ContactInfoProps) => {
  const contactDetails = [
    {
      icon: 'MapPinIcon',
      title: 'Main Branch',
      details: ['117 New Extension' , 'Chikkabanavara, Hessaraghatta main road','Banglore-560090'],
      action: 'open location',
      a:'https://maps.app.goo.gl/YryHNzJRcj8XcZ1h7'
    },
    {
      icon: 'PhoneIcon',
      title: 'Phone & Video',
      details: ['+1 (555) 123-4567', '+1 (555) 123-4568 (Support)', 'Available 24/7'],
      action: 'Call Now',
      a:'https://www.truecaller.com/search/in/9986763937'
    },
    {
      icon: 'EnvelopeIcon',
      title: 'Email Channels',
      details: ['support@parvamtech.com'],
      action: 'Send Email',
      a:'https://mail.google.com/mail/u/0/#inbox?compose=GTvVlcSBmXDWNXrRmxgtXcsmhmFmgzWXPhcjJzMlVPmjjpbnrtkmDtvSDbBTRKkFczqrPqqJrMSGV'
    },
    {
      icon: 'ClockIcon',
      title: 'Business Hours',
      details: ['Mon-Fri: 8:00 AM - 8:00 PM PST', 'Sat: 9:00 AM - 5:00 PM PST', 'Emergency Support: 24/7'],
      action: 'Schedule Call',
      a:'https://www.truecaller.com/search/in/9986763937'
    }
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: 'LinkIcon', url: '#', followers: '25K+' },
    { name: 'Twitter', icon: 'ChatBubbleLeftIcon', url: '#', followers: '15K+' },
    { name: 'GitHub', icon: 'CodeBracketIcon', url: '#', followers: '10K+' },
    { name: 'YouTube', icon: 'PlayIcon', url: '#', followers: '8K+' }
  ];

  return (
    <section className={`py-20 bg-card ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-card-foreground mb-6">
              Get in <span className="text-brand-gradient">Touch</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              Multiple ways to connect with our team. Choose the method that works best for your needs and urgency level.
            </p>

            <div className="space-y-8">
              {contactDetails.map((detail, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-brand-gradient rounded-xl flex items-center justify-center shadow-brand flex-shrink-0">
                    <Icon name={detail.icon as any} size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-card-foreground mb-2">{detail.title}</h3>
                    <div className="space-y-1 mb-3">
                      {detail.details.map((item, idx) => (
                        <p key={idx} className="text-muted-foreground">{item}</p>
                      ))}
                    </div>
                    <a href={detail.a}>
                    <button className="text-brand-primary font-medium hover:text-brand-accent transition-colors duration-300 group-hover:underline">
                      {detail.action} →
                    </button>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="text-lg font-semibold text-card-foreground mb-6">Follow Our Journey</h3>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="flex items-center justify-between p-4 bg-background border border-border rounded-lg hover:border-brand-primary hover:shadow-brand transition-all duration-300 group"
                  >
                    <div className="flex items-center space-x-3">
                      <Icon name={social.icon as any} size={20} className="text-muted-foreground group-hover:text-brand-primary transition-colors duration-300" />
                      <span className="font-medium text-card-foreground">{social.name}</span>
                    </div>
                   
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Map */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-background border border-border rounded-2xl overflow-hidden shadow-brand-lg">
              <div className="p-6 border-b border-border">
                <h3 className="text-xl font-semibold text-foreground mb-2">Visit Our Office</h3>
                <p className="text-muted-foreground">Located in the Silicon Valley's innovation district</p>
              </div>
              
              <div className="relative h-96">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Parvam TechSolutions Office Location"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://maps.app.goo.gl/ymKDgQWg1aMoXKN89"
                  className="border-0"
                />
                
                {/* Overlay with office details */}
                <div className="absolute bottom-4 left-4 right-4 bg-background/95 backdrop-blur-brand border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Parvam TechSolutions HQ</h4>
                      <p className="text-sm text-muted-foreground">123 Innovation Drive, Tech Valley</p>
                    </div>
                   <a href='https://maps.app.goo.gl/YryHNzJRcj8XcZ1h7'> <button  className="bg-brand-gradient text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:shadow-brand transition-all duration-300">
                      Directions
                    </button></a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 grid grid-cols-2 gap-4">
         
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;