'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormData {
  inquiryType: string;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  phone: string;
  projectBudget: string;
  timeline: string;
  message: string;
  preferredContact: string;
  newsletter: boolean;
}

interface ContactFormProps {
  className?: string;
}

const ContactForm = ({ className = '' }: ContactFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    inquiryType: '',
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    projectBudget: '',
    timeline: '',
    message: '',
    preferredContact: 'email',
    newsletter: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const inquiryTypes = [
    { value: 'consultation', label: 'Strategic Consultation', icon: 'ChatBubbleLeftRightIcon' },
    { value: 'technical', label: 'Technical Discussion', icon: 'CogIcon' },
    { value: 'partnership', label: 'Partnership Inquiry', icon: 'HandshakeIcon' },
    { value: 'support', label: 'Technical Support', icon: 'LifebuoyIcon' },
    { value: 'other', label: 'Other Inquiry', icon: 'QuestionMarkCircleIcon' }
  ];

  const budgetRanges = [
    ' ₹10K -  ₹50K',
    ' ₹50K -  ₹100K',
    ' ₹100K -  ₹250K',
    ' ₹250K -  ₹500K',
    ' ₹500K+',
    'Not Sure Yet'
  ];

  const timelines = [
    'ASAP (Within 1 month)',
    '1-3 months',
    '3-6 months',
    '6-12 months',
    '12+ months',
    'Just exploring'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({
        inquiryType: '',
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        phone: '',
        projectBudget: '',
        timeline: '',
        message: '',
        preferredContact: 'email',
        newsletter: false
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <section className={`py-20 bg-background ${className}`}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center bg-card border border-border rounded-2xl p-12">
            <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="CheckIcon" size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-4">Message Sent Successfully!</h3>
            <p className="text-muted-foreground mb-8">
              Thank you for reaching out. Our team will review your inquiry and get back to you within 24 hours.
            </p>
            <button
              onClick={() => setSubmitStatus('idle')}
              className="bg-brand-gradient text-white px-6 py-3 rounded-lg font-semibold hover:shadow-brand-lg transition-all duration-300"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-20 bg-background ${className}`}>
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Start Your <span className="text-brand-gradient">Transformation Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Tell us about your project and we'll connect you with the right experts
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 lg:p-12">
          {/* Inquiry Type Selection */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-card-foreground mb-4">
              What type of inquiry is this? *
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {inquiryTypes.map((type) => (
                <label
                  key={type.value}
                  className={`relative flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-all duration-300 hover:border-brand-primary ${
                    formData.inquiryType === type.value
                      ? 'border-brand-primary bg-active' :'border-border'
                  }`}
                >
                  <input
                    type="radio"
                    name="inquiryType"
                    value={type.value}
                    checked={formData.inquiryType === type.value}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <Icon name={type.icon as any} size={20} className={formData.inquiryType === type.value ? 'text-brand-primary' : 'text-muted-foreground'} />
                  <span className={`text-sm font-medium ${formData.inquiryType === type.value ? 'text-brand-primary' : 'text-card-foreground'}`}>
                    {type.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-foreground"
                placeholder="Enter your first name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-foreground"
                placeholder="Enter your last name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-foreground"
                placeholder="your.email@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-foreground"
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-card-foreground mb-2">
              Company Name *
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-foreground"
              placeholder="Your Company Name"
            />
          </div>

          {/* Project Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">
                Project Budget Range
              </label>
              <select
                name="projectBudget"
                value={formData.projectBudget}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-foreground"
              >
                <option value="">Select budget range</option>
                {budgetRanges.map((range) => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">
                Project Timeline
              </label>
              <select
                name="timeline"
                value={formData.timeline}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-foreground"
              >
                <option value="">Select timeline</option>
                {timelines.map((timeline) => (
                  <option key={timeline} value={timeline}>{timeline}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Message */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-card-foreground mb-2">
              Project Details *
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={6}
              className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-foreground resize-none"
              placeholder="Tell us about your project, challenges, and goals. The more details you provide, the better we can assist you."
            />
          </div>

          {/* Preferences */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-card-foreground mb-2">
              Preferred Contact Method
            </label>
            <div className="flex flex-wrap gap-4">
              {['email', 'phone', 'video-call'].map((method) => (
                <label key={method} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="preferredContact"
                    value={method}
                    checked={formData.preferredContact === method}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-brand-primary border-border focus:ring-brand-primary"
                  />
                  <span className="text-sm text-card-foreground capitalize">
                    {method.replace('-', ' ')}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="mb-8">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleInputChange}
                className="w-4 h-4 text-brand-primary border-border rounded focus:ring-brand-primary mt-1"
              />
              <div className="text-sm text-muted-foreground">
                I'd like to receive updates about Parvam TechSolutions' latest insights, case studies, and technology trends.
              </div>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-gradient text-white py-4 px-8 rounded-lg font-semibold text-lg hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Sending Message...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <span>Send Message</span>
                <Icon name="PaperAirplaneIcon" size={20} />
              </div>
            )}
          </button>

          {submitStatus === 'error' && (
            <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="ExclamationTriangleIcon" size={20} className="text-destructive" />
                <span className="text-sm text-destructive">
                  There was an error sending your message. Please try again.
                </span>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactForm;