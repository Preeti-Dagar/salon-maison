/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LOOKBOOK_ITEMS } from '../data';
import { Eye, Heart, Share2, Sparkles } from 'lucide-react';
const highlightModel = '/src/assets/images/luxury_hair_model_1782314689348.jpg';

export default function Lookbook() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'styling' | 'color' | 'nails' | 'makeup'>('all');
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = activeFilter === 'all'
    ? LOOKBOOK_ITEMS
    : LOOKBOOK_ITEMS.filter(item => item.category === activeFilter);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikes(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const categories: { label: string; value: typeof activeFilter }[] = [
    { label: 'Show All', value: 'all' },
    { label: 'Signature Colors', value: 'color' },
    { label: 'Luxury Nail Art', value: 'nails' },
    { label: 'Gala Makeup', value: 'makeup' },
    { label: 'Hair Sculptures', value: 'styling' }
  ];

  return (
    <section id="lookbook" className="py-24 bg-brand-bg text-brand-dark relative border-t border-brand-accent/15">
      <div className="absolute top-10 right-10 w-96 h-96 bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-brand-gold block mb-3 font-semibold">The Lookbook</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-brand-dark mb-4 italic">
            Aesthetic <span className="font-normal text-brand-gold not-italic">Masterpieces</span>
          </h2>
          <div className="w-16 h-[1px] bg-brand-accent mx-auto mb-5" />
          <p className="text-brand-dark/70 text-sm tracking-wide leading-relaxed font-light">
            An elegant archive of styling sessions, color transformations, and bespoke makeups designed inside the private suites of Maison d'Or.
          </p>
        </div>

        {/* Highlight Showcase Section (Saison d'Or Premium Model) */}
        <div className="mb-20 bg-white rounded-none border border-brand-accent/25 overflow-hidden grid lg:grid-cols-12 gap-0 items-stretch shadow-sm">
          <div className="lg:col-span-5 min-h-[400px] lg:min-h-[550px] overflow-hidden relative group">
            <img
              src={highlightModel}
              alt="Maison d'Or Highlight Styling Model"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 inline-flex items-center gap-1.5 bg-brand-gold text-white text-[10px] font-sans uppercase tracking-widest px-3 py-1 rounded-none font-semibold shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Saison Highlight Masterpiece
            </div>
          </div>
          
          <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center space-y-6 bg-white">
            <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-brand-gold font-semibold">The Ultimate Glow</span>
            <h3 className="font-serif text-3xl md:text-4xl font-light tracking-tight leading-snug text-brand-dark italic">
              Bespoke Golden <br />
              <span className="font-normal text-brand-gold not-italic">Champagne Balayage</span>
            </h3>
            <p className="text-brand-dark/70 text-sm font-light leading-relaxed tracking-wide">
              Meticulously painted using our customized multi-stage pigment suspension technique. Designed by Creative Director Evelyn Sterling, this look blends warm honey roots into cascading light-reflective champagne waves, maximizing natural hair movement and glowing brilliance.
            </p>
            
            <div className="grid grid-cols-2 gap-6 border-t border-brand-accent/15 pt-6">
              <div>
                <h5 className="text-[10px] font-sans uppercase tracking-widest text-brand-gold font-semibold">Technique</h5>
                <p className="text-brand-dark/80 text-xs font-light mt-1">Multi-stage Golden Balayage Melt</p>
              </div>
              <div>
                <h5 className="text-[10px] font-sans uppercase tracking-widest text-brand-gold font-semibold">Artisan</h5>
                <p className="text-brand-dark/80 text-xs font-light mt-1">Evelyn Sterling (Creative Director)</p>
              </div>
              <div>
                <h5 className="text-[10px] font-sans uppercase tracking-widest text-brand-gold font-semibold">Care Base</h5>
                <p className="text-brand-dark/80 text-xs font-light mt-1">Royal Caviar Cellular Treatment</p>
              </div>
              <div>
                <h5 className="text-[10px] font-sans uppercase tracking-widest text-brand-gold font-semibold">Reflective Polish</h5>
                <p className="text-brand-dark/80 text-xs font-light mt-1">Chardonnay Gloss Coat</p>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  const element = document.getElementById('services');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-6 py-3 border border-brand-accent text-brand-gold hover:bg-brand-gold hover:text-white font-sans text-[11px] uppercase tracking-widest transition-all duration-300 rounded-none font-semibold"
              >
                View matching service
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`px-5 py-2.5 rounded-none text-[11px] font-sans uppercase tracking-[0.2em] transition-all duration-300 border ${
                activeFilter === cat.value
                  ? 'bg-brand-gold border-brand-gold text-white font-semibold shadow-sm'
                  : 'bg-white border-brand-accent/20 text-brand-dark/70 hover:border-brand-gold hover:text-brand-gold'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Lookbook Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item.imageUrl)}
              className="group bg-white border border-brand-accent/15 rounded-none overflow-hidden hover:border-brand-gold/60 hover:shadow-lg transition-all duration-500 relative cursor-pointer"
            >
              
              {/* Image Container */}
              <div className="relative aspect-[4/5] bg-brand-bg overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Subtle dark layout overlay on hover */}
                <div className="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Micro Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <button
                    onClick={(e) => handleLike(item.id, e)}
                    className="p-2 rounded-none bg-white/90 backdrop-blur-sm border border-brand-accent/20 text-brand-gold hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-colors shadow-sm"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                </div>
              </div>

              {/* Text Details (Clean Editorial Lookbook Placement below the image) */}
              <div className="p-5 bg-white border-t border-brand-accent/10">
                <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-brand-gold font-semibold block mb-1">
                  {item.category}
                </span>
                <h4 className="font-serif text-base font-medium text-brand-dark tracking-wide mb-1 leading-tight">
                  {item.title}
                </h4>
                <p className="text-brand-dark/60 text-xs font-light leading-relaxed mb-3 line-clamp-2 h-8">
                  {item.description}
                </p>
                
                {/* Micro Indicators */}
                <div className="mt-3 flex items-center justify-between text-[10px] font-sans text-brand-dark/45 pt-3 border-t border-brand-accent/10">
                  <div className="flex items-center gap-1 font-medium">
                    <Heart className="w-3.5 h-3.5 text-brand-gold fill-current" />
                    <span>{likes[item.id] || 32} Likes</span>
                  </div>
                  <span className="flex items-center gap-1 text-brand-gold hover:text-brand-hover transition-colors font-semibold uppercase tracking-wider text-[9px]">
                    <Eye className="w-3.5 h-3.5" />
                    View Full Size
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Full-screen Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-brand-dark/95 flex items-center justify-center p-4 animate-fade-in cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[85vh]">
            <img
              src={selectedImage}
              alt="Full view lookbook"
              className="max-w-full max-h-[80vh] rounded-none border border-brand-accent/20 object-contain"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-brand-accent text-xs font-sans uppercase tracking-[0.2em] font-semibold"
            >
              Close [X]
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
