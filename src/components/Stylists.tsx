/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { STYLISTS } from '../data';
import { Star, ShieldCheck, Calendar, Sparkles, Award, Compass, Heart } from 'lucide-react';

interface StylistsProps {
  onSelectStylist: (stylistId: string) => void;
}

export default function Stylists({ onSelectStylist }: StylistsProps) {
  return (
    <section id="stylists" className="py-24 bg-white relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in">
          <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-brand-gold block mb-3 font-semibold">Our Team</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-brand-dark mb-4 italic">
            Elite <span className="font-normal text-brand-gold not-italic">Artisans & Visionaries</span>
          </h2>
          <div className="w-16 h-[1px] bg-brand-accent mx-auto mb-5" />
          <p className="text-brand-dark/70 text-sm tracking-wide leading-relaxed font-light">
            Meet the culinary masterminds of aesthetic beauty. Trained in London, Paris, and Milan, our key stylists and technicians blend high-science with fine art to craft your bespoke look.
          </p>
        </div>

        {/* Stylists Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STYLISTS.map((stylist) => (
            <div
              key={stylist.id}
              className="group flex flex-col justify-between bg-white border border-brand-accent/20 rounded-none overflow-hidden hover:shadow-2xl hover:border-brand-gold transition-all duration-500 transform hover:-translate-y-1"
            >
              
              {/* Image & Overlay */}
              <div className="relative overflow-hidden aspect-[4/5] bg-brand-bg">
                <img
                  src={stylist.imageUrl}
                  alt={stylist.name}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Subtle Luxury Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/20 to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-500" />

                {/* Rating Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2.5 py-1 border border-brand-accent/20 text-brand-gold text-[9px] font-sans font-semibold uppercase tracking-wider shadow-sm">
                  <Star className="w-3 h-3 fill-brand-gold text-brand-gold" />
                  <span>{stylist.rating} Verified</span>
                </div>

                {/* Artisan Quick Credentials on Image */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[9px] font-sans text-brand-accent uppercase tracking-widest font-bold block mb-1">
                    {stylist.role.split('&')[0].trim()}
                  </span>
                  <h3 className="font-serif text-xl font-medium tracking-wide text-white leading-tight mb-0.5">
                    {stylist.name}
                  </h3>
                  <p className="text-[10px] font-sans text-[#FAF9F6]/60 tracking-wider">
                    {stylist.reviewsCount}+ VIP Consultations
                  </p>
                </div>
              </div>

              {/* Card Body & Details */}
              <div className="p-6 bg-white flex flex-col justify-between flex-grow">
                <div className="space-y-4">
                  
                  {/* Bio */}
                  <p className="text-brand-dark/75 text-xs tracking-wide leading-relaxed font-light">
                    {stylist.bio}
                  </p>

                  {/* Specialties List */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[9px] font-sans uppercase tracking-[0.15em] text-brand-dark/45 font-semibold flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-brand-gold" />
                      Areas of Mastery
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {stylist.specialties.map((spec, i) => (
                        <span
                          key={i}
                          className="bg-brand-bg border border-brand-accent/15 text-brand-dark/80 text-[9px] font-sans font-medium uppercase tracking-wider px-2 py-1 rounded-none hover:border-brand-gold hover:text-brand-gold transition-colors"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Booking Call to Action */}
                <div className="border-t border-brand-accent/10 pt-5 mt-6">
                  <button
                    onClick={() => onSelectStylist(stylist.id)}
                    className="w-full py-3.5 bg-brand-gold hover:bg-brand-dark hover:border-brand-dark text-white font-sans text-[11px] uppercase tracking-[0.15em] rounded-none transition-all duration-300 flex items-center justify-center gap-2 group/btn font-semibold shadow-sm"
                  >
                    <Calendar className="w-3.5 h-3.5 text-white" />
                    Book private suite
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Highlight Banner */}
        <div className="mt-20 border border-brand-accent/25 bg-brand-bg rounded-none p-8 md:p-12 grid md:grid-cols-3 gap-8 items-center shadow-sm">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-gold" />
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-brand-dark/50 font-semibold">Bespoke Privacy Guaranteed</span>
            </div>
            <h3 className="font-serif text-2xl font-light text-brand-dark italic">
              The Private VIP <span className="font-normal text-brand-gold not-italic">Sanctuary Experience</span>
            </h3>
            <p className="text-brand-dark/70 text-sm tracking-wide leading-relaxed font-light">
              Maison d'Or features soundproofed executive private suites equipped with luxury massage wash units, high-definition entertainment grids, and bespoke cocktail bars, ensuring completely undisturbed indulgence.
            </p>
          </div>
          <div className="flex flex-col gap-3 justify-center">
            <div className="flex items-center gap-2.5 bg-white border border-brand-accent/15 p-4 rounded-none shadow-sm">
              <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
              <span className="text-[10px] font-sans uppercase tracking-widest text-brand-dark/80 font-semibold">Champagne on Arrival</span>
            </div>
            <div className="flex items-center gap-2.5 bg-white border border-brand-accent/15 p-4 rounded-none shadow-sm">
              <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
              <span className="text-[10px] font-sans uppercase tracking-widest text-brand-dark/80 font-semibold">Dedicated Chauffeur Valet</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/**
 * Copyright (c) 2026 Preeti Yadav
 *
 * All Rights Reserved.
 *
 * This source code and all associated files may not be copied,
 * modified, distributed, published, or used without explicit
 * written permission from the copyright holder.
 */

