import React, { useState, useMemo } from 'react';
import { 
  APPLIANCES, 
  PRESET_PROFILES, 
  PACKAGES 
} from '../data/solarData';
import { 
  Zap, 
  Sun, 
  Cpu, 
  BatteryCharging, 
  ShieldCheck, 
  Home, 
  PhoneCall, 
  Plus, 
  Minus, 
  RotateCcw, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  MapPin,
  Info,
  Shield,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

export default function UnifiedSolarStudio({ onOpenAuditWithConfig, onOpenAuditModal }) {
  const [selectedRegion, setSelectedRegion] = useState('Lekki / Ajah');
  const [selectedPropertyPreset, setSelectedPropertyPreset] = useState('plus_home');
  const [activeNode, setActiveNode] = useState('battery');
  const [activeBrandOption, setActiveBrandOption] = useState('lead');

  const [applianceCounts, setApplianceCounts] = useState(() => {
    const preset = PRESET_PROFILES.find(p => p.id === 'plus_home') || PRESET_PROFILES[1];
    const initial = {};
    APPLIANCES.forEach(app => {
      initial[app.id] = preset.appliances[app.id] || 0;
    });
    return initial;
  });

  const applyPreset = (presetId) => {
    setSelectedPropertyPreset(presetId);
    const preset = PRESET_PROFILES.find(p => p.id === presetId);
    if (!preset) return;
    const next = {};
    APPLIANCES.forEach(app => {
      next[app.id] = preset.appliances[app.id] || 0;
    });
    setApplianceCounts(next);
  };

  const updateCount = (id, delta) => {
    setApplianceCounts(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [id]: next };
    });
  };

  const resetCounts = () => {
    const reset = {};
    APPLIANCES.forEach(app => {
      reset[app.id] = 0;
    });
    setApplianceCounts(reset);
  };

  // Real-Time System Calculations
  const systemMetrics = useMemo(() => {
    let totalWatts = 0;
    let itemsCount = 0;

    APPLIANCES.forEach(app => {
      const count = applianceCounts[app.id] || 0;
      if (count > 0) {
        itemsCount += count;
        totalWatts += app.watts * count;
      }
    });

    const totalKW = (totalWatts / 1000).toFixed(2);
    const requiredPVKW = Math.max(3.6, Math.ceil((totalWatts * 1.35) / 1000 * 10) / 10);
    const panelCount = Math.max(6, Math.ceil((requiredPVKW * 1000) / 590));

    let pkg = PACKAGES[0];
    if (totalWatts > 8000) {
      pkg = PACKAGES[3];
    } else if (totalWatts > 4500) {
      pkg = PACKAGES[2];
    } else if (totalWatts > 2200) {
      pkg = PACKAGES[1];
    }

    const batteryCapacityKWh = pkg.id === 'essential' ? 5.12 
      : pkg.id === 'plus' ? 10.24 
      : pkg.id === 'max' ? 15.36 
      : 30.72;

    const backupHours = totalWatts > 0 
      ? Math.min(24, Math.round((batteryCapacityKWh * 0.85 * 1000) / Math.max(300, totalWatts * 0.6)))
      : 0;

    const monthlyFuelSavingsNGN = Math.round(totalWatts * 45);

    return {
      totalWatts,
      totalKW,
      itemsCount,
      requiredPVKW,
      panelCount,
      pkg,
      batteryCapacityKWh,
      backupHours,
      monthlyFuelSavingsNGN
    };
  }, [applianceCounts]);

  const SYSTEM_KNOWLEDGE = {
    pv: {
      id: 'pv',
      number: '01',
      title: 'Rooftop Solar Panel Array',
      tagline: `${systemMetrics.panelCount}x JinkoSolar 590W N-Type TOPCon Panels (${systemMetrics.requiredPVKW} kWp)`,
      color: '#F5B82E',
      svgX: 120,
      svgY: 200,
      icon: Sun,
      leadBrand: { name: `JinkoSolar 590W TOPCon (${systemMetrics.panelCount} Panels)`, efficiency: '22.8%', warranty: '30-Yr Guarantee' },
      backupBrand: { name: `LONGi Hi-MO 6 Premium (${systemMetrics.panelCount} Panels)`, efficiency: '22.5%', warranty: '25-Yr Guarantee' },
      expertAdvice: `For your load of ${systemMetrics.totalKW} kW, Kavora installs ${systemMetrics.panelCount} TOPCon solar modules. Anti-salt mist coating prevents ocean air corrosion in coastal areas like ${selectedRegion}.`,
      specs: [
        `Generates ~${Math.round(systemMetrics.requiredPVKW * 4.2)} kWh of free daily electricity`,
        'Bifacial rear glass gain captures up to 15% extra reflected light',
        'Heavy-duty storm-resistant aluminum mounting rails'
      ]
    },
    inverter: {
      id: 'inverter',
      number: '02',
      title: 'Smart Hybrid Inverter (System Brain)',
      tagline: `${systemMetrics.pkg.inverterRating.split(' (')[0]} Platform`,
      color: '#06B6D4',
      svgX: 370,
      svgY: 200,
      icon: Cpu,
      leadBrand: { name: 'Deye Smart Hybrid Platform', failover: '0ms (UPS Class)', warranty: '5-Yr Full Warranty' },
      backupBrand: { name: 'Growatt SPH Hybrid Series', failover: '< 4ms (UPS Class)', warranty: '5-Yr Full Warranty' },
      expertAdvice: `When the public grid or generator cuts off in ${selectedRegion}, Kavora's Deye hybrid inverter switches your property to clean solar & battery power in 0 milliseconds—so your TVs, laptops, Wi-Fi, and AC compressors never flicker.`,
      specs: [
        'Pure Sine Wave output safe for sensitive home/office electronics',
        'Dual MPPT high-efficiency solar harvesting circuits',
        'Integrated generator dry-contact auto-start interface'
      ]
    },
    battery: {
      id: 'battery',
      number: '03',
      title: 'LFP Lithium Battery Storage (Iconic Cell)',
      tagline: `${systemMetrics.batteryCapacityKWh} kWh Cobalt-Free LiFePO4 Battery Storage`,
      color: '#10B981',
      svgX: 470,
      svgY: 340,
      icon: BatteryCharging,
      leadBrand: { name: `Pylontech LFP ${systemMetrics.batteryCapacityKWh} kWh Stack`, cycles: '6,000+ Cycles', lifespan: '15+ Years' },
      backupBrand: { name: `Dyness Wall-Mount ${systemMetrics.batteryCapacityKWh} kWh Stack`, cycles: '6,000+ Cycles', lifespan: '15+ Years' },
      expertAdvice: `Sized to provide ~${systemMetrics.backupHours} hours of continuous backup during power cuts. Cobalt-Free Lithium Iron Phosphate (LFP) technology allows you to run Inverter ACs all night in 100% total silence without generator noise or fumes.`,
      specs: [
        '95% Depth of Discharge (DoD) without battery cell degradation',
        '6,000+ Deep discharge cycles (15+ year operational lifespan)',
        'Integrated Smart BMS cell balancing & over-temperature shield'
      ]
    },
    protection: {
      id: 'protection',
      number: '04',
      title: 'NEMSA Safety Breaker Panel',
      tagline: 'Enclosed Surge Protection Board & Certified Earthing',
      color: '#D99B16',
      svgX: 630,
      svgY: 200,
      icon: ShieldCheck,
      leadBrand: { name: 'Kavora NEMSA SPD Board', earthing: '< 1.8 Ω Resistance', surge: 'Type 1/2 DC/AC SPDs' },
      backupBrand: { name: 'Schneider Heavy-Duty Circuit Board', earthing: '< 2.0 Ω Resistance', surge: 'Type 2 DC/AC SPDs' },
      expertAdvice: `Lagos power grids experience high voltage surges. Kavora custom-builds flame-retardant panels with Type 2 Surge Protection Devices (SPDs) and certified earthing rods (< 1.8 Ohms resistance) to safeguard your property.`,
      specs: [
        'NEMSA-certified earthing spikes protecting against lightning',
        'Type 1/2 DC & AC Surge Protection Arrestors',
        'Schneider Electric MCB & RCD circuit breakers'
      ]
    },
    building: {
      id: 'building',
      number: '05',
      title: `Your Powered Property`,
      tagline: `Powering ${systemMetrics.totalKW} kW Peak Running Appliance Load`,
      color: '#0B1736',
      svgX: 830,
      svgY: 200,
      icon: Home,
      leadBrand: { name: `${selectedRegion} Property`, uptime: '100% Guaranteed', fuelSaved: `NGN ${systemMetrics.monthlyFuelSavingsNGN.toLocaleString()} / Mo` },
      backupBrand: { name: 'Commercial SME / Residence', uptime: '100% Guaranteed', fuelSaved: `NGN ${systemMetrics.monthlyFuelSavingsNGN.toLocaleString()} / Mo` },
      expertAdvice: `Your property receives clean, regulated 230V AC power identical to utility quality. You will save approximately NGN ${systemMetrics.monthlyFuelSavingsNGN.toLocaleString()} every month on diesel fuel and generator oil changes.`,
      specs: [
        `Powers ${systemMetrics.itemsCount} active appliances smoothly through blackouts`,
        '100% Zero-noise operation — no generator sound or petrol fumes',
        'Guaranteed uptime for food cold storage, servers, and security'
      ]
    }
  };

  const currentKnowledge = SYSTEM_KNOWLEDGE[activeNode] || SYSTEM_KNOWLEDGE.battery;
  const currentBrand = activeBrandOption === 'lead' ? currentKnowledge.leadBrand : currentKnowledge.backupBrand;

  const nodeKeys = Object.keys(SYSTEM_KNOWLEDGE);
  const activeIndex = nodeKeys.indexOf(activeNode);

  const prevNode = () => {
    const nextIdx = (activeIndex - 1 + nodeKeys.length) % nodeKeys.length;
    setActiveNode(nodeKeys[nextIdx]);
  };

  const nextNode = () => {
    const nextIdx = (activeIndex + 1) % nodeKeys.length;
    setActiveNode(nodeKeys[nextIdx]);
  };

  return (
    <section id="load-profiler" className="py-12 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-amber-700 text-xs font-extrabold tracking-wide mb-3 shadow-sm">
            <Sparkles className="w-4 h-4 fill-amber-500 text-amber-500" />
            The Kavora Guided Solar Experience
          </div>
          <h2 className="text-2.5xl sm:text-5xl font-extrabold text-navy-900 tracking-tight leading-tight">
            Design Your Solar Solution & See How It Works
          </h2>
          <p className="text-slate-600 mt-2.5 text-sm sm:text-base leading-relaxed">
            Select your Lagos location and appliances below—our mobile-responsive diagram resizes in real time to show your power flow, battery level, and fuel savings.
          </p>
        </div>

        {/* UNIFIED STUDIO CONTAINER */}
        <div className="clean-card bg-white border-slate-200 shadow-xl overflow-hidden rounded-2xl">
          
          {/* STEP 1: APPLIANCE CUSTOMIZER */}
          <div className="p-4 sm:p-6 bg-slate-100/90 border-b border-slate-200 space-y-4 sm:space-y-6">
            
            <div className="grid md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-4">
                <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  Your Lagos Location:
                </label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-white border border-slate-300 text-navy-900 font-bold text-xs focus:outline-none focus:border-amber-500 shadow-sm"
                >
                  <option value="Lekki Phase 1 / Ikate / Ajah">Lekki Phase 1 / Ajah</option>
                  <option value="Ikeja GRA / Allen / Alausa">Ikeja GRA / Allen</option>
                  <option value="Magodo Phase 1 & 2">Magodo Phase 1 & 2</option>
                  <option value="Victoria Island / Ikoyi">Victoria Island / Ikoyi</option>
                  <option value="Surulere / Yaba / Gbagada">Surulere / Yaba / Gbagada</option>
                </select>
              </div>

              <div className="md:col-span-8">
                <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1">
                  Or Select A Residence Profile:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PRESET_PROFILES.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => applyPreset(preset.id)}
                      className={`p-2.5 rounded-xl text-left border transition-all text-xs min-h-[44px] ${
                        selectedPropertyPreset === preset.id
                          ? 'bg-navy-900 text-white border-navy-900 font-bold shadow'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-amber-500'
                      }`}
                    >
                      <div className="truncate font-bold">{preset.title.split(' / ')[0]}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Appliance Toggles */}
            <div className="pt-2 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-extrabold uppercase text-slate-700 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-600" />
                  Toggle Appliances ({systemMetrics.itemsCount} Active):
                </span>
                <button onClick={resetCounts} className="text-xs text-slate-500 hover:text-amber-700 flex items-center gap-1 font-bold py-1">
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {APPLIANCES.slice(0, 6).map((app) => {
                  const count = applianceCounts[app.id] || 0;
                  return (
                    <div
                      key={app.id}
                      className={`p-2.5 rounded-xl border text-xs flex items-center justify-between transition-all min-h-[48px] ${
                        count > 0 ? 'bg-amber-500/10 border-amber-500/60 shadow-sm' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="truncate pr-1">
                        <div className="font-bold text-navy-900 truncate text-[11px] sm:text-xs">{app.name.split(' (')[0]}</div>
                        <div className="text-[10px] text-slate-500">{app.watts}W</div>
                      </div>

                      <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-300 shrink-0">
                        <button onClick={() => updateCount(app.id, -1)} disabled={count === 0} className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-navy-900 disabled:opacity-30">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-3 text-center text-xs font-extrabold text-navy-900">{count}</span>
                        <button onClick={() => updateCount(app.id, 1)} className="w-7 h-7 flex items-center justify-center text-amber-600 hover:text-navy-900">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* STEP 2: DYNAMIC MASTER SYSTEM CANVAS */}
          <div className="p-4 sm:p-6 bg-slate-50 relative border-b border-slate-200">
            
            {/* Live Metrics Header Bar */}
            <div className="mb-4 p-4 rounded-xl bg-navy-900 text-white grid grid-cols-2 sm:grid-cols-4 gap-4 shadow text-left">
              <div>
                <div className="text-[10px] uppercase font-bold text-amber-400">Total Load</div>
                <div className="text-xl sm:text-2xl font-extrabold font-display">{systemMetrics.totalKW} <span className="text-xs text-slate-300 font-normal">kW</span></div>
              </div>

              <div>
                <div className="text-[10px] uppercase font-bold text-cyan-400">Backup Autonomy</div>
                <div className="text-xl sm:text-2xl font-extrabold font-display">~{systemMetrics.backupHours} <span className="text-xs text-slate-300 font-normal">Hours</span></div>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <div className="text-[10px] uppercase font-bold text-amber-400">Matched Package</div>
                <div className="text-sm font-extrabold text-white truncate">{systemMetrics.pkg.name}</div>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <div className="text-[10px] uppercase font-bold text-emerald-400">Turnkey Price</div>
                <div className="text-lg sm:text-xl font-extrabold text-amber-400 font-display">{systemMetrics.pkg.priceFormatted}</div>
              </div>
            </div>

            {/* MOBILE NODE STEPPER CAROUSEL (Visible on small screens) */}
            <div className="block lg:hidden mb-4 p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-extrabold text-slate-500 uppercase">Mobile Hardware Stepper:</span>
                <span className="text-xs font-bold text-amber-600">{activeIndex + 1} of 5</span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={prevNode}
                  className="p-2 rounded-lg bg-slate-100 border border-slate-300 text-navy-900 hover:bg-slate-200"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex-1 text-center bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <div className="text-xs font-extrabold text-navy-900 truncate">{currentKnowledge.number}. {currentKnowledge.title}</div>
                  <div className="text-[10px] text-amber-700 font-bold truncate">{currentKnowledge.tagline}</div>
                </div>

                <button
                  onClick={nextNode}
                  className="p-2 rounded-lg bg-slate-100 border border-slate-300 text-navy-900 hover:bg-slate-200"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* ACCURATE ISOMETRIC VECTOR SVG DIAGRAM */}
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 980 430" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full min-w-[760px] h-auto">
                <defs>
                  <linearGradient id="pvSiliconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1E293B" />
                    <stop offset="100%" stopColor="#0F172A" />
                  </linearGradient>

                  <linearGradient id="inverterChassisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="100%" stopColor="#0F172A" />
                  </linearGradient>

                  <filter id="vectorGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>

                  <style>{`
                    @keyframes particleFlow {
                      to { stroke-dashoffset: -36; }
                    }
                    .svg-flow-path {
                      stroke-dasharray: 9, 9;
                      animation: particleFlow 1.2s linear infinite;
                    }
                  `}</style>
                </defs>

                {/* Blueprint Grid */}
                <rect width="980" height="430" fill="#F8FAFC" rx="16" stroke="#E2E8F0" strokeWidth="2" />
                <path d="M0 70H980 M0 140H980 M0 210H980 M0 280H980 M0 350H980" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M140 0V430 M280 0V430 M420 0V430 M560 0V430 M700 0V430 M840 0V430" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />

                {/* FLOW PIPELINES */}
                <path d="M 210 200 H 300" stroke="#F5B82E" strokeWidth="5" className="svg-flow-path" />
                <path d="M 370 265 V 340 H 420" stroke="#10B981" strokeWidth="5" className="svg-flow-path" />
                <path d="M 440 200 H 560" stroke="#0F172A" strokeWidth="5" />
                <path d="M 680 200 H 760" stroke="#06B6D4" strokeWidth="5" className="svg-flow-path" />

                {/* Dynamic Leader Line */}
                <path 
                  d={`M ${currentKnowledge.svgX} ${currentKnowledge.svgY} V 415`} 
                  stroke={currentKnowledge.color} 
                  strokeWidth="3" 
                  strokeDasharray="4 4" 
                  className="animate-pulse"
                />

                {/* 01. SOLAR PANEL VECTOR */}
                <g onClick={() => setActiveNode('pv')} className="cursor-pointer group">
                  {activeNode === 'pv' && (
                    <rect x="25" y="105" width="180" height="190" rx="18" fill="none" stroke="#F5B82E" strokeWidth="3" filter="url(#vectorGlow)" />
                  )}

                  <circle cx="115" cy="65" r="18" fill="#F5B82E" />
                  <path d="M115 40 V30 M115 100 V90 M75 65 H65 M165 65 H155 M87 37 L80 30 M143 93 L150 100" stroke="#D99B16" strokeWidth="2.5" strokeLinecap="round" />

                  <polygon points="45,140 110,130 100,210 35,220" fill="url(#pvSiliconGrad)" stroke="#38BDF8" strokeWidth="1.5" />
                  <line x1="45" y1="165" x2="105" y2="155" stroke="#38BDF8" strokeWidth="0.8" opacity="0.7" />
                  <polygon points="120,130 185,140 175,220 110,210" fill="url(#pvSiliconGrad)" stroke="#F5B82E" strokeWidth="1.5" />

                  <rect x="42" y="235" width="145" height="24" rx="6" fill={activeNode === 'pv' ? '#0B1736' : '#FEF3C7'} />
                  <text x="115" y="251" textAnchor="middle" fill={activeNode === 'pv' ? '#F5B82E' : '#92400E'} fontSize="10" fontFamily="Outfit" fontWeight="bold">{systemMetrics.panelCount}x TOPCon ({systemMetrics.requiredPVKW} kWp)</text>

                  <text x="115" y="282" textAnchor="middle" fill="#0B1736" fontSize="12" fontFamily="Outfit" fontWeight="bold">01. Solar Panels</text>
                </g>

                {/* 02. HYBRID INVERTER VECTOR */}
                <g onClick={() => setActiveNode('inverter')} className="cursor-pointer group">
                  {activeNode === 'inverter' && (
                    <rect x="290" y="105" width="160" height="190" rx="18" fill="none" stroke="#06B6D4" strokeWidth="3" filter="url(#vectorGlow)" />
                  )}

                  <rect x="305" y="115" width="130" height="170" rx="14" fill="url(#inverterChassisGrad)" stroke="#38BDF8" strokeWidth="2" />
                  <rect x="320" y="145" width="100" height="55" rx="6" fill="#070E22" stroke="#1E293B" />
                  <text x="330" y="166" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold">LOAD: {systemMetrics.totalKW}kW</text>
                  <text x="330" y="184" fill="#F5B82E" fontSize="10" fontFamily="monospace" fontWeight="bold">UPS: 0ms FAILOVER</text>
                  <circle cx="410" cy="158" r="4" fill="#10B981" className="animate-pulse" />

                  <circle cx="370" cy="222" r="14" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.5" />
                  <path d="M360 222 Q365 212 370 222 T380 222" stroke="#06B6D4" strokeWidth="2.5" fill="none" />

                  <rect x="315" y="248" width="110" height="20" rx="5" fill={activeNode === 'inverter' ? '#06B6D4' : '#E0F2FE'} />
                  <text x="370" y="262" textAnchor="middle" fill={activeNode === 'inverter' ? '#FFFFFF' : '#0369A1'} fontSize="9" fontFamily="Outfit" fontWeight="bold">{systemMetrics.pkg.inverterRating.split(' (')[0]}</text>

                  <text x="370" y="284" textAnchor="middle" fill="#0B1736" fontSize="12" fontFamily="Outfit" fontWeight="bold">02. Hybrid Inverter</text>
                </g>

                {/* 03. ICONIC BATTERY CELL CYLINDER VECTOR */}
                <g onClick={() => setActiveNode('battery')} className="cursor-pointer group">
                  {activeNode === 'battery' && (
                    <rect x="410" y="275" width="155" height="150" rx="18" fill="none" stroke="#10B981" strokeWidth="3" filter="url(#vectorGlow)" />
                  )}

                  <rect x="475" y="285" width="26" height="10" rx="3" fill="#10B981" />
                  <text x="488" y="293" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="bold">+</text>

                  <rect x="445" y="295" width="86" height="110" rx="14" fill="#0F172A" stroke="#10B981" strokeWidth="2.5" />

                  <rect x="455" y="307" width="66" height="18" rx="4" fill="#10B981" />
                  <rect x="455" y="329" width="66" height="18" rx="4" fill="#10B981" />
                  <rect x="455" y="351" width="66" height="18" rx="4" fill="#10B981" />
                  <rect x="455" y="373" width="66" height="18" rx="4" fill="#10B981" opacity="0.8" />

                  <rect x="430" y="396" width="116" height="18" rx="4" fill={activeNode === 'battery' ? '#10B981' : '#D1FAE5'} />
                  <text x="488" y="409" textAnchor="middle" fill={activeNode === 'battery' ? '#FFFFFF' : '#065F46'} fontSize="9" fontFamily="Outfit" fontWeight="bold">{systemMetrics.batteryCapacityKWh} kWh LFP Battery</text>

                  <text x="488" y="423" textAnchor="middle" fill="#0B1736" fontSize="11" fontFamily="Outfit" fontWeight="bold">03. LFP Battery</text>
                </g>

                {/* 04. SAFETY BREAKER PANEL VECTOR */}
                <g onClick={() => setActiveNode('protection')} className="cursor-pointer group">
                  {activeNode === 'protection' && (
                    <rect x="550" y="105" width="140" height="190" rx="18" fill="none" stroke="#D99B16" strokeWidth="3" filter="url(#vectorGlow)" />
                  )}

                  <rect x="560" y="115" width="120" height="170" rx="12" fill="#0F172A" stroke="#475569" strokeWidth="2" />
                  <rect x="575" y="135" width="90" height="36" rx="4" fill="#1E293B" stroke="#D99B16" />
                  <rect x="585" y="142" width="12" height="22" rx="2" fill="#D99B16" />
                  <rect x="605" y="142" width="12" height="22" rx="2" fill="#D99B16" />

                  <rect x="575" y="180" width="90" height="28" rx="4" fill="#1E293B" stroke="#38BDF8" />
                  <text x="620" y="197" textAnchor="middle" fill="#38BDF8" fontSize="8" fontFamily="monospace">TYPE 2 SPD SURGE</text>

                  <rect x="570" y="222" width="100" height="20" rx="5" fill={activeNode === 'protection' ? '#D99B16' : '#FEF3C7'} />
                  <text x="620" y="235" textAnchor="middle" fill="#0B1736" fontSize="9" fontFamily="Outfit" fontWeight="bold">&lt; 1.8 Ω Ground Spike</text>

                  <text x="620" y="266" textAnchor="middle" fill="#0B1736" fontSize="12" fontFamily="Outfit" fontWeight="bold">04. Safety Panel</text>
                </g>

                {/* 05. POWERED VILLA VECTOR */}
                <g onClick={() => setActiveNode('building')} className="cursor-pointer group">
                  {activeNode === 'building' && (
                    <rect x="750" y="105" width="160" height="190" rx="18" fill="none" stroke="#0B1736" strokeWidth="3" filter="url(#vectorGlow)" />
                  )}

                  <polygon points="830,125 770,165 890,165" fill="#0B1736" />
                  <rect x="780" y="165" width="100" height="60" fill="#1E293B" rx="4" stroke="#475569" />
                  
                  <rect x="795" y="180" width="20" height="24" rx="2" fill="#F5B82E" opacity="0.9" />
                  <rect x="845" y="180" width="20" height="24" rx="2" fill="#F5B82E" opacity="0.9" />

                  <rect x="765" y="235" width="130" height="22" rx="5" fill={activeNode === 'building' ? '#0B1736' : '#E2E8F0'} />
                  <text x="830" y="250" textAnchor="middle" fill={activeNode === 'building' ? '#F5B82E' : '#0B1736'} fontSize="10" fontFamily="Outfit" fontWeight="bold">{systemMetrics.totalKW} kW ({systemMetrics.itemsCount} Loads On)</text>

                  <text x="830" y="278" textAnchor="middle" fill="#0B1736" fontSize="12" fontFamily="Outfit" fontWeight="bold">05. {selectedRegion.split(' ')[0]} Villa</text>
                </g>

              </svg>
            </div>

            {/* Node Selector Pills for touch & desktop */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
              <span className="text-[11px] font-bold text-slate-500 uppercase">Touch Any Node To Inspect Specs:</span>
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(SYSTEM_KNOWLEDGE).map((key) => {
                  const item = SYSTEM_KNOWLEDGE[key];
                  const isCurrent = activeNode === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveNode(key)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all border min-h-[38px] ${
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

          {/* STEP 3: KAVORA KNOWLEDGE & EXPERT GUIDANCE DRAWER */}
          <div className="p-4 sm:p-8 bg-white">
            <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-navy-900 text-gold-400">
                    Node {currentKnowledge.number} Inspection
                  </span>
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Engineered for {selectedRegion}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-3xl font-extrabold text-navy-900">
                    {currentKnowledge.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                    {currentKnowledge.tagline}
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed space-y-1.5">
                  <div className="font-extrabold text-navy-900 text-xs sm:text-sm flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-amber-600" />
                    Kavora Expert Advice for {selectedRegion}:
                  </div>
                  <p className="text-slate-700 font-medium leading-relaxed">
                    {currentKnowledge.expertAdvice}
                  </p>
                </div>

                <div className="space-y-2 pt-1">
                  <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">Quality Checklist:</h4>
                  <div className="space-y-2">
                    {currentKnowledge.specs.map((spec, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-slate-700 bg-slate-50 p-2.5 sm:p-3 rounded-xl border border-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Hardware & Direct Call Trigger */}
              <div className="lg:col-span-5 dark-card p-5 sm:p-7 border-slate-800 space-y-4 sm:space-y-5 bg-navy-900">
                <div>
                  <div className="text-xs uppercase font-extrabold text-amber-400 mb-1">Hardware Brand Options</div>
                  <h4 className="text-base sm:text-lg font-extrabold text-white">Compare Tier-1 Suppliers:</h4>
                </div>

                <div className="grid grid-cols-2 gap-2 p-1 bg-navy-950 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setActiveBrandOption('lead')}
                    className={`py-2.5 rounded-lg text-xs font-extrabold transition-all min-h-[40px] ${
                      activeBrandOption === 'lead' ? 'bg-amber-500 text-navy-900 shadow' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Lead Partner
                  </button>
                  <button
                    onClick={() => setActiveBrandOption('backup')}
                    className={`py-2.5 rounded-lg text-xs font-extrabold transition-all min-h-[40px] ${
                      activeBrandOption === 'backup' ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Qualified Backup
                  </button>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-1.5 text-xs">
                  <div className="font-extrabold text-white text-sm">{currentBrand.name}</div>
                  {currentBrand.efficiency && <div className="text-slate-300">Efficiency: <strong className="text-amber-400">{currentBrand.efficiency}</strong></div>}
                  {currentBrand.warranty && <div className="text-slate-300">Warranty SLA: <strong className="text-cyan-400">{currentBrand.warranty}</strong></div>}
                  {currentBrand.failover && <div className="text-slate-300">Failover Time: <strong className="text-cyan-400">{currentBrand.failover}</strong></div>}
                  {currentBrand.cycles && <div className="text-slate-300">Cycle Rating: <strong className="text-amber-400">{currentBrand.cycles}</strong></div>}
                </div>

                <div className="space-y-2.5 pt-1">
                  <a
                    href="tel:+234800528672"
                    className="gold-btn w-full py-3.5 sm:py-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
                  >
                    <PhoneCall className="w-4 h-4 fill-navy-900" />
                    <span>Call Engineer (0800 528672)</span>
                  </a>

                  <button
                    onClick={() => onOpenAuditWithConfig(systemMetrics)}
                    className="cyan-btn w-full py-3.5 sm:py-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
                  >
                    <span>Get Load-Right™ Proposal</span>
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
