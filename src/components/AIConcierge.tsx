/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, RefreshCw, Crown, AlertCircle } from 'lucide-react';
import { ChatMessage } from '../types';

// Simple Markdown parser helper for luxury rendering (no external md dependency)
function LuxuryMarkdown({ text }: { text: string }) {
  if (!text) return null;

  const lines = text.split('\n');

  return (
    <div className="space-y-4 text-brand-dark/80 text-sm leading-relaxed font-light tracking-wide">
      {lines.map((line, lineIndex) => {
        const trimmed = line.trim();

        // Headers
        if (trimmed.startsWith('###')) {
          return (
            <h4 key={lineIndex} className="font-serif text-base font-semibold text-brand-dark tracking-wide mt-6 mb-2 border-b border-brand-accent/20 pb-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
              {parseInlineBolds(trimmed.replace('###', '').trim())}
            </h4>
          );
        }

        if (trimmed.startsWith('##')) {
          return (
            <h3 key={lineIndex} className="font-serif text-lg font-medium text-brand-gold tracking-wider mt-8 mb-3">
              {parseInlineBolds(trimmed.replace('##', '').trim())}
            </h3>
          );
        }

        if (trimmed.startsWith('#')) {
          return (
            <h2 key={lineIndex} className="font-serif text-xl font-light text-brand-dark tracking-widest mt-8 mb-4 border-b border-brand-accent/30 pb-2 italic">
              {parseInlineBolds(trimmed.replace('#', '').trim())}
            </h2>
          );
        }

        // Bullet points
        if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
          const content = trimmed.substring(1).trim();
          return (
            <div key={lineIndex} className="flex items-start gap-2.5 ml-4 pl-1">
              <span className="text-brand-gold mt-1 flex-shrink-0 text-xs">✦</span>
              <p className="text-brand-dark/80">{parseInlineBolds(content)}</p>
            </div>
          );
        }

        // Horizontal Line
        if (trimmed === '---') {
          return <div key={lineIndex} className="my-6 h-[1px] bg-brand-accent/30" />;
        }

        // Empty line
        if (!trimmed) {
          return <div key={lineIndex} className="h-2" />;
        }

        // Standard Paragraph
        return (
          <p key={lineIndex} className="text-brand-dark/70 leading-relaxed font-light">
            {parseInlineBolds(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

// Inline Bold helper
function parseInlineBolds(text: string) {
  const parts = text.split('**');
  return parts.map((part, i) => {
    if (i % 2 === 1) {
      return (
        <strong key={i} className="font-semibold text-brand-dark bg-brand-gold/5 px-1.5 py-0.5 rounded-none border border-brand-accent/20">
          {part}
        </strong>
      );
    }
    return part;
  });
}

export default function AIConcierge() {
  const [name, setName] = useState('');
  const [hairType, setHairType] = useState('');
  const [hairColor, setHairColor] = useState('');
  const [goal, setGoal] = useState('');
  const [isProfileSubmitted, setIsProfileSubmitted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Initial greeting
  const handleStartConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProfileSubmitted(true);
    setIsLoading(true);
    setError(null);

    const userProfile = {
      name: name || 'Elegant Guest',
      hairType: hairType || 'Not specified',
      hairColor: hairColor || 'Not specified',
      goal: goal || 'Not specified'
    };

    const initialPrompt = `Hello Monsieur L'Or! My name is ${userProfile.name}. I have ${userProfile.hairType} hair with ${userProfile.hairColor} base, and my main beauty goal is ${userProfile.goal}. Please introduce yourself and design my bespoke beauty and hair care prescription.`;

    const initialUserMsg: ChatMessage = {
      role: 'user',
      text: initialPrompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Temporary optimistic user message (we won't display this raw prompt to client, but we show the consultant response)
    const activeMessages = [initialUserMsg];

    try {
      const response = await fetch('/api/gemini/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: activeMessages,
          userDetails: userProfile
        })
      });

      if (!response.ok) {
        throw new Error('Our luxury satellite channels are temporarily crowded. Please try again.');
      }

      const data = await response.json();
      setMessages([
        {
          role: 'model',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'We could not connect with Monsieur L\'Or. Please retry.');
      setIsProfileSubmitted(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      role: 'user',
      text: inputMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputMessage('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/gemini/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, text: m.text })),
          userDetails: { name, hairType, hairColor, goal }
        })
      });

      if (!response.ok) {
        throw new Error('Our connection failed. Please send your message again.');
      }

      const data = await response.json();
      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Monsieur L\'Or is offline momentarily. Please resend.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetConsultation = () => {
    setMessages([]);
    setIsProfileSubmitted(false);
    setName('');
    setHairType('');
    setHairColor('');
    setGoal('');
    setError(null);
  };

  const hairOptions = ['Fine / Straight', 'Thick / Straight', 'Soft Waves', 'Strong Curls', 'Coily / Textured', 'Damaged / Chemical Treated'];
  const colorOptions = ['Champagne Blonde', 'Golden Brunette', 'Deep Espresso Black', 'Classic Copper Red', 'Salt & Pepper / Silver', 'Balayage / Highlighted'];
  const goalOptions = ['High-gloss Golden Balayage', 'Structural Couture Styling Cut', 'Anti-aging Cellular Skin Therapy', '24K Luxury Nail Alchemy', 'Flawless Airbrush Glow Makeup'];

  return (
    <section id="ai-concierge" className="py-24 bg-brand-bg relative overflow-hidden">
      {/* Delicate floating graphics */}
      <div className="absolute top-1/4 left-1/12 w-[350px] h-[350px] bg-brand-gold/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/12 w-[350px] h-[350px] bg-brand-gold/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-brand-gold block mb-3 font-semibold">AI Consultation</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-brand-dark mb-4 italic">
            Bespoke <span className="font-normal text-brand-gold not-italic">Style Alchemist</span>
          </h2>
          <div className="w-16 h-[1px] bg-brand-accent mx-auto mb-5" />
          <p className="text-brand-dark/70 text-sm tracking-wide leading-relaxed font-light">
            Skip generic advice. Fill out your elegant profile below to consult Monsieur L'Or, our virtual Art Director, and receive a customized beauty routine.
          </p>
        </div>

        {/* Core Consultation Area */}
        <div className="bg-white border border-brand-accent/25 rounded-none shadow-sm overflow-hidden min-h-[500px] flex flex-col relative">
          
          {/* Top Status Bar */}
          <div className="bg-brand-dark px-8 py-5 border-b border-brand-accent/20 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-brand-gold bg-white/5 flex items-center justify-center relative">
                <Crown className="w-5 h-5 text-brand-accent" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-brand-dark" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold tracking-wider text-white">Monsieur L'Or</h4>
                <p className="text-[9px] font-sans text-brand-accent uppercase tracking-widest font-semibold">Lead Virtual Art Director</p>
              </div>
            </div>

            {isProfileSubmitted && (
              <button
                onClick={resetConsultation}
                className="text-[10px] font-sans uppercase tracking-widest text-brand-accent hover:text-white flex items-center gap-1.5 transition-colors font-semibold"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset Profile
              </button>
            )}
          </div>

          {/* Profile Form (Not Submitted) */}
          {!isProfileSubmitted ? (
            <form onSubmit={handleStartConsultation} className="p-8 md:p-12 space-y-8 flex-grow">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Guest Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-sans uppercase tracking-[0.15em] font-semibold text-brand-dark/50 block">Your Elegant Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Countess Seraphina"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-brand-accent/20 focus:border-brand-gold focus:bg-white rounded-none px-5 py-3.5 text-sm text-brand-dark outline-none transition-all placeholder:text-brand-dark/30"
                  />
                </div>

                {/* Hair Type */}
                <div className="space-y-2">
                  <label className="text-[10px] font-sans uppercase tracking-[0.15em] font-semibold text-brand-dark/50 block">Hair Texture / Silhouette</label>
                  <select
                    required
                    value={hairType}
                    onChange={(e) => setHairType(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-brand-accent/20 focus:border-brand-gold focus:bg-white rounded-none px-5 py-3.5 text-sm text-brand-dark outline-none transition-all"
                  >
                    <option value="" disabled>Select your texture</option>
                    {hairOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                {/* Hair Base Color */}
                <div className="space-y-2">
                  <label className="text-[10px] font-sans uppercase tracking-[0.15em] font-semibold text-brand-dark/50 block">Current Base Shade</label>
                  <select
                    required
                    value={hairColor}
                    onChange={(e) => setHairColor(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-brand-accent/20 focus:border-brand-gold focus:bg-white rounded-none px-5 py-3.5 text-sm text-brand-dark outline-none transition-all"
                  >
                    <option value="" disabled>Select your tone</option>
                    {colorOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                {/* Styling Target */}
                <div className="space-y-2">
                  <label className="text-[10px] font-sans uppercase tracking-[0.15em] font-semibold text-brand-dark/50 block">Primary Aesthetic Goal</label>
                  <select
                    required
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full bg-[#FAF9F6] border border-[#D4AF37]/20 focus:border-[#C5A059] focus:bg-white rounded-none px-5 py-3.5 text-sm text-[#2D2926] outline-none transition-all"
                  >
                    <option value="" disabled>Select your dream target</option>
                    {goalOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Profile & Connect */}
              <div className="pt-6 border-t border-brand-accent/10 text-center">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-10 py-4 rounded-none bg-brand-gold hover:bg-brand-hover text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 shadow-sm disabled:bg-brand-accent/30 flex items-center justify-center gap-2.5 mx-auto hover:-translate-y-0.5"
                >
                  <Sparkles className="w-4 h-4 text-white animate-pulse" />
                  Initiate private consultation
                </button>
                <span className="text-[10px] font-sans text-brand-dark/40 block mt-3 font-medium">
                  This secure cellular bridge is fully confidential.
                </span>
              </div>
            </form>
          ) : (
            /* Active Chat Space */
            <div className="flex flex-col flex-grow bg-[#FAF9F6]/50 h-[550px] relative">
              
              {/* Chat Log */}
              <div className="flex-grow p-6 md:p-8 overflow-y-auto space-y-6">
                {messages.map((msg, index) => {
                  const isModel = msg.role === 'model';
                  return (
                    <div
                      key={index}
                      className={`flex gap-4 ${isModel ? 'justify-start' : 'justify-end'}`}
                    >
                      {/* Avatar */}
                      {isModel && (
                        <div className="w-8 h-8 rounded-full border border-brand-gold bg-brand-dark flex items-center justify-center text-brand-accent text-[10px] font-bold flex-shrink-0">
                          ML
                        </div>
                      )}

                      {/* Bubble */}
                      <div className={`max-w-[80%] rounded-none px-6 py-4 shadow-sm border ${
                        isModel
                          ? 'bg-white border-brand-accent/20 text-brand-dark'
                          : 'bg-brand-dark border-brand-dark text-white'
                      }`}>
                        {isModel ? (
                          <LuxuryMarkdown text={msg.text} />
                        ) : (
                          <p className="text-sm font-light leading-relaxed tracking-wide">
                            {msg.text.includes('[Guest Profile') ? msg.text.split("Guest's prompt:")[1] || msg.text : msg.text}
                          </p>
                        )}
                        <span className={`text-[8px] font-mono block mt-2 text-right ${
                          isModel ? 'text-brand-dark/40' : 'text-white/45'
                        }`}>
                          {msg.timestamp}
                        </span>
                      </div>

                      {/* User Avatar */}
                      {!isModel && (
                        <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Loading / Writing State */}
                {isLoading && (
                  <div className="flex gap-4 justify-start">
                    <div className="w-8 h-8 rounded-full border border-brand-gold bg-brand-dark flex items-center justify-center text-brand-accent text-[10px] font-bold flex-shrink-0">
                      ML
                    </div>
                    <div className="bg-white border border-brand-accent/20 rounded-none px-6 py-4 shadow-sm max-w-[240px] flex items-center gap-3">
                      <span className="text-brand-dark/60 font-sans text-[10px] uppercase tracking-widest font-semibold">Monsieur L'Or is designing...</span>
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-bounce delay-0" />
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-bounce delay-150" />
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-bounce delay-300" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Error Banner */}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 rounded-none p-4 text-xs font-light tracking-wide flex items-center gap-2 max-w-md mx-auto">
                    <AlertCircle className="w-4.5 h-4.5 text-red-500 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Message Input Form */}
              <form onSubmit={handleSendMessage} className="p-4 md:p-6 bg-white border-t border-brand-accent/15 flex gap-3">
                <input
                  type="text"
                  disabled={isLoading}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask Monsieur L'Or about cut adaptations, colors, or cosmetics..."
                  className="flex-grow bg-[#FAF9F6] border border-brand-accent/20 focus:border-brand-gold focus:bg-white rounded-none px-5 py-3 text-sm text-brand-dark outline-none transition-all placeholder:text-brand-dark/30"
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputMessage.trim()}
                  className="bg-brand-gold hover:bg-brand-hover text-white disabled:bg-brand-accent/30 disabled:text-white/50 px-5 py-3 rounded-none transition-all shadow-sm flex-shrink-0 font-sans text-xs uppercase tracking-widest font-semibold"
                  title="Send Message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
