import React, { useState, useEffect } from 'react';
import { PhoneCall, Menu, X, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenAuditModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${scrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-sm border-b border-slate-200' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div onClick={() => scrollTo('hero')} className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-navy-800 text-gold-500 font-extrabold flex items-center justify-center text-xl font-display shadow">
              K
            </div>
            <div>
              <span className="font-display font-extrabold text-xl text-navy-900 tracking-tight">KAVORA</span>
              <span className="text-xs font-bold text-amber-600 ml-1.5 uppercase">ENERGY</span>
            </div>
          </div>

          {/* Simple Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <button onClick={() => scrollTo('load-profiler')} className="hover:text-amber-600 transition-colors">
              Solar Sizing
            </button>
            <button onClick={() => scrollTo('system-builder')} className="hover:text-cyan-700 transition-colors">
              Hardware Schematics
            </button>
            <button onClick={() => scrollTo('packages')} className="hover:text-amber-600 transition-colors">
              Packages
            </button>
            <button onClick={() => scrollTo('savings-calculator')} className="hover:text-cyan-700 transition-colors">
              Fuel ROI
            </button>
          </nav>

          {/* Clean Primary Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:+234800528672"
              className="flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-300 text-navy-900 hover:bg-navy-900 hover:text-white transition-all"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-600" />
              <span>0800 528672</span>
            </a>

            <button
              onClick={onOpenAuditModal}
              className="gold-btn text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get Free Quote</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-navy-900"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-5 mt-2 space-y-4 shadow-xl">
          <button onClick={() => scrollTo('load-profiler')} className="block w-full text-left text-slate-800 font-semibold py-1">
            Solar Sizing
          </button>
          <button onClick={() => scrollTo('system-builder')} className="block w-full text-left text-slate-800 font-semibold py-1">
            Hardware Schematics
          </button>
          <button onClick={() => scrollTo('packages')} className="block w-full text-left text-slate-800 font-semibold py-1">
            Packages
          </button>
          <button onClick={() => scrollTo('savings-calculator')} className="block w-full text-left text-slate-800 font-semibold py-1">
            Fuel ROI
          </button>

          <a
            href="tel:+234800528672"
            className="w-full py-3 rounded-xl bg-navy-900 text-gold-400 font-bold text-center block"
          >
            Call Lagos Desk (0800 528672)
          </a>
        </div>
      )}
    </header>
  );
}
