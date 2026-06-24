/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Stylists from './components/Stylists';
import Lookbook from './components/Lookbook';
import AIConcierge from './components/AIConcierge';
import BookingModal from './components/BookingModal';
import { REVIEWS } from './data';
import { Star, ShieldCheck, Clock, MapPin, PhoneCall, Crown } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [selectedStylistId, setSelectedStylistId] = useState('');
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  // Monitor scroll to update active section in navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'stylists', 'lookbook', 'ai-concierge'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenBooking = () => {
    setSelectedServiceId('');
    setSelectedStylistId('');
    setIsBookingOpen(true);
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setSelectedStylistId('');
    setIsBookingOpen(true);
  };

  const handleSelectStylist = (stylistId: string) => {
    setSelectedServiceId('');
    setSelectedStylistId(stylistId);
    setIsBookingOpen(true);
  };

  const handleNavigateToAI = () => {
    setActiveSection('ai-concierge');
    const el = document.getElementById('ai-concierge');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Testimonial slider auto-rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white text-brand-dark selection:bg-brand-gold/25 selection:text-brand-dark overflow-x-hidden font-sans">
      {/* Dynamic Navbar */}
      <Navbar
        onNavigate={setActiveSection}
        activeSection={activeSection}
        onOpenBooking={handleOpenBooking}
      />

      {/* Main Sections */}
      <Hero
        onOpenBooking={handleOpenBooking}
        onNavigateToAI={handleNavigateToAI}
      />

      <Services onSelectService={handleSelectService} />

      <Stylists onSelectStylist={handleSelectStylist} />

      {/* Luxury Client Testimonial Spot (Centered White-Gold card) */}
      <section className="py-24 bg-brand-bg border-t border-b border-brand-accent/20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-gold/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-brand-gold block mb-3 font-semibold">VIP Impressions</span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-dark mb-12 italic">
            La Voix de <span className="font-normal text-brand-gold not-italic">Nos Guests</span>
          </h2>

          {/* Testimonial Active Slider Card */}
          <div className="bg-white border border-brand-accent/20 p-8 md:p-12 rounded-none shadow-sm relative min-h-[250px] flex flex-col justify-between">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-brand-dark rounded-none flex items-center justify-center border border-brand-gold/60">
              <Crown className="w-5 h-5 text-brand-accent" />
            </div>

            <div className="space-y-4">
              {/* Star Rating */}
              <div className="flex justify-center gap-1">
                {Array.from({ length: REVIEWS[activeReviewIndex].rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              {/* Text Quote */}
              <p className="font-serif text-brand-dark italic text-base md:text-lg leading-relaxed tracking-wide">
                "{REVIEWS[activeReviewIndex].text}"
              </p>
            </div>

            {/* Author details */}
            <div className="mt-8 border-t border-brand-accent/15 pt-5">
              <h4 className="font-serif text-sm font-semibold tracking-wider text-brand-dark uppercase">
                {REVIEWS[activeReviewIndex].author}
              </h4>
              <p className="text-[9px] font-sans text-brand-gold uppercase tracking-widest mt-1.5 font-semibold">
                Reserved Service: {REVIEWS[activeReviewIndex].service}
              </p>
            </div>
          </div>

          {/* Slider Indicators */}
          <div className="flex justify-center gap-2.5 mt-8">
            {REVIEWS.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveReviewIndex(index)}
                className={`w-2.5 h-2.5 rounded-none transition-all duration-300 ${
                  activeReviewIndex === index ? 'bg-brand-gold w-8' : 'bg-brand-accent/35 hover:bg-brand-gold'
                }`}
                title={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <Lookbook />

      <AIConcierge />

      {/* Luxury Footer */}
      <footer className="bg-brand-dark text-[#FAF9F6] pt-24 pb-12 border-t border-brand-accent/25 relative">
        {/* Subtle background golden glow */}
        <div className="absolute top-12 left-1/4 w-80 h-80 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/5 pb-16">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-6">
            <h4 className="font-serif text-2xl tracking-[0.2em] font-semibold text-white">MAISON D'OR</h4>
            <div className="w-12 h-[1px] bg-brand-gold" />
            <p className="text-[#FAF9F6]/70 text-xs font-light tracking-wide leading-relaxed">
              Maison d'Or is an elite, world-class beauty sanctuary curating bespoke styling, biological skin science, and nail architecture with supreme hospitality.
            </p>
            <div className="flex items-center gap-2 bg-white/5 border border-brand-accent/30 p-3 rounded-none w-fit">
              <ShieldCheck className="w-4 h-4 text-brand-accent" />
              <span className="text-[9px] font-sans text-brand-accent uppercase tracking-wider font-semibold">Secure Private Suites</span>
            </div>
          </div>

          {/* Col 2: Sanctuary Hours */}
          <div className="space-y-6">
            <h5 className="font-sans text-xs font-semibold tracking-widest text-brand-gold uppercase">Sanctuary Hours</h5>
            <div className="w-8 h-[1px] bg-white/10" />
            <ul className="space-y-3.5 text-[#FAF9F6]/75 text-xs font-mono font-light">
              <li className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Mon – Fri</span>
                <span className="text-white">09:00 – 20:00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Saturday</span>
                <span className="text-white">09:00 – 19:00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Sunday</span>
                <span className="text-white">10:00 – 18:00</span>
              </li>
              <li className="text-[10px] text-brand-accent italic flex items-center gap-1 mt-1 font-semibold">
                <Clock className="w-3.5 h-3.5" />
                <span>* Private suites available 24/7 on special request.</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Navigation */}
          <div className="space-y-6">
            <h5 className="font-sans text-xs font-semibold tracking-widest text-brand-gold uppercase">Sanctuary Links</h5>
            <div className="w-8 h-[1px] bg-white/10" />
            <ul className="space-y-2.5 text-[#FAF9F6]/75 text-xs font-light">
              {['services', 'stylists', 'lookbook', 'ai-concierge'].map((val) => (
                <li key={val}>
                  <button
                    onClick={() => {
                      const el = document.getElementById(val);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-brand-gold transition-colors capitalize text-left flex items-center gap-1.5 font-sans"
                  >
                    <span className="text-[10px] text-brand-gold">✦</span>
                    {val === 'ai-concierge' ? 'AI Concierge' : val}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={handleOpenBooking}
                  className="hover:text-brand-gold transition-colors text-left flex items-center gap-1.5 font-sans"
                >
                  <span className="text-[10px] text-brand-gold">✦</span>
                  Book VIP Session
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Reach Out / Location */}
          <div className="space-y-6">
            <h5 className="font-sans text-xs font-semibold tracking-widest text-brand-gold uppercase">Sanctuary Locations</h5>
            <div className="w-8 h-[1px] bg-white/10" />
            <ul className="space-y-4 text-xs font-light text-[#FAF9F6]/85">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Maison d'Or Flagship</strong> <br />
                  742 Champagne Boulevard, VIP Wing <br />
                  Beverly Hills, CA 90210
                </span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneCall className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>
                  <strong>Hotline:</strong> +1 (800) L-OR-GLOW <br />
                  <strong>Direct:</strong> contact@maisondor.com
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal Details / Bottom line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-white/5 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-[#FAF9F6]/40 text-[11px] font-mono gap-6">
            <p>© 2026 Maison d'Or Haute Beauté. All rights reserved globally.</p>
            <div className="flex gap-6">
              <a href="#navbar" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
              <a href="#navbar" className="hover:text-brand-gold transition-colors">VIP Terms of Service</a>
              <a href="#navbar" className="hover:text-brand-gold transition-colors">Licensing</a>
            </div>
          </div>

          {/* Official License Certificate Card */}
          <div className="bg-white/5 border border-brand-accent/20 p-5 rounded-none text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="space-y-1">
              <h5 className="font-mono text-[10px] text-brand-gold font-semibold uppercase tracking-widest">Sovereign Source Certificate</h5>
              <p className="font-mono text-[10px] text-[#FAF9F6]/75 leading-relaxed max-w-2xl">
                Copyright (c) 2026 Preeti Yadav. All Rights Reserved. This source code and all associated files may not be copied, modified, distributed, published, or used without explicit written permission from the copyright holder.
              </p>
            </div>
            <div className="text-[9px] font-mono uppercase tracking-[0.2em] px-4 py-1.5 border border-brand-accent/30 text-brand-accent whitespace-nowrap bg-brand-gold/10">
              Reserved & Protected
            </div>
          </div>
        </div>
      </footer>

      {/* Booking Simulator Modal Overlay */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedServiceId={selectedServiceId}
        preselectedStylistId={selectedStylistId}
      />
    </div>
  );
}
