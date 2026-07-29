import React, { useState, useMemo } from 'react';
import { APPLIANCES, PRESET_PROFILES, PACKAGES } from '../data/solarData';
import { Zap, BatteryCharging, Fuel, Plus, Minus, RotateCcw, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function SmartLoadProfiler({ selectedPresetId, onOpenAuditWithConfig }) {
  const [applianceCounts, setApplianceCounts] = useState(() => {
    const initial = {};
    APPLIANCES.forEach(app => {
      initial[app.id] = app.defaultCount;
    });
    return initial;
  });

  const applyPreset = (presetId) => {
    const preset = PRESET_PROFILES.find(p => p.id === presetId);
    if (!preset) return;
    const next = {};
    APPLIANCES.forEach(app => {
      next[app.id] = preset.appliances[app.id] || 0;
    });
    setApplianceCounts(next);
  };

  React.useEffect(() => {
    if (selectedPresetId) {
      applyPreset(selectedPresetId);
    }
  }, [selectedPresetId]);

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

  const calculations = useMemo(() => {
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

    let recommendedPackage = PACKAGES[0];
    if (totalWatts > 8000) {
      recommendedPackage = PACKAGES[3];
    } else if (totalWatts > 4500) {
      recommendedPackage = PACKAGES[2];
    } else if (totalWatts > 2200) {
      recommendedPackage = PACKAGES[1];
    }

    const batteryCapacityKWh = recommendedPackage.id === 'essential' ? 5.12 
      : recommendedPackage.id === 'plus' ? 10.24 
      : recommendedPackage.id === 'max' ? 15.36 
      : 30.72;

    const backupHours = totalWatts > 0 
      ? Math.min(24, Math.round((batteryCapacityKWh * 0.85 * 1000) / Math.max(300, totalWatts * 0.6)))
      : 0;

    const estimatedMonthlyFuelNGN = Math.round(totalWatts * 45);

    return {
      totalWatts,
      totalKW,
      itemsCount,
      recommendedPackage,
      backupHours,
      estimatedMonthlyFuelNGN
    };
  }, [applianceCounts]);

  return (
    <section id="load-profiler" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
            Step 1: Select What You Want To Power
          </h2>
          <p className="text-slate-600 mt-2 text-sm">
            Adjust the appliances below to see your exact running load, battery backup hours, and recommended system.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Appliance Selection Grid */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between px-1 mb-1">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Active Appliances ({calculations.itemsCount})
              </span>
              <button
                onClick={resetCounts}
                className="text-xs text-slate-500 hover:text-amber-700 flex items-center gap-1 font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1">
              {APPLIANCES.map((app) => {
                const count = applianceCounts[app.id] || 0;

                return (
                  <div
                    key={app.id}
                    className={`p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                      count > 0
                        ? 'bg-amber-500/10 border-amber-500/60 shadow-sm'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-navy-900">{app.name}</div>
                      <div className="text-[11px] text-slate-500">{app.watts} W</div>
                    </div>

                    <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-300 shadow-sm">
                      <button
                        onClick={() => updateCount(app.id, -1)}
                        disabled={count === 0}
                        className="p-1 text-slate-400 hover:text-navy-900 disabled:opacity-30"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-4 text-center text-xs font-bold text-navy-900">
                        {count}
                      </span>
                      <button
                        onClick={() => updateCount(app.id, 1)}
                        className="p-1 text-amber-600 hover:text-navy-900"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solution Calculation Card */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="dark-card p-6 sm:p-7 border-slate-700">
              
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400 mb-1">Step 2: Your Solar Solution</div>
              <h3 className="text-2xl font-extrabold text-white mb-4">
                {calculations.recommendedPackage.name}
              </h3>

              <div className="grid grid-cols-2 gap-3 my-4">
                <div className="bg-navy-900 p-3 rounded-xl border border-navy-800">
                  <div className="text-[11px] text-slate-400">Total Peak Load</div>
                  <div className="text-xl font-extrabold text-white font-display">
                    {calculations.totalKW} <span className="text-xs text-slate-400">kW</span>
                  </div>
                </div>

                <div className="bg-navy-900 p-3 rounded-xl border border-navy-800">
                  <div className="text-[11px] text-slate-400">Outage Backup</div>
                  <div className="text-xl font-extrabold text-amber-400 font-display">
                    ~{calculations.backupHours} <span className="text-xs">Hours</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-300 my-4 border-t border-navy-800 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{calculations.recommendedPackage.inverterRating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{calculations.recommendedPackage.batteryStorage}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{calculations.recommendedPackage.solarCapacity}</span>
                </div>
              </div>

              <div className="my-5 p-4 rounded-xl bg-navy-900 border border-navy-800 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase text-slate-400">Turnkey Installed Price</div>
                  <div className="text-2xl font-extrabold text-amber-400 font-display">
                    {calculations.recommendedPackage.priceFormatted}
                  </div>
                </div>
                <span className="text-xs text-cyan-400 font-semibold bg-cyan-500/10 px-2.5 py-1 rounded">
                  2-Yr Warranty
                </span>
              </div>

              <button
                onClick={() => onOpenAuditWithConfig(calculations)}
                className="gold-btn w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Step 3: Get Written Audit & Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
