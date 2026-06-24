/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SERVICES } from '../data';
import { Service } from '../types';
import { Sparkles, Clock, Crown, Heart } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'hair' | 'nails' | 'makeup' | 'skin'>('all');
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredServices = activeTab === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeTab);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const tabs: { label: string; value: typeof activeTab }[] = [
    { label: 'All Services', value: 'all' },
    { label: 'Hair Sculpting & Color', value: 'hair' },
    { label: 'Nail Alchemy', value: 'nails' },
    { label: 'Haute Makeup', value: 'makeup' },
    { label: 'Cellular Skin Therapy', value: 'skin' }
  ];

  return (
    <section id="services" className="py-24 bg-brand-bg border-t border-brand-accent/20 relative">
      {/* Delicate gold ambient light */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-brand-gold block mb-3 font-semibold">Our Offerings</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-brand-dark mb-4 italic">
            Curated <span className="font-normal text-brand-gold not-italic">Luxury Rituals</span>
          </h2>
          <div className="w-16 h-[1px] bg-brand-accent mx-auto mb-5" />
          <p className="text-brand-dark/70 text-sm tracking-wide leading-relaxed font-light max-w-lg mx-auto">
            Indulge in our exquisite, masterfully formulated beauty regimens. Every session is fully personalized and includes pre-treatment diagnostics.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-5 py-3 rounded-none text-[11px] font-sans uppercase tracking-[0.2em] transition-all duration-300 border ${
                activeTab === tab.value
                  ? 'bg-brand-gold border-brand-gold text-white shadow-sm'
                  : 'bg-white border-brand-accent/25 text-brand-dark/70 hover:border-brand-gold hover:text-brand-gold'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-brand-accent/20 rounded-none p-8 hover:shadow-xl hover:border-brand-gold/60 transition-all duration-500 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Gold border hover animation element */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-brand-accent to-brand-gold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              
              {/* Card Top Details */}
              <div>
                <div className="flex justify-between items-start mb-6">
                  {/* Category & Tags */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-brand-gold font-semibold">
                      {service.category}
                    </span>
                    {service.isPopular && (
                      <span className="inline-flex items-center gap-1 bg-brand-gold/10 text-brand-gold text-[9px] font-sans uppercase tracking-widest px-2.5 py-1 rounded-none w-fit border border-brand-accent/30 font-medium">
                        <Crown className="w-3.5 h-3.5 text-brand-gold" />
                        Popular Signature
                      </span>
                    )}
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={(e) => toggleFavorite(service.id, e)}
                    className="p-2 rounded-none hover:bg-brand-bg transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors duration-300 ${
                        favorites.includes(service.id)
                          ? 'fill-brand-gold text-brand-gold'
                          : 'text-brand-accent/40 hover:text-brand-gold'
                      }`}
                    />
                  </button>
                </div>

                {/* Service Name & Description */}
                <h3 className="font-serif text-lg font-medium text-brand-dark group-hover:text-brand-gold transition-colors duration-300 mb-3 tracking-wide">
                  {service.name}
                </h3>
                <p className="text-brand-dark/60 text-xs tracking-wide leading-relaxed font-light mb-6">
                  {service.description}
                </p>
              </div>

              {/* Card Bottom: Price, Duration, Booking Trigger */}
              <div className="border-t border-brand-accent/10 pt-5 mt-auto flex items-center justify-between">
                <div>
                  <div className="text-[9px] font-sans uppercase tracking-widest text-brand-dark/40 font-medium">Reserve From</div>
                  <div className="font-serif text-2xl font-light text-brand-dark">
                    ${service.price}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-brand-dark/50">
                    <Clock className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{service.duration}</span>
                  </div>

                  <button
                    onClick={() => onSelectService(service.id)}
                    className="text-[11px] font-sans uppercase tracking-[0.15em] font-semibold text-brand-gold hover:text-brand-hover flex items-center gap-1 group/btn transition-colors"
                  >
                    Select service
                    <span className="inline-block transform group-hover/btn:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Consultation CTA */}
        <div className="mt-16 bg-brand-dark border border-brand-accent/30 rounded-none p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 bg-brand-gold/15 text-brand-accent text-[10px] font-sans uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-none mb-4 border border-brand-accent/20 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
              Not sure what you need?
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-white font-light tracking-wide mb-3">
              Consult Our <span className="text-brand-accent not-italic font-normal">AI Luxury Style Concierge</span>
            </h3>
            <p className="text-brand-bg/70 text-sm font-light leading-relaxed">
              Describe your hair texture, skin concern, or facial silhouette, and receive a tailor-made beauty prescription designed instantly by our artificial hair and skin alchemist.
            </p>
          </div>
          <button
            onClick={() => {
              const element = document.getElementById('ai-concierge');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="flex-shrink-0 px-8 py-4 bg-brand-gold hover:bg-brand-hover text-white font-sans text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 shadow-md flex items-center gap-2 hover:-translate-y-0.5 rounded-none"
          >
            Start Consultations
            <span>→</span>
          </button>
        </div>

      </div>
    </section>
  );
}
