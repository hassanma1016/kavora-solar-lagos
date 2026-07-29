import React, { useState } from 'react';
import { 
  Sun, 
  Cpu, 
  BatteryCharging, 
  ShieldCheck, 
  Home, 
  Zap, 
  PhoneCall, 
  CheckCircle2, 
  ArrowRight,
  Info,
  X,
  ChevronDown,
  Layers
} from 'lucide-react';

export default function MasterSystemDiagram({ onOpenAuditModal }) {
  const [selectedNode, setSelectedNode] = useState('inverter'); // 'pv' | 'inverter' | 'battery' | 'protection' | 'building'
  const [selectedBrandOption, setSelectedBrandOption] = useState('lead'); // 'lead' | 'backup'
  const [simScenario, setSimScenario] = useState('solar_charging'); // 'solar_charging' | 'grid_outage' | 'night_battery'

  // System node educational dataset
  const NODES_DATA = {
    pv: {
      id: 'pv',
      number: '01',
      title: 'Solar PV Panel Array',
      tagline: 'Captures photons & converts sunlight to clean DC power',
      color: '#F5B82E',
      svgX: 110,
      svgY: 200,
      leadBrand: { name: 'JinkoSolar 590W TOPCon', efficiency: '22.8%', warranty: '30-Yr Output Guarantee' },
      backupBrand: { name: 'LONGi Hi-MO 6 Premium', efficiency: '22.5%', warranty: '25-Yr Output Guarantee' },
      lagosProblem: 'Lagos grid fails 8-16 hrs daily, forcing reliance on expensive diesel generators.',
      kavoraSolution: 'Tier-1 N-Type TOPCon panels with anti-salt mist coating for Lagos coast. High temperature tolerance ensures max power during hot afternoon sun.',
      knowledgeHighlights: [
        'Generates 28-36 kWh of free electricity every sunny day',
        'Bifacial rear glass gain captures up to 15% extra reflected light',
        'Heavy aluminum mounting rails tested against Lagos storms'
      ]
    },
    inverter: {
      id: 'inverter',
      number: '02',
      title: 'Smart Hybrid Inverter',
      tagline: 'System Brain: Blends Solar, Battery, Grid & Generator',
      color: '#06B6D4',
      svgX: 370,
      svgY: 200,
      leadBrand: { name: 'Deye Smart Hybrid (5kW - 20kW)', efficiency: '98.2%', warranty: '5-Yr Full Warranty' },
      backupBrand: { name: 'Growatt SPH Series Hybrid', efficiency: '97.8%', warranty: '5-Yr Full Warranty' },
      lagosProblem: 'Sudden grid blackouts reset TVs, computers, Wi-Fi routers, and damage sensitive AC compressors.',
      kavoraSolution: 'Pure sine wave inverter with 0ms (UPS-class) transfer time. When public power cuts out, your lights and inverter ACs keep running with zero flicker.',
      knowledgeHighlights: [
        'Dual MPPT high-efficiency solar tracking circuits',
        'Dry contact signal for automated generator auto-start/stop',
        'Pure sine wave output identical to smooth utility grid'
      ]
    },
    battery: {
      id: 'battery',
      number: '03',
      title: 'LFP Lithium Energy Bank',
      tagline: 'Stores daytime solar energy to power your night in total silence',
      color: '#10B981',
      svgX: 470,
      svgY: 340,
      leadBrand: { name: 'Pylontech LFP 51.2V Modular', cycles: '6,000+ Cycles', lifespan: '15+ Years' },
      backupBrand: { name: 'Dyness Wall-Mount LFP Stack', cycles: '6,000+ Cycles', lifespan: '15+ Years' },
      lagosProblem: 'Old tubular/gel batteries die after 1-2 years and cannot start high-surge loads like AC pumps.',
      kavoraSolution: 'Cobalt-free LFP chemistry engineered for 15+ years. Includes a Smart BMS that balances every cell, allowing you to run Inverter ACs all night in total silence.',
      knowledgeHighlights: [
        '95% Usable Depth of Discharge (DoD) without cell degradation',
        '6,000+ Deep discharge cycles (15+ year operational life)',
        'Built-in BMS protection against overcharging and overheating'
      ]
    },
    protection: {
      id: 'protection',
      number: '04',
      title: 'NEMSA Protection Panel',
      tagline: 'Standardized Distribution Board with Surge Protection Devices',
      color: '#D99B16',
      svgX: 630,
      svgY: 200,
      leadBrand: { name: 'Kavora NEMSA SPD Board', earthing: '< 1.8 Ω Resistance', surge: 'Type 1/2 DC/AC SPDs' },
      backupBrand: { name: 'Schneider Circuit Panel', earthing: '< 2.0 Ω Resistance', surge: 'Type 2 DC/AC SPDs' },
      lagosProblem: 'Lagos grid power surges and lightning spikes destroy unprotected solar inverters and appliances.',
      kavoraSolution: 'Enclosed flame-retardant panel with Type 2 Surge Protection Devices (SPDs), DC rotary isolators, and NEMSA-certified grounding rods.',
      knowledgeHighlights: [
        'Certified earthing system (< 1.8 Ohms earth resistance)',
        'Type 1/2 Surge Arrestors protect against high voltage spikes',
        'Schneider Electric MCB & RCD circuit breakers'
      ]
    },
    building: {
      id: 'building',
      number: '05',
      title: 'Your Powered Property',
      tagline: '24/7 Silent Power for Inverter ACs, Lights, TV & CCTV',
      color: '#0B1736',
      svgX: 830,
      svgY: 200,
      leadBrand: { name: 'Lagos Residence / SME Office', uptime: '100% Autonomy', fuelSaved: '> 85% Saved' },
      backupBrand: { name: 'Clinic / Pharmacy / Studio', uptime: '100% Autonomy', fuelSaved: '> 85% Saved' },
      lagosProblem: 'Noisy generators, heavy fuel expenses, fumes, and dark night outages.',
      kavoraSolution: 'Power your Inverter ACs, water pumps, refrigerators, TVs, and security systems 24/7 with total silence and 85%+ fuel savings.',
      knowledgeHighlights: [
        'Powers 1.5HP / 2.0HP Inverter ACs smoothly through blackouts',
        'Zero generator noise or fumes — total peace of mind',
        'Saves NGN 400,000+ monthly on diesel fuel and generator oil'
      ]
    }
  };

  const activeNode = NODES_DATA[selectedNode] || NODES_DATA.inverter;
  const brand = selectedBrandOption === 'lead' ? activeNode.leadBrand : activeNode.backupBrand;

  return (
    <section id="system-builder" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-amber-700 text-xs font-bold tracking-wide mb-3 shadow-sm">
            <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            Interactive Hardware Knowledge Engine
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
            Explore Your Complete Solar Power System
          </h2>
          <p className="text-slate-600 mt-2 text-base">
            Click any component directly on the architectural diagram to see how energy flows and why Kavora engineers every part for Lagos grid reliability.
          </p>
        </div>

        {/* ONE UNIFIED MASTER CARD CONTAINER */}
        <div className="clean-card bg-white border-slate-200 shadow-xl overflow-hidden">
          
          {/* Top Control Bar (Outage Simulation) */}
          <div className="p-4 sm:p-5 bg-slate-100/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-extrabold uppercase text-navy-900 tracking-wider">
                Live System Flow: <span className="text-amber-700">{simScenario === 'solar_charging' ? '☀️ Daytime Solar Generation' : simScenario === 'grid_outage' ? '⚡ Lagos Grid Outage (0ms Failover)' : '🌙 Night Battery Discharge'}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase mr-1 hidden sm:inline">Simulate Outage:</span>
              <button
                onClick={() => setSimScenario('solar_charging')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  simScenario === 'solar_charging'
                    ? 'bg-amber-500 text-navy-900 shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                ☀️ Peak Sun
              </button>
              <button
                onClick={() => setSimScenario('grid_outage')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  simScenario === 'grid_outage'
                    ? 'bg-cyan-700 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                ⚡ Grid Cut
              </button>
              <button
                onClick={() => setSimScenario('night_battery')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  simScenario === 'night_battery'
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                🌙 Night AC
              </button>
            </div>
          </div>

          {/* HIGH-PRECISION UNIFIED SVG SCHEMATIC CANVAS */}
          <div className="p-4 sm:p-6 bg-slate-50 relative border-b border-slate-200">
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 980 430" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full min-w-[780px] h-auto">
                <defs>
                  <filter id="nodeGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <style>{`
                    @keyframes flowDash {
                      to { stroke-dashoffset: -32; }
                    }
                    .animated-flow {
                      stroke-dasharray: 8, 8;
                      animation: flowDash 1.2s linear infinite;
                    }
                  `}</style>
                </defs>

                {/* Background Blueprint Grid */}
                <rect width="980" height="430" fill="#F8FAFC" rx="12" stroke="#E2E8F0" strokeWidth="2" />
                <path d="M0 70H980 M0 140H980 M0 210H980 M0 280H980 M0 350H980" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M140 0V430 M280 0V430 M420 0V430 M560 0V430 M700 0V430 M840 0V430" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />

                {/* CONNECTING FLOW PIPELINES */}
                <path d="M 185 200 H 300" stroke={simScenario === 'night_battery' ? '#CBD5E1' : '#F5B82E'} strokeWidth="5" className={simScenario !== 'night_battery' ? 'animated-flow' : ''} />
                <path d="M 370 260 V 340 H 410" stroke="#10B981" strokeWidth="5" className="animated-flow" />
                <path d="M 440 200 H 560" stroke="#0B1736" strokeWidth="5" />
                <path d="M 680 200 H 760" stroke="#06B6D4" strokeWidth="5" className="animated-flow" />

                {/* Dynamic Pointer Leader Line Connecting Selected Node to Knowledge Panel */}
                <path 
                  d={`M ${activeNode.svgX} ${activeNode.svgY} V 415`} 
                  stroke={activeNode.color} 
                  strokeWidth="3" 
                  strokeDasharray="4 4" 
                  className="animate-pulse"
                />

                {/* NODE 01: ACCURATE SOLAR PV PANELS */}
                <g onClick={() => setSelectedNode('pv')} className="cursor-pointer group">
                  <rect 
                    x="35" y="115" width="150" height="170" rx="14" 
                    fill={selectedNode === 'pv' ? '#0B1736' : '#FFFFFF'} 
                    stroke={selectedNode === 'pv' ? '#F5B82E' : '#CBD5E1'} 
                    strokeWidth={selectedNode === 'pv' ? '3.5' : '2'}
                    filter={selectedNode === 'pv' ? 'url(#nodeGlow)' : ''}
                    className="transition-all"
                  />
                  {/* Sun Icon */}
                  <circle cx="110" cy="70" r="16" fill="#F5B82E" />
                  <path d="M110 46 V38 M110 102 V94 M76 70 H68 M152 70 H144" stroke="#D99B16" strokeWidth="2.5" strokeLinecap="round" />
                  
                  {/* High Accuracy Bifacial PV Modules */}
                  <rect x="50" y="135" width="55" height="75" rx="3" fill="#0B1736" stroke="#F5B82E" strokeWidth="1.5" />
                  <line x1="50" y1="160" x2="105" y2="160" stroke="#008B9B" strokeWidth="1" />
                  <line x1="50" y1="185" x2="105" y2="185" stroke="#008B9B" strokeWidth="1" />
                  <line x1="77" y1="135" x2="77" y2="210" stroke="#008B9B" strokeWidth="1" />

                  <rect x="115" y="135" width="55" height="75" rx="3" fill="#0B1736" stroke="#008B9B" strokeWidth="1.5" />
                  <line x1="115" y1="160" x2="170" y2="160" stroke="#F5B82E" strokeWidth="1" />
                  <line x1="115" y1="185" x2="170" y2="185" stroke="#F5B82E" strokeWidth="1" />
                  <line x1="142" y1="135" x2="142" y2="210" stroke="#F5B82E" strokeWidth="1" />

                  <rect x="48" y="222" width="124" height="22" rx="6" fill={selectedNode === 'pv' ? '#F5B82E' : '#FEF3C7'} />
                  <text x="110" y="237" textAnchor="middle" fill="#0B1736" fontSize="10" fontFamily="Outfit" fontWeight="bold">5.8 kW Solar Yield</text>

                  <text x="110" y="266" textAnchor="middle" fill={selectedNode === 'pv' ? '#FFFFFF' : '#0B1736'} fontSize="12" fontFamily="Outfit" fontWeight="bold">01. Solar Panels</text>
                </g>

                {/* NODE 02: HIGH-ACCURACY HYBRID INVERTER (BRAIN) */}
                <g onClick={() => setSelectedNode('inverter')} className="cursor-pointer group">
                  <rect 
                    x="300" y="115" width="140" height="170" rx="14" 
                    fill={selectedNode === 'inverter' ? '#0B1736' : '#FFFFFF'} 
                    stroke={selectedNode === 'inverter' ? '#06B6D4' : '#CBD5E1'} 
                    strokeWidth={selectedNode === 'inverter' ? '3.5' : '2'}
                    filter={selectedNode === 'inverter' ? 'url(#nodeGlow)' : ''}
                    className="transition-all"
                  />

                  {/* Real Display Screen */}
                  <rect x="318" y="135" width="104" height="52" rx="6" fill="#070E22" stroke="#1E293B" />
                  <text x="328" y="156" fill="#4CE3F7" fontSize="10" fontFamily="monospace" fontWeight="bold">SOLAR: 5.8kW</text>
                  <text x="328" y="173" fill="#F5B82E" fontSize="10" fontFamily="monospace" fontWeight="bold">UPS: 0ms FAILOVER</text>
                  <circle cx="410" cy="153" r="4" fill="#10B981" className="animate-pulse" />

                  {/* Pure Sine Wave Graphic */}
                  <circle cx="370" cy="212" r="14" fill="#06B6D4" opacity="0.15" />
                  <path d="M360 212 Q365 202 370 212 T380 212" stroke="#06B6D4" strokeWidth="2.5" fill="none" />

                  <rect x="315" y="237" width="110" height="20" rx="5" fill={selectedNode === 'inverter' ? '#06B6D4' : '#E0F2FE'} />
                  <text x="370" y="251" textAnchor="middle" fill={selectedNode === 'inverter' ? '#FFFFFF' : '#0369A1'} fontSize="9" fontFamily="Outfit" fontWeight="bold">Smart Dual MPPT</text>

                  <text x="370" y="274" textAnchor="middle" fill={selectedNode === 'inverter' ? '#FFFFFF' : '#0B1736'} fontSize="12" fontFamily="Outfit" fontWeight="bold">02. Hybrid Inverter</text>
                </g>

                {/* NODE 03: RACK-MOUNTED LFP BATTERY WALL */}
                <g onClick={() => setSelectedNode('battery')} className="cursor-pointer group">
                  <rect 
                    x="410" y="295" width="140" height="120" rx="14" 
                    fill={selectedNode === 'battery' ? '#0B1736' : '#FFFFFF'} 
                    stroke={selectedNode === 'battery' ? '#10B981' : '#CBD5E1'} 
                    strokeWidth={selectedNode === 'battery' ? '3.5' : '2'}
                    filter={selectedNode === 'battery' ? 'url(#nodeGlow)' : ''}
                    className="transition-all"
                  />

                  {/* Battery Module 1 */}
                  <rect x="428" y="312" width="104" height="22" rx="4" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" />
                  <circle cx="442" cy="323" r="3" fill="#10B981" />
                  <rect x="452" y="320" width="40" height="6" rx="3" fill="#10B981" />

                  {/* Battery Module 2 */}
                  <rect x="428" y="340" width="104" height="22" rx="4" fill="#1E293B" stroke="#F5B82E" strokeWidth="1.5" />
                  <circle cx="442" cy="351" r="3" fill="#F5B82E" />
                  <rect x="452" y="348" width="40" height="6" rx="3" fill="#F5B82E" />

                  <rect x="425" y="370" width="110" height="18" rx="4" fill={selectedNode === 'battery' ? '#10B981' : '#D1FAE5'} />
                  <text x="480" y="383" textAnchor="middle" fill={selectedNode === 'battery' ? '#FFFFFF' : '#065F46'} fontSize="9" fontFamily="Outfit" fontWeight="bold">98% Charge (51.2V LFP)</text>

                  <text x="480" y="404" textAnchor="middle" fill={selectedNode === 'battery' ? '#FFFFFF' : '#0B1736'} fontSize="11" fontFamily="Outfit" fontWeight="bold">03. LFP Battery</text>
                </g>

                {/* NODE 04: ACCURATE NEMSA PROTECTION PANEL */}
                <g onClick={() => setSelectedNode('protection')} className="cursor-pointer group">
                  <rect 
                    x="560" y="115" width="120" height="170" rx="14" 
                    fill={selectedNode === 'protection' ? '#0B1736' : '#FFFFFF'} 
                    stroke={selectedNode === 'protection' ? '#D99B16' : '#CBD5E1'} 
                    strokeWidth={selectedNode === 'protection' ? '3.5' : '2'}
                    filter={selectedNode === 'protection' ? 'url(#nodeGlow)' : ''}
                    className="transition-all"
                  />

                  {/* Breakers & SPDs Graphics */}
                  <rect x="580" y="138" width="80" height="32" rx="4" fill="#1E293B" stroke="#D99B16" />
                  <rect x="590" y="145" width="12" height="18" fill="#D99B16" />
                  <rect x="610" y="145" width="12" height="18" fill="#D99B16" />
                  <rect x="630" y="145" width="12" height="18" fill="#D99B16" />

                  <rect x="580" y="180" width="80" height="25" rx="4" fill="#1E293B" stroke="#008B9B" />
                  <text x="620" y="196" textAnchor="middle" fill="#4CE3F7" fontSize="8" fontFamily="monospace">DC SPD TYPE 2</text>

                  <rect x="575" y="222" width="90" height="20" rx="5" fill={selectedNode === 'protection' ? '#D99B16' : '#FEF3C7'} />
                  <text x="620" y="235" textAnchor="middle" fill="#0B1736" fontSize="9" fontFamily="Outfit" fontWeight="bold">&lt; 1.8 Ω Ground Spike</text>

                  <text x="620" y="266" textAnchor="middle" fill={selectedNode === 'protection' ? '#FFFFFF' : '#0B1736'} fontSize="12" fontFamily="Outfit" fontWeight="bold">04. Safety Panel</text>
                </g>

                {/* NODE 05: POWERED LAGOS PROPERTY */}
                <g onClick={() => setSelectedNode('building')} className="cursor-pointer group">
                  <rect 
                    x="760" y="115" width="140" height="170" rx="14" 
                    fill={selectedNode === 'building' ? '#0B1736' : '#FFFFFF'} 
                    stroke={selectedNode === 'building' ? '#0B1736' : '#CBD5E1'} 
                    strokeWidth={selectedNode === 'building' ? '3.5' : '2'}
                    filter={selectedNode === 'building' ? 'url(#nodeGlow)' : ''}
                    className="transition-all"
                  />

                  {/* Villa Vector Graphic */}
                  <polygon points="830,135 780,170 880,170" fill="#0B1736" />
                  <rect x="790" y="170" width="80" height="45" fill="#1E293B" rx="4" />
                  <rect x="815" y="195" width="16" height="20" fill="#F5B82E" opacity="0.8" />
                  <rect x="845" y="195" width="16" height="20" fill="#F5B82E" opacity="0.8" />

                  <rect x="775" y="222" width="110" height="22" rx="5" fill={selectedNode === 'building' ? '#F5B82E' : '#E2E8F0'} />
                  <text x="830" y="237" textAnchor="middle" fill="#0B1736" fontSize="10" fontFamily="Outfit" fontWeight="bold">3.4 kW (2x ACs On)</text>

                  <text x="830" y="266" textAnchor="middle" fill={selectedNode === 'building' ? '#FFFFFF' : '#0B1736'} fontSize="12" fontFamily="Outfit" fontWeight="bold">05. Building</text>
                </g>

              </svg>
            </div>

            {/* Quick Interactive Node Selector Pills */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
              <span className="text-[11px] font-bold text-slate-500 uppercase">Click Any Component Above:</span>
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(NODES_DATA).map((key) => {
                  const item = NODES_DATA[key];
                  const isCurrent = selectedNode === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedNode(key)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all border ${
                        isCurrent
                          ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {item.number}. {item.title.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* INTEGRATED KNOWLEDGE & SPECS DRAWER (Inside the Same Unified Card Container) */}
          <div className="p-6 sm:p-8 bg-white transition-all duration-300">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Educational Solution & Knowledge (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-navy-900 text-gold-400">
                    Node {activeNode.number} Inspection
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Standard: Verified Tier-1
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900">
                    {activeNode.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-600 mt-1">
                    {activeNode.tagline}
                  </p>
                </div>

                {/* Problem vs Solution Callout Box */}
                <div className="space-y-3 pt-1">
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-950">
                    <strong className="text-red-700 block mb-0.5 font-extrabold text-sm">The Lagos Grid Problem:</strong>
                    {activeNode.lagosProblem}
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed">
                    <strong className="text-navy-900 block mb-0.5 font-extrabold text-sm">The Kavora Solution:</strong>
                    {activeNode.kavoraSolution}
                  </div>
                </div>

                {/* Knowledge Bullet Checklist */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">Key Engineering Benefits:</h4>
                  <div className="space-y-2">
                    {activeNode.knowledgeHighlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Brand Selector & Direct Call Action (5 cols) */}
              <div className="lg:col-span-5 dark-card p-6 sm:p-7 border-slate-800 space-y-5 bg-navy-900">
                
                <div>
                  <div className="text-xs uppercase font-extrabold text-amber-400 mb-1">Brand Choice Engine</div>
                  <h4 className="text-lg font-extrabold text-white">Compare Tier-1 Manufacturers:</h4>
                </div>

                {/* Brand Selector Toggle */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-navy-950 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setSelectedBrandOption('lead')}
                    className={`py-2.5 rounded-lg text-xs font-extrabold transition-all ${
                      selectedBrandOption === 'lead'
                        ? 'bg-amber-500 text-navy-900 shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Lead Partner
                  </button>
                  <button
                    onClick={() => setSelectedBrandOption('backup')}
                    className={`py-2.5 rounded-lg text-xs font-extrabold transition-all ${
                      selectedBrandOption === 'backup'
                        ? 'bg-cyan-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Qualified Backup
                  </button>
                </div>

                {/* Brand Details Card */}
                <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-2 text-xs">
                  <div className="font-extrabold text-white text-sm">{brand.name}</div>
                  {brand.efficiency && <div className="text-slate-300">Efficiency Rating: <strong className="text-amber-400">{brand.efficiency}</strong></div>}
                  {brand.warranty && <div className="text-slate-300">Warranty SLA: <strong className="text-cyan-400">{brand.warranty}</strong></div>}
                  {brand.cycles && <div className="text-slate-300">Cycle Rating: <strong className="text-amber-400">{brand.cycles}</strong></div>}
                  {brand.lifespan && <div className="text-slate-300">Expected Life: <strong className="text-cyan-400">{brand.lifespan}</strong></div>}
                  {brand.earthing && <div className="text-slate-300">Earth Resistance: <strong className="text-amber-400">{brand.earthing}</strong></div>}
                  {brand.surge && <div className="text-slate-300">Surge Arrestor: <strong className="text-cyan-400">{brand.surge}</strong></div>}
                </div>

                {/* Direct Action Buttons */}
                <div className="space-y-2.5 pt-2">
                  <a
                    href="tel:+234800528672"
                    className="gold-btn w-full py-3.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow"
                  >
                    <PhoneCall className="w-4 h-4 fill-navy-900" />
                    <span>Call Engineer About This Node (0800 528672)</span>
                  </a>

                  <button
                    onClick={onOpenAuditModal}
                    className="cyan-btn w-full py-3.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow"
                  >
                    <span>Build Solution With Selected Hardware</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
