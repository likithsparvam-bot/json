'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

interface ConsultationForm {
  name: string;
  email: string;
  company: string;
  phone: string;
  selectedDate: string;
  selectedTime: string;
  consultationType: string;
  message: string;
}

interface ConsultationBookingProps {
  className?: string;
}

const ConsultationBooking = ({ className = '' }: ConsultationBookingProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState<ConsultationForm>({
    name: '',
    email: '',
    company: '',
    phone: '',
    selectedDate: '',
    selectedTime: '',
    consultationType: 'strategy',
    message: ''
  });

  const consultationTypes = [
    {
      id: 'strategy',
      name: 'Strategic Consultation',
      duration: '60 minutes',
      description: 'High-level digital transformation strategy and roadmap planning',
      icon: 'ChartBarIcon'
    },
    {
      id: 'technical',
      name: 'Technical Assessment',
      duration: '45 minutes',
      description: 'Deep-dive into technical requirements and solution architecture',
      icon: 'CogIcon'
    },
    {
      id: 'demo',
      name: 'Solution Demo',
      duration: '30 minutes',
      description: 'Live demonstration of our technology solutions and capabilities',
      icon: 'PlayIcon'
    }
  ];

  const timeSlots: TimeSlot[] = [
    { id: '09:00', time: '9:00 AM', available: true },
    { id: '10:00', time: '10:00 AM', available: true },
    { id: '11:00', time: '11:00 AM', available: false },
    { id: '14:00', time: '2:00 PM', available: true },
    { id: '15:00', time: '3:00 PM', available: true },
    { id: '16:00', time: '4:00 PM', available: true }
  ];

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleInputChange = (field: keyof ConsultationForm, value: string) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (result.success) {
        // Reset form
        setForm({
          name: '',
          email: '',
          company: '',
          phone: '',
          selectedDate: '',
          selectedTime: '',
          consultationType: 'strategy',
          message: ''
        });
        setCurrentStep(1);
        alert('Consultation booked successfully! We will contact you soon.');
      } else {
        alert('Failed to book consultation. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting consultation:', error);
      alert('An error occurred. Please try again.');
    }
  };

  const getNextAvailableDate = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  if (!isHydrated) {
    return (
      <section className={`py-20 bg-background ${className}`}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="bg-card border border-border rounded-2xl p-8 animate-pulse">
            <div className="h-8 bg-muted rounded mb-4"></div>
            <div className="h-4 bg-muted rounded mb-8"></div>
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-20 bg-background ${className}`}>
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Book Your
            <span className="text-brand-gradient"> Free Consultation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Schedule a personalized consultation with our technology experts. 
            Get tailored recommendations and a clear roadmap for your digital transformation.
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 shadow-brand">
          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step <= currentStep 
                    ? 'bg-brand-gradient text-white' :'bg-muted text-muted-foreground'
                }`}>
                  {step < currentStep ? (
                    <Icon name="CheckIcon" size={20} />
                  ) : (
                    step
                  )}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-1 mx-2 ${
                    step < currentStep ? 'bg-brand-primary' : 'bg-muted'
                  }`}></div>
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Consultation Type */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground text-center mb-8">
                  Choose Your Consultation Type
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {consultationTypes.map((type) => (
                    <div
                      key={type.id}
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-all duration-300 hover:shadow-brand ${
                        form.consultationType === type.id
                          ? 'border-brand-primary bg-brand-primary/5' :'border-border hover:border-brand-primary/50'
                      }`}
                      onClick={() => handleInputChange('consultationType', type.id)}
                    >
                      <div className="text-center">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 ${
                          form.consultationType === type.id
                            ? 'bg-brand-gradient text-white' :'bg-muted text-muted-foreground'
                        }`}>
                          <Icon name={type.icon as any} size={24} />
                        </div>
                        <h4 className="font-bold text-foreground mb-2">{type.name}</h4>
                        <p className="text-sm text-brand-primary font-medium mb-2">{type.duration}</p>
                        <p className="text-sm text-muted-foreground">{type.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Date & Time */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground text-center mb-8">
                  Select Date & Time
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={form.selectedDate}
                      onChange={(e) => handleInputChange('selectedDate', e.target.value)}
                      min={getNextAvailableDate()}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Available Time Slots
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.id}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => handleInputChange('selectedTime', slot.id)}
                          className={`p-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                            !slot.available
                              ? 'bg-muted text-muted-foreground cursor-not-allowed'
                              : form.selectedTime === slot.id
                              ? 'bg-brand-gradient text-white' :'bg-input border border-border text-foreground hover:border-brand-primary'
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Contact Information */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground text-center mb-8">
                  Contact Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Additional Information
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                    placeholder="Tell us about your current challenges and goals..."
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  currentStep === 1
                    ? 'text-muted-foreground cursor-not-allowed'
                    : 'text-brand-primary hover:bg-brand-primary/10'
                }`}
              >
                <Icon name="ChevronLeftIcon" size={20} className="mr-2" />
                Previous
              </button>

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center bg-brand-gradient text-white px-6 py-3 rounded-lg font-medium hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300 hover-lift"
                >
                  Next
                  <Icon name="ChevronRightIcon" size={20} className="ml-2" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex items-center bg-brand-gradient text-white px-8 py-3 rounded-lg font-medium hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300 hover-lift"
                >
                  Book Consultation
                  <Icon name="CalendarIcon" size={20} className="ml-2" />
                </button>
              )}
            </div>
          </form>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 text-center">
          <div className="bg-muted/30 rounded-lg p-6 max-w-2xl mx-auto">
            <h4 className="font-bold text-foreground mb-2">What to Expect</h4>
            <p className="text-sm text-muted-foreground">
              🇴​​🇺​​🇷​ ​🇨​​🇴​​🇳​​🇸​​🇺​​🇱​​🇹​​🇦​​🇹​​🇮​​🇴​​🇳​ ​🇮​​🇳​​🇨​​🇱​​🇺​​🇩​​🇪​​🇸​ ​🇦​ ​🇨​​🇴​​🇲​​🇵​​🇷​​🇪​​🇭​​🇪​​🇳​​🇸​​🇮​​🇻​​🇪​ ​🇦​​🇸​​🇸​​🇪​​🇸​​🇸​​🇲​​🇪​​🇳​​🇹​ ​🇴​​🇫​ ​🇾​​🇴​​🇺​​🇷​ ​🇨​​🇺​​🇷​​🇷​​🇪​​🇳​​🇹​ ​🇹​​🇪​​🇨​​🇭​​🇳​​🇴​​🇱​​🇴​​🇬​​🇾​ ​🇱​​🇦​​🇳​​🇩​​🇸​​🇨​​🇦​​🇵​​🇪​, 
              ​🇮​​🇩​​🇪​​🇳​​🇹​​🇮​​🇫​​🇮​​🇨​​🇦​​🇹​​🇮​​🇴​​🇳​ ​🇴​​🇫​ ​🇴​​🇵​​🇹​​🇮​​🇲​​🇮​​🇿​​🇦​​🇹​​🇮​​🇴​​🇳​ ​🇴​​🇵​​🇵​​🇴​​🇷​​🇹​​🇺​​🇳​​🇮​​🇹​​🇮​​🇪​​🇸​, ​🇦​​🇳​​🇩​ ​🇦​ ​🇨​​🇺​​🇸​​🇹​​🇴​​🇲​​🇮​​🇿​​🇪​​🇩​ ​🇷​​🇴​​🇦​​🇩​​🇲​​🇦​​🇵​ ​🇫​​🇴​​🇷​ ​🇩​​🇮​​🇬​​🇮​​🇹​​🇦​​🇱​ ​🇹​​🇷​​🇦​​🇳​​🇸​​🇫​​🇴​​🇷​​🇲​​🇦​​🇹​​🇮​​🇴​​🇳​. 
              ​🇾​​🇴​​🇺​❜​🇱​​🇱​ ​🇷​​🇪​​🇨​​🇪​​🇮​​🇻​​🇪​ ​🇦​​🇨​​🇹​​🇮​​🇴​​🇳​​🇦​​🇧​​🇱​​🇪​ ​🇮​​🇳​​🇸​​🇮​​🇬​​🇭​​🇹​​🇸​ ​🇦​​🇳​​🇩​ ​🇳​​🇪​​🇽​​🇹​ ​🇸​​🇹​​🇪​​🇵​​🇸​ ​🇼​​🇮​​🇹​​🇭​​🇮​​🇳​ 2️⃣4️⃣ ​🇭​​🇴​​🇺​​🇷​​🇸​ ​🇴​​🇫​ ​🇴​​🇺​​🇷​ ​🇲​​🇪​​🇪​​🇹​​🇮​​🇳​​🇬​.
            </p>
          </div>
        </div>
      
    </section>);
};

export default ConsultationBooking;