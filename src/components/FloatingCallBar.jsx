import React, { useState } from 'react';
import { PhoneCall, Zap, MessageSquare, X } from 'lucide-react';

export default function FloatingCallBar({ onOpenAuditModal }) {
  const [minimized, setMinimized] = useState(false);

  if (minimized) {
    return (
      <button
        onClick={() => setMinimized(false)}
        className="fixed bottom-5 right-5 z-40 bg-gold-500 text-navy-900 font-extrabold p-3.5 rounded-full shadow-2xl flex items-center gap-2 hover:scale-105 transition-all border border-navy-800"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-navy-900 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-navy-900"></span>
        </span>
        <PhoneCall className="w-5 h-5 fill-navy-900" />
        <span className="text-xs tracking-wider uppercase font-extrabold hidden sm:inline">Call Lagos Desk</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:max-w-md z-40 animate-in slide-in-from-bottom duration-300">
      <div className="clean-card rounded-2xl p-3.5 border border-gold-500/50 shadow-2xl relative overflow-hidden bg-navy-900 text-white">
        
        {/* Close Button */}
        <button
          onClick={() => setMinimized(true)}
          className="absolute top-2 right-2 text-slate-400 hover:text-white p-1 rounded-lg bg-navy-800"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gold-500 text-navy-900 flex items-center justify-center font-bold shadow">
              <PhoneCall className="w-5 h-5 fill-navy-900" />
            </div>
          </div>

          <div className="flex-1 min-w-0 pr-4">
            <div className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-gold-400">
              <Zap className="w-3 h-3 fill-gold-500" />
              Speak To A Lagos Solar Engineer
            </div>
            <a
              href="tel:+234800528672"
              className="text-base font-extrabold text-white font-display hover:text-cyan-400 transition-colors block truncate"
            >
              0800 528672 <span className="text-xs font-normal text-slate-400">(Toll-Free)</span>
            </a>
          </div>
        </div>

        {/* Mobile Touch Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-slate-800">
          <a
            href="tel:+234800528672"
            className="gold-btn py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow min-h-[40px]"
          >
            <PhoneCall className="w-3.5 h-3.5 fill-navy-900" />
            <span>Call Now</span>
          </a>

          <button
            onClick={onOpenAuditModal}
            className="cyan-btn py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 shadow min-h-[40px]"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Request Proposal</span>
          </button>
        </div>

      </div>
    </div>
  );
}
