import React from 'react';
import { ArrowRight, PhoneCall, Check, Zap } from 'lucide-react';
import { PRESET_PROFILES } from '../data/solarData';

export default function HeroCinematic({ onSelectPreset, onOpenAuditModal, scrollToSection }) {
  return (
    <section id="hero" className="relative min-h-[85vh] pt-32 pb-20 flex items-center bg-slate-50 overflow-hidden">
      
      {/* Background Soft Vector Accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-sky-200/50 rounded-full blur-3xl opacity-70" />
        <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-amber-100/60 rounded-full blur-3xl opacity-60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Simple Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-amber-700 text-xs font-bold tracking-wide mb-6 shadow-sm">
          <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          End-to-End Solar Consulting in Lagos
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold text-navy-900 tracking-tight leading-[1.15] max-w-4xl mx-auto">
          The Simple, Reliable Way To Power Your Home & Business In Lagos.
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mt-6 font-normal leading-relaxed">
          Zero guesswork. No generator noise. We calculate your exact appliance load and build a tailored solar & battery solution backed by a written 2-year service guarantee.
        </p>

        {/* Primary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <button
            onClick={() => scrollToSection('load-profiler')}
            className="gold-btn px-8 py-4 rounded-xl text-base font-bold flex items-center justify-center gap-2 shadow-md w-full sm:w-auto"
          >
            <span>Size My Solar System</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <a
            href="tel:+234800528672"
            className="navy-btn px-8 py-4 rounded-xl text-base font-bold flex items-center justify-center gap-2 shadow-md w-full sm:w-auto"
          >
            <PhoneCall className="w-5 h-5 fill-amber-500 text-amber-500" />
            <span>Call 0800 528672</span>
          </a>
        </div>

        {/* Simple 3-Step Quick Presets */}
        <div className="mt-16 pt-10 border-t border-slate-200">
          <div className="text-xs uppercase font-extrabold tracking-wider text-slate-500 mb-4">
            Select Your Building Type For An Instant Sizing:
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {PRESET_PROFILES.map((preset) => (
              <button
                key={preset.id}
                onClick={() => {
                  onSelectPreset(preset.id);
                  scrollToSection('load-profiler');
                }}
                className="clean-card p-4 text-left hover:border-amber-500 transition-all group"
              >
                <div className="font-bold text-sm text-navy-900 group-hover:text-amber-700 truncate">
                  {preset.title.split(' / ')[0]}
                </div>
                <div className="text-[11px] text-slate-500 truncate mt-1">
                  {preset.subtitle.split(' + ')[0]}
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
