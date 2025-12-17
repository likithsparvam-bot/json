'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const navigationItems = [
    { name: 'Home', href: '/homepage', icon: 'HomeIcon' },
    { name: 'Solutions', href: '/solutions', icon: 'CogIcon' },
    { name: 'Innovation Lab', href: '/innovation-lab', icon: 'BeakerIcon' },
    { name: 'Case Studies', href: '/case-study', icon: 'DocumentTextIcon' },
    { name: 'Partnership', href: '/partnership-portal', icon: 'HandshakeIcon' },
  ];

  const moreItems = [
    { name: 'Contact', href: '/contact', icon: 'PhoneIcon' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActiveLink = (href: string) => {
    return pathname === href;
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-brand shadow-brand' 
          : 'bg-transparent'
      } ${className}`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/homepage"
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-300"
            onClick={closeMenu}
          >
            <div className="relative">
              <img
                src="/logo.png"
                alt="Parvam TechSolutions Logo"
                className="w-20 h-20 object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-bold text-foreground tracking-tight">
                ParvaM
              </span>
             
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-hover group ${
                  isActiveLink(item.href)
                    ? 'text-brand-primary bg-active' :'text-foreground hover:text-brand-primary'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Icon 
                    name={item.icon as any} 
                    size={16} 
                    className={`transition-colors duration-300 ${
                      isActiveLink(item.href) ? 'text-brand-primary' : 'text-muted-foreground group-hover:text-brand-primary'
                    }`}
                  />
                  <span>{item.name}</span>
                </span>
                {isActiveLink(item.href) && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-brand-primary rounded-full"></div>
                )}
              </Link>
            ))}

            {/* More Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:text-brand-primary hover:bg-hover transition-all duration-300">
                <Icon name="EllipsisHorizontalIcon" size={16} className="text-muted-foreground group-hover:text-brand-primary transition-colors duration-300" />
                <span>More</span>
                <Icon name="ChevronDownIcon" size={14} className="text-muted-foreground group-hover:text-brand-primary transition-all duration-300 group-hover:rotate-180" />
              </button>
              
              <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-brand-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <div className="py-2">
                  {moreItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex items-center space-x-3 px-4 py-2 text-sm transition-colors duration-300 hover:bg-hover ${
                        isActiveLink(item.href)
                          ? 'text-brand-primary bg-active' :'text-card-foreground hover:text-brand-primary'
                      }`}
                    >
                      <Icon 
                        name={item.icon as any} 
                        size={16} 
                        className={isActiveLink(item.href) ? 'text-brand-primary' : 'text-muted-foreground'} 
                      />
                      <span>{item.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/contact"
              className="bg-brand-gradient text-white px-6 py-2.5 rounded-lg font-semibold text-sm shadow-brand hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300 hover-lift"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg hover:bg-hover transition-colors duration-300"
            aria-label="Toggle menu"
          >
            <Icon 
              name={isMenuOpen ? "XMarkIcon" : "Bars3Icon"} 
              size={24} 
              className="text-foreground" 
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 ${
          isMenuOpen 
            ? 'max-h-screen opacity-100 visible' :'max-h-0 opacity-0 invisible overflow-hidden'
        }`}>
          <div className="bg-card/95 backdrop-blur-brand border-t border-border">
            <nav className="px-6 py-4 space-y-2">
              {[...navigationItems, ...moreItems].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={closeMenu}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActiveLink(item.href)
                      ? 'text-brand-primary bg-active' :'text-card-foreground hover:text-brand-primary hover:bg-hover'
                  }`}
                >
                  <Icon 
                    name={item.icon as any} 
                    size={18} 
                    className={isActiveLink(item.href) ? 'text-brand-primary' : 'text-muted-foreground'} 
                  />
                  <span>{item.name}</span>
                </Link>
              ))}
              
              <div className="pt-4 border-t border-border mt-4">
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="flex items-center justify-center bg-brand-gradient text-white px-6 py-3 rounded-lg font-semibold text-sm shadow-brand hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300"
                >
                  Get Started
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;