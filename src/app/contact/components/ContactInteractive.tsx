'use client';

import React, { useState, useEffect } from 'react';
import ContactHero from './ContactHero';
import ContactMethods from './ContactMethods';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';

const ContactInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <ContactHero />
        <ContactMethods />
        <ContactForm />
        <ContactInfo />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <ContactHero />
      <ContactMethods />
      <ContactForm />
      <ContactInfo />
    </div>
  );
};

export default ContactInteractive;