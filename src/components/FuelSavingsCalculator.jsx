import React, { useState, useMemo } from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';

export default function FuelSavingsCalculator({ onOpenAuditModal }) {
  const [monthlyFuelNGN, setMonthlyFuelNGN] = useState(450000);

  const savingsModel = useMemo(() => {
    const annualFuel = monthlyFuelNGN * 12;
    const annualGenCost = annualFuel * 1.15;
    const solarSystemCost = monthlyFuelNGN * 14;
    const annualSavings = annualGenCost * 0.85;
    const paybackYears = (solarSystemCost / annualSavings).toFixed(1);
    const fiveYearSavings = Math.round((annualSavings * 5) - solarSystemCost);

    return {
      paybackYears,
      fiveYearSavings: fiveYearSavings > 0 ? fiveYearSavings : 12500000
    };
  }, [monthlyFuelNGN]);

  return (
    <section id="savings-calculator" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
            Generator vs. Solar ROI
          </h2>
          <p className="text-slate-600 mt-2 text-sm">
            See how fast a Kavora solar system pays for itself by replacing generator fuel spend.
          </p>
        </div>

        <div className="clean-card p-6 sm:p-8 border-slate-200 shadow-md bg-white">
          <div className="space-y-6">
            
            {/* Slider */}
            <div>
              <div className="flex justify-between items-center text-sm mb-2">
                <label className="text-slate-700 font-bold">Your Monthly Generator Fuel Spend:</label>
                <span className="text-2xl font-extrabold text-navy-900 font-display">
                  NGN {monthlyFuelNGN.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="100000"
                max="2500000"
                step="50000"
                value={monthlyFuelNGN}
                onChange={(e) => setMonthlyFuelNGN(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-2 gap-4 py-6 border-y border-slate-200 text-center">
              <div>
                <div className="text-xs text-slate-500 font-bold">Estimated Payback Period</div>
                <div className="text-3xl sm:text-4xl font-extrabold text-navy-900 font-display mt-1">
                  {savingsModel.paybackYears} <span className="text-lg text-slate-600 font-normal">Years</span>
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-500 font-bold">5-Year Net Clean Savings</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-700 font-display mt-1">
                  NGN {savingsModel.fiveYearSavings.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <a
                href="tel:+234800528672"
                className="gold-btn py-3.5 px-6 rounded-xl text-xs font-extrabold w-full sm:w-1/2 flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 fill-navy-900" />
                <span>Call Engineer To Lock Savings</span>
              </a>

              <button
                onClick={onOpenAuditModal}
                className="navy-btn py-3.5 px-6 rounded-xl text-xs font-extrabold w-full sm:w-1/2 flex items-center justify-center gap-2"
              >
                <span>Get Written ROI Report</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
