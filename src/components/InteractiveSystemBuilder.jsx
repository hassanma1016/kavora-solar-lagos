import React, { useState } from 'react';
import { SolarPvSchematic, InverterSchematic, LfpBatterySchematic } from './SvgSchematics';
import { Sun, Cpu, BatteryCharging, CheckCircle2, PhoneCall } from 'lucide-react';

export default function InteractiveSystemBuilder({ onOpenAuditModal }) {
  const [activeTab, setActiveTab] = useState('pv');

  return (
    <section id="system-builder" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
            How The Solar System Works
          </h2>
          <p className="text-slate-600 mt-2 text-sm">
            Simple 3-stage power flow designed for safety, zero noise, and long battery life.
          </p>
        </div>

        {/* 3 Main Tabs */}
        <div className="flex justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveTab('pv')}
            className={`px-5 py-3 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
              activeTab === 'pv'
                ? 'bg-amber-500 text-navy-900 border-amber-500 shadow'
                : 'bg-white text-slate-600 border-slate-300 hover:text-navy-900'
            }`}
          >
            <Sun className="w-4 h-4" />
            <span>1. Solar Panels (PV)</span>
          </button>

          <button
            onClick={() => setActiveTab('inverter')}
            className={`px-5 py-3 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
              activeTab === 'inverter'
                ? 'bg-cyan-700 text-white border-cyan-700 shadow'
                : 'bg-white text-slate-600 border-slate-300 hover:text-navy-900'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>2. Hybrid Inverter</span>
          </button>

          <button
            onClick={() => setActiveTab('battery')}
            className={`px-5 py-3 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
              activeTab === 'battery'
                ? 'bg-amber-500 text-navy-900 border-amber-500 shadow'
                : 'bg-white text-slate-600 border-slate-300 hover:text-navy-900'
            }`}
          >
            <BatteryCharging className="w-4 h-4" />
            <span>3. Lithium Battery</span>
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="clean-card p-6 sm:p-8 max-w-4xl mx-auto border-slate-200">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* SVG Schematic */}
            <div className="lg:col-span-7 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
              {activeTab === 'pv' && <SolarPvSchematic className="w-full h-72 sm:h-80" />}
              {activeTab === 'inverter' && <InverterSchematic className="w-full h-72 sm:h-80" />}
              {activeTab === 'battery' && <LfpBatterySchematic className="w-full h-72 sm:h-80" />}
            </div>

            {/* Info */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-xs uppercase font-extrabold text-amber-600">
                  {activeTab === 'pv' ? 'Stage 1' : activeTab === 'inverter' ? 'Stage 2' : 'Stage 3'}
                </span>
                <h3 className="text-2xl font-extrabold text-navy-900 mt-0.5">
                  {activeTab === 'pv' && 'Solar Panel Generation'}
                  {activeTab === 'inverter' && 'Pure Sine Wave Conversion'}
                  {activeTab === 'battery' && 'LFP Lithium Energy Storage'}
                </h3>
              </div>

              <div className="space-y-2 text-xs text-slate-600 font-medium">
                {activeTab === 'pv' && (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Tier-1 N-Type TOPCon 590W Modules</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-700 shrink-0" />
                      <span>22.8% efficiency with anti-salt mist coating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>30-year linear performance warranty</span>
                    </div>
                  </>
                )}

                {activeTab === 'inverter' && (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-700 shrink-0" />
                      <span>0ms Failover (Zero power cut delay)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Smart Dual MPPT solar tracking</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-700 shrink-0" />
                      <span>Generator auto-start interface</span>
                    </div>
                  </>
                )}

                {activeTab === 'battery' && (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>6,000+ Cycles (15+ year operational lifespan)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-700 shrink-0" />
                      <span>Safe cobalt-free LiFePO4 chemistry</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Integrated Smart BMS cell balancing</span>
                    </div>
                  </>
                )}
              </div>

              <div className="pt-2">
                <a
                  href="tel:+234800528672"
                  className="navy-btn w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow"
                >
                  <PhoneCall className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>Call Engineer About System Hardware</span>
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
