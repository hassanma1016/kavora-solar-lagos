import React from 'react';
import { ShieldCheck, MapPin, Phone, Mail, Award } from 'lucide-react';

export default function Footer({ onOpenAuditModal, scrollToSection }) {
  return (
    <footer className="bg-navy-900 text-slate-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid lg:grid-cols-12 gap-10 pb-12 border-b border-navy-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-500 text-navy-900 font-extrabold flex items-center justify-center text-xl font-display">
                K
              </div>
              <div>
                <span className="font-display font-extrabold text-xl tracking-tight text-white">KAVORA</span>
                <span className="text-xs font-bold text-gold-400 ml-1.5 uppercase">ENERGY</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Nigeria’s premium service-led solar and storage company. We engineer, install, and support turn-key solar solutions for Lagos residences, commercial offices, and clinics.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-navy-800 border border-navy-700 text-xs font-semibold text-gold-400">
                <Award className="w-3.5 h-3.5" />
                NEMSA Certified
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-navy-800 border border-navy-700 text-xs font-semibold text-cyan-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                SONCAP Approved
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Solution Tools</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => scrollToSection('load-profiler')} className="hover:text-gold-400 transition-colors">
                  Appliance Load Sizing
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('system-builder')} className="hover:text-cyan-400 transition-colors">
                  Hardware Schematics
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('savings-calculator')} className="hover:text-gold-400 transition-colors">
                  Generator Fuel ROI
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('packages')} className="hover:text-cyan-400 transition-colors">
                  Standard Lagos Packages
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Lagos Desk & Contact</h4>
            
            <div className="p-4 bg-navy-800 rounded-xl border border-navy-700 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-white font-bold">
                <Phone className="w-4 h-4 text-gold-500" />
                <span>Hotline: 0800 528672 (+234 800 KAVORA)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>audit@kavoraenergy.com</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-gold-500" />
                <span>Admiralty Way, Lekki Phase 1 & Allen Avenue, Ikeja, Lagos</span>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Kavora Energy Limited. All Rights Reserved. Lagos, Nigeria.</p>
          <span>Power, Without Pause.</span>
        </div>

      </div>
    </footer>
  );
}
