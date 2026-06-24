/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Calendar } from 'lucide-react';

interface NavbarProps {
  onNavigate: (section: string) => void;
  activeSection: string;
  onOpenBooking: () => void;
}

export default function Navbar({ onNavigate, activeSection, onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'Services', value: 'services' },
    { label: 'Our Stylists', value: 'stylists' },
    { label: 'Lookbook', value: 'lookbook' },
    { label: 'AI Concierge', value: 'ai-concierge', icon: true }
  ];

  const handleNavItemClick = (value: string) => {
    onNavigate(value);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(value);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md shadow-sm border-b border-brand-accent/30 py-3.5'
          : 'bg-gradient-to-b from-brand-dark/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo Brand */}
        <button
          onClick={() => handleNavItemClick('home')}
          className="flex flex-col items-start tracking-widest text-left"
        >
          <span className={`font-serif text-2xl font-light tracking-[0.2em] transition-colors duration-300 ${
            isScrolled ? 'text-brand-gold' : 'text-white'
          }`}>
            MAISON D'OR
          </span>
          <span className={`text-[9px] uppercase tracking-[0.4em] transition-colors duration-300 font-sans -mt-0.5 ${
            isScrolled ? 'text-brand-dark/50' : 'text-brand-accent/80'
          }`}>
            Haute Beauté Sanctuary
          </span>
        </button>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center space-x-10">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => handleNavItemClick(item.value)}
              className={`text-[11px] uppercase tracking-[0.2em] font-sans font-medium transition-all duration-300 relative py-1 flex items-center gap-1.5 ${
                activeSection === item.value
                  ? isScrolled ? 'text-brand-gold font-semibold' : 'text-brand-accent font-semibold'
                  : isScrolled ? 'text-brand-dark/70 hover:text-brand-gold' : 'text-white/80 hover:text-brand-accent'
              }`}
            >
              {item.icon && <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />}
              {item.label}
              {activeSection === item.value && (
                <span className={`absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full animate-fade-in ${
                  isScrolled ? 'bg-brand-gold' : 'bg-brand-accent'
                }`} />
              )}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={onOpenBooking}
            id="nav-booking-btn"
            className={`px-8 py-3 text-[11px] uppercase tracking-[0.2em] font-sans transition-all duration-500 flex items-center gap-2 ${
              isScrolled
                ? 'bg-brand-gold text-white hover:bg-brand-hover shadow-sm'
                : 'border border-white bg-transparent text-white hover:bg-white hover:text-brand-dark'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Appointment
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="lg:hidden flex items-center space-x-4">
          <button
            onClick={onOpenBooking}
            className={`p-2 rounded-full border transition-all duration-300 ${
              isScrolled ? 'border-brand-gold/30 text-brand-gold' : 'border-white/30 text-white'
            }`}
            title="Book Session"
          >
            <Calendar className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-1.5 focus:outline-none transition-colors duration-300 ${
              isScrolled ? 'text-brand-dark hover:text-brand-gold' : 'text-white hover:text-brand-accent'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#FAF9F6] border-b border-brand-accent/30 shadow-xl py-6 px-8 animate-fade-in flex flex-col space-y-5">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => handleNavItemClick(item.value)}
              className={`text-left text-xs tracking-[0.2em] uppercase font-sans py-2 flex items-center gap-2 border-b border-brand-dark/5 ${
                activeSection === item.value ? 'text-brand-gold pl-2 border-brand-gold/30' : 'text-brand-dark/80'
              }`}
            >
              {item.icon && <Sparkles className="w-3.5 h-3.5 text-brand-gold" />}
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full bg-brand-gold hover:bg-brand-hover text-white text-[11px] uppercase tracking-[0.2em] py-3.5 shadow-md text-center flex justify-center items-center gap-2 font-sans"
          >
            <Calendar className="w-4 h-4" />
            Book Appointment
          </button>
        </div>
      )}
    </nav>
  );
}
