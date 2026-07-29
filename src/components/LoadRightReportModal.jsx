import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, ShieldCheck, CheckCircle2, Zap, PhoneCall, Send, Sparkles, Phone } from 'lucide-react';

export default function LoadRightReportModal({ isOpen, onClose, initialData }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Lekki / Ajah');
  const [propertyType, setPropertyType] = useState('Residential Duplex');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const pkg = initialData?.recommendedPackage || {
    name: 'Kavora Home Plus',
    priceFormatted: 'NGN 5.8 Million',
    inverterRating: '6.0 kW Hybrid Inverter',
    batteryStorage: '10.24 kWh LFP Storage',
    solarCapacity: '6.0 kWp N-Type TOPCon Panels'
  };

  const totalKW = initialData?.totalKW || '4.20';
  const backupHours = initialData?.backupHours || '18';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Launch confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // fallback
    }

    // Construct WhatsApp message
    const message = encodeURIComponent(
      `Hello Kavora Energy Lagos Desk,\n\nMy name is ${name} from ${location}.\nI generated a Load-Right Assessment for my ${propertyType}:\n- Peak Load: ${totalKW} kW\n- Backup Autonomy: ~${backupHours} Hours\n- Recommended Package: ${pkg.name} (${pkg.priceFormatted})\n\nPlease call me or schedule my free on-site engineering audit.`
    );

    setTimeout(() => {
      window.open(`https://wa.me/2348000000000?text=${message}`, '_blank');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-card max-w-lg w-full rounded-2xl border border-gold-500/50 p-6 sm:p-8 relative shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto bg-navy-900/95">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg bg-navy-800 border border-navy-700"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-800 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Official Load-Right™ Audit
            </div>

            <h3 className="text-2xl font-extrabold text-white">
              Get Your Solar Plan & Request A Call
            </h3>
            <p className="text-xs text-gray-300 mt-1">
              Speak with a Lagos engineer directly or submit your details for a free written site survey.
            </p>

            {/* Direct Phone Call Banner */}
            <a
              href="tel:+234800528672"
              className="mt-4 p-3 rounded-xl bg-gold-500 text-navy-900 font-extrabold flex items-center justify-between shadow-lg hover:bg-gold-400 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-5 h-5 fill-navy-900" />
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-navy-900">Want Instant Answers?</div>
                  <div className="text-sm font-display">Call 0800 528672 Now</div>
                </div>
              </div>
              <span className="text-xs bg-navy-900 text-gold-400 px-3 py-1 rounded-lg">Call Toll-Free</span>
            </a>

            {/* Load Sizing Summary Box */}
            <div className="my-4 p-4 rounded-xl bg-navy-950/90 border border-cyan-500/40 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400">Total Peak Load Sized:</span>
                <span className="font-bold text-gold-400 font-display text-sm">{totalKW} kW</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400">Est. Outage Autonomy:</span>
                <span className="font-bold text-cyan-400 font-display text-sm">~{backupHours} Hours</span>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-navy-800 pt-2">
                <span className="text-mist font-semibold">Matched System:</span>
                <span className="font-extrabold text-white text-xs">{pkg.name}</span>
              </div>
              <div className="text-[11px] text-gray-400">{pkg.inverterRating} + {pkg.batteryStorage}</div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Your Full Name:</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chief Adeleke"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-navy-700 text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Phone / WhatsApp:</label>
                  <input
                    type="tel"
                    required
                    placeholder="0803 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-navy-700 text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Lagos Area:</label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-navy-700 text-white text-sm focus:outline-none focus:border-gold-500"
                  >
                    <option value="Lekki Phase 1 / Ikate / Ajah">Lekki / Ajah</option>
                    <option value="Ikeja GRA / Allen / Alausa">Ikeja GRA</option>
                    <option value="Magodo Phase 1 & 2">Magodo</option>
                    <option value="Victoria Island / Ikoyi">V.I. / Ikoyi</option>
                    <option value="Gbagada / Ogudu / Anthony">Gbagada / Ogudu</option>
                    <option value="Surulere / Yaba">Surulere / Yaba</option>
                    <option value="Other Lagos Location">Other Lagos Location</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Property Type:</label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-navy-700 text-white text-sm focus:outline-none focus:border-gold-500"
                >
                  <option value="Residential Apartment">Residential Apartment</option>
                  <option value="Residential Duplex / Villa">Residential Duplex / Villa</option>
                  <option value="Commercial Office / Tech Hub">Commercial Office</option>
                  <option value="Clinic / Pharmacy / Health Center">Clinic / Pharmacy</option>
                  <option value="Retail / Restaurant">Retail / Restaurant</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="cyan-btn w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-xl"
                >
                  <Send className="w-4 h-4 fill-navy-900" />
                  <span>Request Callback & Send to WhatsApp</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400 pt-1">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Zero obligation. 2-Year Written Service SLA Guaranteed.</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto border border-cyan-500/50">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-extrabold text-white">
              Load-Right Proposal Dispatched!
            </h3>

            <p className="text-sm text-gray-300 max-w-sm mx-auto">
              Thank you, <strong>{name}</strong>! Your customized solar load profile for <strong>{location}</strong> has been engineered.
            </p>

            {/* Instant Call Now Box after submission */}
            <div className="p-4 rounded-xl bg-gold-500 text-navy-900 font-extrabold text-center space-y-2">
              <div className="text-xs uppercase tracking-wider">Don't Want To Wait? Call Us Immediately</div>
              <a href="tel:+234800528672" className="text-xl font-display underline block">
                0800 528672 (+234 800 KAVORA)
              </a>
            </div>

            <button
              onClick={onClose}
              className="cyan-btn px-6 py-3 rounded-xl text-xs font-bold"
            >
              Done / Return to Website
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
