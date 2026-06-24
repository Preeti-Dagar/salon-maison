/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, ArrowRight, ShieldCheck, Crown, Clock } from 'lucide-react';
const heroImage = '/src/assets/images/luxury_salon_hero_1782314671055.jpg';

interface HeroProps {
  onOpenBooking: () => void;
  onNavigateToAI: () => void;
}

export default function Hero({ onOpenBooking, onNavigateToAI }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-bg text-brand-dark pt-28">
      {/* Abstract golden ambient light effect */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 left-12 w-64 h-64 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Decorative vertical golden sidebar for high-end professional feel */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-8">
        <div className="w-px h-16 bg-brand-accent/30"></div>
        <span className="rotate-180 [writing-mode:vertical-rl] text-[10px] tracking-[0.4em] uppercase text-brand-dark/40 font-sans font-medium">Est. 2012</span>
        <div className="w-px h-16 bg-brand-accent/30"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-12 gap-12 lg:gap-16 items-center py-12">
        
        {/* Main Text & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-8">
          
          {/* Elite Tag */}
          <div className="inline-flex items-center gap-2 bg-white border border-brand-accent/30 px-4 py-1.5 rounded-none text-brand-gold text-[10px] font-sans font-semibold tracking-[0.25em] uppercase shadow-sm">
            <Crown className="w-3.5 h-3.5 text-brand-gold" />
            An Elite Sanctuary of Fine Artistry
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.15] text-brand-dark italic">
              Redefine Your <br />
              <span className="text-brand-gold not-italic font-normal tracking-wide block mt-2">
                Brilliance
              </span>
            </h1>
            <p className="text-brand-dark/70 max-w-xl text-base sm:text-lg font-sans font-light leading-relaxed">
              Step into a sanctuary where master French hair crafting, exquisite 24K gold skin therapies, and custom nail alchemy merge with unrivaled luxury.
            </p>
          </div>

          {/* Elegant Divider Decoration */}
          <div className="flex items-center gap-6">
            <div className="w-12 h-px bg-brand-accent"></div>
            <span className="text-xs uppercase tracking-widest font-sans font-semibold text-brand-dark/80">Signature Collections</span>
          </div>

          {/* Bullet Qualities */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 w-full max-w-md text-brand-dark/80 text-xs font-medium font-sans uppercase tracking-wider">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>Private VIP Suites</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>24K Premium Gold</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>Bespoke 1-on-1 Care</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Crown className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>Elite Stylists</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 bg-brand-gold hover:bg-brand-hover text-white font-sans text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 shadow-md flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              Reserve private session
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <button
              onClick={onNavigateToAI}
              className="px-8 py-4 bg-white hover:bg-brand-bg border border-brand-accent/30 text-brand-gold font-sans text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 shadow-sm flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
              Consult Virtual Stylist
            </button>
          </div>
        </div>

        {/* Small Floating Card or Experience Indicator */}
        <div className="lg:col-span-5 hidden lg:flex flex-col justify-center items-end relative h-full">
          <div className="relative w-full h-[480px] border border-brand-accent/20 p-4 bg-white shadow-sm">
            <div className="w-full h-full bg-[#E5E2D9] overflow-hidden flex items-center justify-center relative">
              <img
                src={heroImage}
                alt="Maison d'Or Luxury Salon Interior"
                className="w-full h-full object-cover scale-105 animate-subtle-zoom"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 to-transparent" />
            </div>

            {/* Overlapping luxury card exactly matching Design HTML pattern */}
            <div className="absolute -bottom-6 -left-6 w-72 bg-white shadow-2xl border border-brand-accent/10 p-6 flex flex-col justify-between z-10">
              <span className="text-[10px] tracking-widest text-brand-gold uppercase font-sans font-semibold">Featured Space</span>
              <div className="h-px bg-brand-accent/20 my-2"></div>
              <p className="text-base italic leading-relaxed text-brand-dark font-serif font-light">
                "We do not merely style; we treat your canvas as an elite sculpture, curating light reflections to showcase your natural majesty."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-brand-accent/30 bg-brand-bg flex items-center justify-center font-serif text-brand-gold text-xs font-semibold">
                  ES
                </div>
                <div>
                  <h4 className="font-serif text-xs font-semibold tracking-wider text-brand-dark">Evelyn Sterling</h4>
                  <p className="text-[8px] font-sans text-brand-gold/80 uppercase tracking-widest font-medium">Artistic Director & Founder</p>
                </div>
              </div>
            </div>
          </div>

          {/* Experience Counter Grid */}
          <div className="mt-12 grid grid-cols-3 gap-6 w-full max-w-sm text-right pr-4">
            <div>
              <div className="font-serif text-3xl font-light text-brand-gold">14+</div>
              <div className="text-[9px] font-sans uppercase tracking-widest text-brand-dark/50 font-medium">Years of Artistry</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-light text-brand-gold">4.9★</div>
              <div className="text-[9px] font-sans uppercase tracking-widest text-brand-dark/50 font-medium">Client Rating</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-light text-brand-gold">100%</div>
              <div className="text-[9px] font-sans uppercase tracking-widest text-brand-dark/50 font-medium">Pure Indulgence</div>
            </div>
          </div>
        </div>

      </div>

      {/* Elegant scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-80">
        <span className="text-[9px] font-sans uppercase tracking-[0.3em] text-brand-dark/40 font-medium">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-accent to-transparent relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-4 bg-brand-gold animate-scroll-bounce" />
        </div>
      </div>
    </section>
  );
}
