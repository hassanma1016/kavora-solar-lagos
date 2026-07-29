import React from 'react';

// 1. Solar Array Vector SVG Schematic (Light Theme)
export function SolarPvSchematic({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="pvGlassLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0B1736" />
        </linearGradient>
        <linearGradient id="sunRayLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#008B9B" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Background Architectural Grid */}
      <rect width="600" height="400" fill="#F8FAFC" rx="16" stroke="#E2E8F0" strokeWidth="2" />
      <path d="M0 50H600 M0 100H600 M0 150H600 M0 200H600 M0 250H600 M0 300H600 M0 350H600" stroke="#CBD5E1" strokeWidth="0.5" strokeDasharray="4 4" />
      <path d="M50 0V400 M100 0V400 M150 0V400 M200 0V400 M250 0V400 M300 0V400 M350 0V400 M400 0V400 M450 0V400 M500 0V400 M550 0V400" stroke="#CBD5E1" strokeWidth="0.5" strokeDasharray="4 4" />

      {/* Sun Icon & Photons */}
      <circle cx="300" cy="70" r="24" fill="#F5B82E" />
      <path d="M300 35V20 M300 120V105 M255 70H240 M360 70H345 M268 38L257 27 M343 102L332 91 M343 38L354 27 M268 102L257 91" stroke="#D99B16" strokeWidth="3" strokeLinecap="round" />

      {/* Solar Rays */}
      <polygon points="270,90 120,200 180,200" fill="url(#sunRayLight)" />
      <polygon points="300,95 290,200 310,200" fill="url(#sunRayLight)" />
      <polygon points="330,90 480,200 420,200" fill="url(#sunRayLight)" />

      {/* Roof Solar Panels Array */}
      <polygon points="120,220 270,200 250,320 80,340" fill="url(#pvGlassLight)" stroke="#008B9B" strokeWidth="2.5" />
      <line x1="195" y1="210" x2="165" y2="330" stroke="#4CE3F7" strokeWidth="1" opacity="0.6" />
      <line x1="100" y1="280" x2="260" y2="260" stroke="#4CE3F7" strokeWidth="1" opacity="0.6" />

      <polygon points="290,200 440,220 480,340 310,320" fill="url(#pvGlassLight)" stroke="#F5B82E" strokeWidth="2.5" />
      <line x1="365" y1="210" x2="395" y2="330" stroke="#F5B82E" strokeWidth="1" opacity="0.6" />
      <line x1="300" y1="260" x2="460" y2="280" stroke="#F5B82E" strokeWidth="1" opacity="0.6" />

      {/* Busbar Output */}
      <path d="M165 330 L165 370 L435 370 L435 330" stroke="#008B9B" strokeWidth="3" strokeDasharray="6 6" />
      <circle cx="300" cy="370" r="7" fill="#F5B82E" />

      {/* Text Annotations */}
      <rect x="20" y="20" width="180" height="34" rx="6" fill="#FFFFFF" stroke="#008B9B" strokeWidth="1.5" />
      <text x="30" y="42" fill="#008B9B" fontSize="12" fontFamily="Outfit" fontWeight="bold">N-Type TOPCon 590W</text>
      
      <rect x="400" y="20" width="180" height="34" rx="6" fill="#FFFFFF" stroke="#F5B82E" strokeWidth="1.5" />
      <text x="410" y="42" fill="#D99B16" fontSize="12" fontFamily="Outfit" fontWeight="bold">Efficiency: 22.8% Yield</text>
    </svg>
  );
}

