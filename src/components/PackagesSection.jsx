import React from 'react';
import { PACKAGES } from '../data/solarData';
import { ArrowRight, PhoneCall } from 'lucide-react';

export default function PackagesSection({ onSelectPackage, onOpenAuditModal }) {
  const displayPackages = PACKAGES.slice(0, 3);

  return (
    <section id="packages" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
            Standard Lagos Engineered Packages
          </h2>
          <p className="text-slate-600 mt-2 text-sm">
            Complete turnkey systems. Every package includes top-tier hardware, surge protection board, mounting rails, professional installation, and written 2-year warranty SLA.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {displayPackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`clean-card p-7 flex flex-col justify-between relative ${
                pkg.popular ? 'border-amber-500 ring-2 ring-amber-500/40 scale-105 shadow-md bg-white' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-navy-900 font-extrabold text-[10px] uppercase tracking-widest px-3.5 py-1 rounded-full shadow">
                  Most Popular in Lagos
                </div>
              )}

              <div>
                <h3 className="text-xl font-extrabold text-navy-900">{pkg.name}</h3>
                <p className="text-xs text-slate-500 mt-1 min-h-[32px]">{pkg.tagline}</p>

                <div className="my-6 pb-4 border-b border-slate-200">
                  <div className="text-3xl font-extrabold text-navy-900 font-display">
                    {pkg.priceFormatted}
                  </div>
                  <div className="text-xs text-cyan-700 mt-1 font-bold">
                    Autonomy: {pkg.typicalBackupHours} Backup
                  </div>
                </div>

                <div className="space-y-3 mb-6 text-xs text-slate-700">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-navy-900 block">Inverter:</strong>
                    <span className="text-slate-600">{pkg.inverterRating}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-navy-900 block">Battery:</strong>
                    <span className="text-slate-600">{pkg.batteryStorage}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <strong className="text-navy-900 block">Solar PV:</strong>
                    <span className="text-slate-600">{pkg.solarCapacity}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    onSelectPackage(pkg);
                    onOpenAuditModal();
                  }}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 ${
                    pkg.popular ? 'gold-btn' : 'navy-btn'
                  }`}
                >
                  <span>Select & Request Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:+234800528672"
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-bold flex items-center justify-center gap-1.5 border border-slate-300"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-amber-600" />
                  <span>Call Desk About Package</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
