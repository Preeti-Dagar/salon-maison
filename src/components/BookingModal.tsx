/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SERVICES, STYLISTS } from '../data';
import { X, Clock, User, ShieldCheck, Mail, Phone, Sparkles, CheckCircle, Download, Gift } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
  preselectedStylistId?: string;
}

export default function BookingModal({ isOpen, onClose, preselectedServiceId = '', preselectedStylistId = '' }: BookingModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'hair' | 'nails' | 'makeup' | 'skin'>('all');
  const [serviceId, setServiceId] = useState(preselectedServiceId);
  const [stylistId, setStylistId] = useState(preselectedStylistId);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  // Client info
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNotes, setClientNotes] = useState('');

  // States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState('');

  // Handle preset values
  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
      const service = SERVICES.find(s => s.id === preselectedServiceId);
      if (service) setSelectedCategory(service.category);
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    if (preselectedStylistId) {
      setStylistId(preselectedStylistId);
    }
  }, [preselectedStylistId]);

  if (!isOpen) return null;

  // Lists
  const filteredServices = selectedCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedCategory);

  const selectedService = SERVICES.find(s => s.id === serviceId);
  const selectedStylist = STYLISTS.find(s => s.id === stylistId);

  // Time slots (using dynamic stylist availability if available, or fallback)
  const availableTimes = selectedStylist 
    ? selectedStylist.availability.hours 
    : ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00'];

  // Calendar dates generator (Next 7 days)
  const getNextSevenDays = () => {
    const dates = [];
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 1; i <= 8; i++) {
      const nextDate = new Date();
      nextDate.setDate(nextDate.getDate() + i);
      
      // If stylist is selected, filter by their working days
      const dayName = nextDate.toLocaleDateString('en-US', { weekday: 'long' });
      if (selectedStylist && !selectedStylist.availability.days.includes(dayName)) {
        continue;
      }

      dates.push({
        fullDateString: nextDate.toISOString().split('T')[0],
        dayOfWeek: daysOfWeek[nextDate.getDay()],
        dayOfMonth: nextDate.getDate(),
        month: months[nextDate.getMonth()],
        dayName
      });
    }
    return dates;
  };

  const datesList = getNextSevenDays();

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceId || !stylistId || !selectedDate || !selectedTime || !clientName || !clientEmail || !clientPhone) {
      alert('Chère Guest, please fulfill all VIP selection markers to confirm your reservation.');
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury confirmation sequence
    setTimeout(() => {
      const randomId = 'MO-' + Math.floor(100000 + Math.random() * 900000);
      setBookingId(randomId);
      setIsSubmitting(false);
      setIsConfirmed(true);
    }, 1800);
  };

  const handleDownloadInvite = () => {
    alert(`✨ Bespoke Invitation Saved!\n\nYour luxury invitation card ${bookingId} has been saved. A matching confirmation copy has been dispatched to ${clientEmail}. We look forward to hosting you inside Private Suite 104!`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-dark/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6">
      
      <div className="relative bg-white w-full max-w-4xl rounded-none border border-brand-accent/25 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-fade-in">
        
        {/* Decorative Golden Frame Header */}
        <div className="bg-brand-dark px-8 py-6 border-b border-brand-accent/20 flex justify-between items-center text-white flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <Gift className="w-5 h-5 text-brand-accent" />
            <h3 className="font-serif text-lg tracking-[0.1em] uppercase text-brand-bg font-light">
              {isConfirmed ? 'Your Invitation Verified' : 'Reserve Private VIP Session'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-none hover:bg-white/10 text-brand-accent hover:text-white transition-colors"
            title="Close reservation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Core */}
        <div className="overflow-y-auto p-6 md:p-10 flex-grow">
          
          {!isConfirmed ? (
            /* ACTIVE RESERVATION FORM */
            <form onSubmit={handleBookingSubmit} className="space-y-8">
              
              {/* Step 1: Services Selection */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-brand-accent/20 pb-2">
                  <span className="w-5 h-5 rounded-none bg-brand-gold text-white flex items-center justify-center font-sans text-[10px] font-bold">1</span>
                  <h4 className="font-serif text-base font-semibold tracking-wide text-brand-dark italic">Select Curated Ritual</h4>
                </div>

                {/* Mini category filter for easy selection */}
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'hair', 'nails', 'makeup', 'skin'] as const).map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-none text-[10px] font-sans uppercase tracking-[0.15em] border transition-colors ${
                        selectedCategory === cat
                          ? 'bg-brand-gold border-brand-gold text-white font-semibold'
                          : 'bg-white border-brand-accent/25 text-brand-dark/70 hover:border-brand-gold hover:text-brand-gold font-medium'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Services List Radio Grid */}
                <div className="grid sm:grid-cols-2 gap-3 max-h-[160px] overflow-y-auto pr-2 border border-brand-accent/15 p-2.5 rounded-none bg-[#FAF9F6]/50">
                  {filteredServices.map(service => (
                    <label
                      key={service.id}
                      className={`flex justify-between items-start p-3 rounded-none border cursor-pointer transition-all ${
                        serviceId === service.id
                          ? 'border-brand-gold bg-brand-gold/10 shadow-sm'
                          : 'border-brand-accent/20 bg-white hover:border-brand-gold/60'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="radio"
                          name="service"
                          required
                          checked={serviceId === service.id}
                          onChange={() => setServiceId(service.id)}
                          className="mt-1 accent-brand-gold"
                        />
                        <div>
                          <div className="text-xs font-semibold text-brand-dark tracking-wide">{service.name}</div>
                          <div className="text-[10px] text-brand-dark/50 font-mono flex items-center gap-1 mt-0.5">
                            <Clock className="w-3.5 h-3.5 text-brand-gold" />
                            <span>{service.duration}</span>
                          </div>
                        </div>
                      </div>
                      <span className="font-serif text-sm font-semibold text-brand-gold ml-2">${service.price}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Step 2: Artisan Stylist */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-brand-accent/20 pb-2">
                  <span className="w-5 h-5 rounded-none bg-brand-gold text-white flex items-center justify-center font-sans text-[10px] font-bold">2</span>
                  <h4 className="font-serif text-base font-semibold tracking-wide text-brand-dark italic">Select Style Visionary</h4>
                </div>

                {/* Stylist Radio Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {STYLISTS.map(stylist => (
                    <label
                      key={stylist.id}
                      className={`flex flex-col items-center text-center p-3 rounded-none border cursor-pointer transition-all ${
                        stylistId === stylist.id
                          ? 'border-brand-gold bg-brand-gold/10'
                          : 'border-brand-accent/20 bg-[#FAF9F6]/50 hover:border-brand-gold hover:bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="stylist"
                        required
                        checked={stylistId === stylist.id}
                        onChange={() => {
                          setStylistId(stylist.id);
                          // Reset date/time selection if changing stylist to match availability
                          setSelectedDate('');
                          setSelectedTime('');
                        }}
                        className="sr-only"
                      />
                      <div className="w-12 h-12 rounded-none overflow-hidden border border-brand-accent/20 mb-2 relative">
                        <img src={stylist.imageUrl} alt={stylist.name} className="w-full h-full object-cover" />
                        {stylistId === stylist.id && (
                          <div className="absolute inset-0 bg-brand-gold/10 flex items-center justify-center backdrop-blur-[0.5px]">
                            <div className="w-4 h-4 bg-brand-gold rounded-none border border-white flex items-center justify-center text-[8px] text-white font-bold">✓</div>
                          </div>
                        )}
                      </div>
                      <div className="text-[11px] font-semibold text-brand-dark line-clamp-1">{stylist.name}</div>
                      <div className="text-[8.5px] font-sans text-brand-dark/50 mt-0.5 line-clamp-1 uppercase tracking-widest font-semibold">{stylist.role.split('&')[0]}</div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Step 3: Date and Time Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                
                {/* Date Picker Grid */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-accent/20 pb-2">
                    <span className="w-5 h-5 rounded-none bg-brand-gold text-white flex items-center justify-center font-sans text-[10px] font-bold">3</span>
                    <h4 className="font-serif text-base font-semibold tracking-wide text-brand-dark italic">Select Date</h4>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {datesList.map((dt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setSelectedDate(dt.fullDateString);
                          setSelectedTime(''); // Reset time when changing date
                        }}
                        className={`p-2.5 rounded-none border flex flex-col items-center justify-center transition-all ${
                          selectedDate === dt.fullDateString
                            ? 'bg-brand-gold border-brand-gold text-white font-semibold shadow-sm'
                            : 'bg-white border-brand-accent/20 text-brand-dark/70 hover:border-brand-gold hover:bg-[#FAF9F6]/50'
                        }`}
                      >
                        <span className="text-[8.5px] font-sans uppercase tracking-widest font-semibold">{dt.dayOfWeek}</span>
                        <span className="text-sm font-serif font-medium my-0.5">{dt.dayOfMonth}</span>
                        <span className="text-[8.5px] font-sans uppercase tracking-widest text-brand-dark/40 font-semibold">{dt.month}</span>
                      </button>
                    ))}
                  </div>
                  {selectedStylist && (
                    <p className="text-[9.5px] font-sans text-brand-gold italic font-medium tracking-wide">
                      * Showing dates matching {selectedStylist.name}'s luxury portfolio availability.
                    </p>
                  )}
                </div>

                {/* Time Picker Scroll Grid */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-accent/20 pb-2">
                    <span className="w-5 h-5 rounded-none bg-brand-gold text-white flex items-center justify-center font-sans text-[10px] font-bold">4</span>
                    <h4 className="font-serif text-base font-semibold tracking-wide text-brand-dark italic">Select Time</h4>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {availableTimes.map((tm, i) => (
                      <button
                        key={i}
                        type="button"
                        disabled={!selectedDate}
                        onClick={() => setSelectedTime(tm)}
                        className={`py-3 rounded-none border text-xs font-mono transition-all flex items-center justify-center gap-1 ${
                          selectedTime === tm
                            ? 'bg-brand-dark border-brand-dark text-brand-accent font-semibold'
                            : selectedDate
                              ? 'bg-white border-brand-accent/20 text-brand-dark/70 hover:border-brand-gold hover:bg-[#FAF9F6]/50'
                              : 'bg-brand-bg border-brand-accent/10 text-brand-dark/30 cursor-not-allowed'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                        {tm}
                      </button>
                    ))}
                  </div>
                  {!selectedDate && (
                    <p className="text-[10px] font-sans text-brand-dark/40 font-medium">
                      Chère guest, please select a calendar date first to reveal private salon slots.
                    </p>
                  )}
                </div>

              </div>

              {/* Step 4: Personal Private Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-brand-accent/20 pb-2">
                  <span className="w-5 h-5 rounded-none bg-brand-gold text-white flex items-center justify-center font-sans text-[10px] font-bold">5</span>
                  <h4 className="font-serif text-base font-semibold tracking-wide text-brand-dark italic">Guest Credentials</h4>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans uppercase tracking-[0.15em] font-semibold text-brand-dark/50 block">Full Guest Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 w-4 h-4 text-brand-gold" />
                      <input
                        type="text"
                        required
                        placeholder="Countess Seraphina"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full bg-[#FAF9F6] border border-brand-accent/20 rounded-none pl-11 pr-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-gold focus:bg-white transition-all placeholder:text-brand-dark/30"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans uppercase tracking-[0.15em] font-semibold text-brand-dark/50 block">Private Dispatch Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 w-4 h-4 text-brand-gold" />
                      <input
                        type="email"
                        required
                        placeholder="seraphina@luxury.com"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        className="w-full bg-[#FAF9F6] border border-brand-accent/20 rounded-none pl-11 pr-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-gold focus:bg-white transition-all placeholder:text-brand-dark/30"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans uppercase tracking-[0.15em] font-semibold text-brand-dark/50 block">Cellular Contact</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-3.5 w-4 h-4 text-brand-gold" />
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 777-8888"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full bg-[#FAF9F6] border border-brand-accent/20 rounded-none pl-11 pr-4 py-3 text-sm text-brand-dark outline-none focus:border-brand-gold focus:bg-white transition-all placeholder:text-brand-dark/30"
                      />
                    </div>
                  </div>
                </div>

                {/* Luxury Notes */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-sans uppercase tracking-[0.15em] font-semibold text-brand-dark/50 block">Bespoke Requirements / Requests (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Please secure our classic vintage Champagne vintage 2012, or mention specific hair concerns."
                    value={clientNotes}
                    onChange={(e) => setClientNotes(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-brand-accent/20 rounded-none px-5 py-3.5 text-sm text-brand-dark outline-none focus:border-brand-gold focus:bg-white transition-all placeholder:text-brand-dark/30"
                  />
                </div>
              </div>

              {/* Dynamic Summary Panel */}
              {selectedService && selectedStylist && selectedDate && selectedTime && (
                <div className="bg-brand-bg border border-brand-accent/25 rounded-none p-6 space-y-3">
                  <h5 className="font-serif text-xs font-semibold text-brand-dark uppercase tracking-widest">Selected Session Summary</h5>
                  <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-light">
                    <div>
                      <span className="text-brand-dark/40 font-sans text-[9px] uppercase tracking-wider block font-semibold">Ritual Service</span>
                      <span className="text-brand-dark font-medium">{selectedService.name}</span>
                    </div>
                    <div>
                      <span className="text-brand-dark/40 font-sans text-[9px] uppercase tracking-wider block font-semibold">Artisan Stylist</span>
                      <span className="text-brand-dark font-medium">{selectedStylist.name}</span>
                    </div>
                    <div>
                      <span className="text-brand-dark/40 font-sans text-[9px] uppercase tracking-wider block font-semibold">Private Date</span>
                      <span className="text-brand-dark font-medium">{selectedDate}</span>
                    </div>
                    <div>
                      <span className="text-brand-dark/40 font-sans text-[9px] uppercase tracking-wider block font-semibold">Suite Time & Rate</span>
                      <span className="text-brand-dark font-medium">{selectedTime} ({selectedService.duration}) / <strong className="text-brand-gold">${selectedService.price}</strong></span>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-6 border-t border-brand-accent/15 flex flex-col items-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-12 py-4 bg-brand-gold hover:bg-brand-hover disabled:bg-brand-accent/30 text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-none shadow-sm flex items-center justify-center gap-2.5 hover:-translate-y-0.5"
                >
                  {isSubmitting ? (
                    <>
                      <Sparkles className="w-4 h-4 text-white animate-spin" />
                      Engaging security protocols...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      Secure private reservation invitation
                    </>
                  )}
                </button>
                <p className="text-[10px] font-sans text-brand-dark/40 mt-3 flex items-center gap-1.5 font-medium">
                  ✦ Fully offline simulation. This booking is secure, simulated, and ready for showcase.
                </p>
              </div>

            </form>
          ) : (
            /* VERIFIED LUXURY CONFIRMATION INVITATION CARD */
            <div className="space-y-8 animate-fade-in text-center py-6">
              
              {/* Gold Star/Sparkle animation logo */}
              <div className="w-16 h-16 bg-brand-gold rounded-none flex items-center justify-center mx-auto shadow-md mb-6">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>

              <div className="space-y-3">
                <span className="text-xs font-sans uppercase tracking-[0.4em] text-brand-gold font-semibold block">Verification Absolute</span>
                <h3 className="font-serif text-3xl md:text-4xl font-light text-brand-dark italic">
                  Welcome to <span className="font-normal text-brand-gold not-italic">Maison d'Or</span>, {clientName}!
                </h3>
                <p className="text-brand-dark/70 text-sm font-light max-w-lg mx-auto">
                  Your luxury suite and dedicated artisan stand ready. Your invitation passcode has been securely generated.
                </p>
              </div>

              {/* EXQUISITE INVITATION TICKET CARD (Gold and White Aesthetic) */}
              <div className="max-w-md mx-auto bg-brand-dark border border-brand-accent/30 rounded-none overflow-hidden shadow-2xl relative text-left text-white font-mono text-xs">
                {/* Metallic Gold Header Ribbon */}
                <div className="bg-gradient-to-r from-brand-accent/40 via-brand-gold to-brand-accent/40 text-brand-dark px-6 py-4 flex justify-between items-center">
                  <div className="font-serif tracking-widest font-extrabold text-[11px] uppercase">Bespoke Guest Pass</div>
                  <div className="font-bold text-xs tracking-wide">{bookingId}</div>
                </div>

                {/* Ticket details body */}
                <div className="p-6 space-y-4">
                  {/* Row 1 */}
                  <div>
                    <span className="text-[8.5px] uppercase tracking-widest text-brand-accent font-semibold block mb-0.5">Sovereign Guest</span>
                    <span className="text-sm font-serif font-semibold text-white tracking-wide">{clientName}</span>
                  </div>

                  {/* Row 2 */}
                  <div>
                    <span className="text-[8.5px] uppercase tracking-widest text-brand-accent font-semibold block mb-0.5">Curated Ritual</span>
                    <span className="text-sm font-serif font-light text-white tracking-wide">{selectedService?.name}</span>
                  </div>

                  {/* Row 3 - Columns */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[8.5px] uppercase tracking-widest text-brand-accent font-semibold block mb-0.5">Style Visionary</span>
                      <span className="text-white text-[11px] font-medium">{selectedStylist?.name}</span>
                    </div>
                    <div>
                      <span className="text-[8.5px] uppercase tracking-widest text-brand-accent font-semibold block mb-0.5">Sanctuary Suite</span>
                      <span className="text-white text-[11px] font-medium">VIP Suite 104</span>
                    </div>
                  </div>

                  {/* Row 4 - Columns */}
                  <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 mt-2">
                    <div>
                      <span className="text-[8.5px] uppercase tracking-widest text-brand-accent font-semibold block mb-0.5">Session Date</span>
                      <span className="text-white text-[11px] font-semibold">{selectedDate}</span>
                    </div>
                    <div>
                      <span className="text-[8.5px] uppercase tracking-widest text-brand-accent font-semibold block mb-0.5">Suite Entry Time</span>
                      <span className="text-white text-[11px] font-semibold">{selectedTime}</span>
                    </div>
                  </div>

                  {/* Footer luxury terms */}
                  <div className="border-t border-white/10 pt-4 mt-2 text-[8.5px] text-[#FAF9F6]/50 leading-relaxed italic">
                    * Invitation admits one guest. Includes premium vintage Champagne service, private audio channels, and botanical pre-treatment styling diagnostics.
                  </div>
                </div>

                {/* Decorative tickets punch holes */}
                <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-[#FAF9F6] border border-brand-dark z-10" />
                <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-[#FAF9F6] border border-brand-dark z-10" />
              </div>

              {/* Verified Action Controls */}
              <div className="pt-6 flex flex-wrap justify-center gap-4">
                <button
                  onClick={handleDownloadInvite}
                  className="px-6 py-3 bg-brand-gold hover:bg-brand-hover text-white font-sans text-[10px] uppercase tracking-widest font-bold transition-all duration-300 rounded-none flex items-center gap-1.5 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  Save Invitation Card
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-3 border border-brand-accent text-brand-dark bg-white hover:bg-[#FAF9F6] text-[10px] font-sans uppercase tracking-widest font-semibold transition-all duration-300 rounded-none"
                >
                  Dismiss / Return to Salon
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
