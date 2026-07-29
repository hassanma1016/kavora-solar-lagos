import React from 'react';
import { CASE_STUDIES } from '../data/solarData';
import { MapPin, PhoneCall } from 'lucide-react';

export default function LagosProofShowcase() {
  return (
    <section id="lagos-proof" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
            Lagos Installations & Case Studies
          </h2>
          <p className="text-slate-600 mt-2 text-sm">
            Proven performance across Lekki, Ikeja GRA, and Magodo.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => (
            <div key={study.id} className="clean-card p-6 flex flex-col justify-between border-slate-200 bg-slate-50/50">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-amber-700 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/30 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {study.location}
                  </span>
                  <span className="text-[11px] text-cyan-800 font-bold">{study.solution.split(' (')[0]}</span>
                </div>

                <h3 className="text-lg font-bold text-navy-900 mb-2">{study.property}</h3>

                <div className="space-y-2 text-xs my-4">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-medium">
                    <strong className="text-cyan-800 block mb-0.5 font-bold">Outcome:</strong>
                    {study.resultState}
                  </div>
                </div>

                <p className="text-xs italic text-slate-600 border-t border-slate-200 pt-3">
                  "{study.quote}"
                </p>
                <div className="text-[11px] text-slate-500 font-semibold mt-1">— {study.client}</div>
              </div>

              <div className="pt-5">
                <a
                  href="tel:+234800528672"
                  className="w-full py-2.5 rounded-xl bg-navy-900 hover:bg-amber-500 hover:text-navy-900 text-xs font-bold text-white transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-amber-500" />
                  <span>Call Desk For Reference Sites</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