// 2. Hybrid Inverter Vector SVG Schematic (Light Theme)
export function InverterSchematic({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="600" height="400" fill="#F8FAFC" rx="16" stroke="#E2E8F0" strokeWidth="2" />
      
      {/* Chassis */}
      <rect x="180" y="110" width="240" height="180" rx="16" fill="#0B1736" stroke="#008B9B" strokeWidth="3" />
      <rect x="200" y="130" width="200" height="60" rx="8" fill="#070E22" stroke="#1E293B" strokeWidth="1" />

      {/* Digital Screen */}
      <text x="215" y="155" fill="#4CE3F7" fontSize="13" fontFamily="monospace" fontWeight="bold">SOLAR: 6.2 kW</text>
      <text x="215" y="175" fill="#F5B82E" fontSize="13" fontFamily="monospace" fontWeight="bold">BATTERY: 98% [51.2V]</text>
      <circle cx="375" cy="160" r="5" fill="#4CE3F7" />

      {/* MPPT Circuits */}
      <rect x="210" y="210" width="80" height="50" rx="6" fill="#1E293B" stroke="#F5B82E" strokeWidth="1.5" />
      <text x="225" y="240" fill="#F5B82E" fontSize="11" fontFamily="Outfit" fontWeight="bold">MPPT 1</text>

      <rect x="310" y="210" width="80" height="50" rx="6" fill="#1E293B" stroke="#4CE3F7" strokeWidth="1.5" />
      <text x="325" y="240" fill="#4CE3F7" fontSize="11" fontFamily="Outfit" fontWeight="bold">MPPT 2</text>

      {/* Inputs & Outputs */}
      <path d="M50 200 H180" stroke="#D99B16" strokeWidth="3" strokeDasharray="4 4" />
      <circle cx="50" cy="200" r="6" fill="#D99B16" />
      <text x="35" y="180" fill="#D99B16" fontSize="11" fontFamily="Outfit" fontWeight="bold">PV Input DC</text>

      <path d="M420 200 H550" stroke="#008B9B" strokeWidth="3" />
      <circle cx="550" cy="200" r="6" fill="#008B9B" />
      <text x="470" y="180" fill="#008B9B" fontSize="11" fontFamily="Outfit" fontWeight="bold">230V AC Load</text>

      <path d="M300 290 V350" stroke="#D99B16" strokeWidth="2" strokeDasharray="3 3" />
      <text x="235" y="375" fill="#0B1736" fontSize="11" fontFamily="Outfit" fontWeight="bold">Gen Auto-Start Signal</text>
    </svg>
  );
}

// 3. LFP Battery Vector SVG Schematic (Light Theme)
export function LfpBatterySchematic({ className = "w-full h-full" }) {
  return (
    <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="600" height="400" fill="#F8FAFC" rx="16" stroke="#E2E8F0" strokeWidth="2" />

      <rect x="150" y="60" width="300" height="280" rx="12" fill="#0B1736" stroke="#1E293B" strokeWidth="2" />
      
      {/* Battery Module 1 */}
      <rect x="170" y="85" width="260" height="65" rx="8" fill="#1E293B" stroke="#008B9B" strokeWidth="2" />
      <circle cx="195" cy="117" r="6" fill="#4CE3F7" />
      <rect x="220" y="112" width="100" height="10" rx="5" fill="#070E22" />
      <rect x="220" y="112" width="85" height="10" rx="5" fill="#4CE3F7" />
      <text x="340" y="122" fill="#4CE3F7" fontSize="11" fontFamily="monospace" fontWeight="bold">5.12 kWh</text>

      {/* Battery Module 2 */}
      <rect x="170" y="165" width="260" height="65" rx="8" fill="#1E293B" stroke="#F5B82E" strokeWidth="2" />
      <circle cx="195" cy="197" r="6" fill="#F5B82E" />
      <rect x="220" y="192" width="100" height="10" rx="5" fill="#070E22" />
      <rect x="220" y="192" width="90" height="10" rx="5" fill="#F5B82E" />
      <text x="340" y="202" fill="#F5B82E" fontSize="11" fontFamily="monospace" fontWeight="bold">5.12 kWh</text>

      {/* Battery Module 3 */}
      <rect x="170" y="245" width="260" height="65" rx="8" fill="#1E293B" stroke="#008B9B" strokeWidth="2" />
      <circle cx="195" cy="277" r="6" fill="#4CE3F7" />
      <rect x="220" y="272" width="100" height="10" rx="5" fill="#070E22" />
      <rect x="220" y="272" width="80" height="10" rx="5" fill="#4CE3F7" />
      <text x="340" y="282" fill="#4CE3F7" fontSize="11" fontFamily="monospace" fontWeight="bold">5.12 kWh</text>

      <rect x="20" y="20" width="160" height="34" rx="6" fill="#FFFFFF" stroke="#008B9B" strokeWidth="1.5" />
      <text x="30" y="42" fill="#008B9B" fontSize="12" fontFamily="Outfit" fontWeight="bold">6,000+ LFP Cycles</text>
    </svg>
  );
}
