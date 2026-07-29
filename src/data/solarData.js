// Kavora Energy Core Data & Pricing Structure (Lagos Market Specs)

export const APPLIANCES = [
  { id: 'ac_1hp', name: '1.0 HP Inverter AC', watts: 800, surge: 1200, category: 'cooling', icon: 'Wind', defaultCount: 0 },
  { id: 'ac_15hp', name: '1.5 HP Inverter AC', watts: 1200, surge: 1800, category: 'cooling', icon: 'Snowflake', defaultCount: 0 },
  { id: 'ac_2hp', name: '2.0 HP Inverter AC', watts: 1600, surge: 2400, category: 'cooling', icon: 'Zap', defaultCount: 0 },
  { id: 'water_pump', name: 'Water Pumping Machine (1HP)', watts: 950, surge: 2200, category: 'heavy', icon: 'Droplets', defaultCount: 0 },
  { id: 'fridge_defrost', name: 'Double-Door Refrigerator', watts: 250, surge: 600, category: 'kitchen', icon: 'Refrigerator', defaultCount: 1 },
  { id: 'freezer', name: 'Deep Freezer', watts: 300, surge: 800, category: 'kitchen', icon: 'Box', defaultCount: 0 },
  { id: 'tv_home', name: 'Smart TV (55"-75")', watts: 120, surge: 150, category: 'entertainment', icon: 'Tv', defaultCount: 2 },
  { id: 'lighting', name: 'LED Lighting Set (Entire Property)', watts: 150, surge: 150, category: 'essential', icon: 'Lightbulb', defaultCount: 1 },
  { id: 'fans', name: 'Standing / Ceiling Fans (4x)', watts: 240, surge: 300, category: 'essential', icon: 'Fan', defaultCount: 1 },
  { id: 'laptops_wifi', name: 'Laptops, Wi-Fi & CCTV System', watts: 200, surge: 250, category: 'essential', icon: 'Wifi', defaultCount: 1 },
  { id: 'microwave', name: 'Microwave Oven (Short Burst)', watts: 1200, surge: 1500, category: 'kitchen', icon: 'Flame', defaultCount: 0 },
  { id: 'office_servers', name: 'Office Servers & Workstations', watts: 1500, surge: 2000, category: 'business', icon: 'Server', defaultCount: 0 },
];

export const PRESET_PROFILES = [
  {
    id: 'essential_home',
    title: '2-3 Bed Apartment / Starter Home',
    subtitle: 'Lights, TV, Fridge, Fans, Laptops & Wi-Fi',
    icon: 'Home',
    appliances: {
      ac_1hp: 0,
      ac_15hp: 0,
      fridge_defrost: 1,
      freezer: 0,
      tv_home: 1,
      lighting: 1,
      fans: 1,
      laptops_wifi: 1,
      water_pump: 0
    }
  },
  {
    id: 'plus_home',
    title: 'Modern Lagos Family Residence',
    subtitle: 'Essentials + 1.5HP Inverter AC & Water Pump',
    icon: 'Building',
    appliances: {
      ac_1hp: 0,
      ac_15hp: 1,
      fridge_defrost: 1,
      freezer: 1,
      tv_home: 2,
      lighting: 1,
      fans: 1,
      laptops_wifi: 1,
      water_pump: 1
    }
  },
  {
    id: 'max_home',
    title: 'Luxury Villa / Lekki Duplex',
    subtitle: 'Multiple Inverter ACs, Full Kitchen & 24/7 Autonomy',
    icon: 'Sparkles',
    appliances: {
      ac_1hp: 1,
      ac_15hp: 2,
      fridge_defrost: 1,
      freezer: 1,
      tv_home: 3,
      lighting: 1,
      fans: 1,
      laptops_wifi: 1,
      water_pump: 1,
      microwave: 1
    }
  },
  {
    id: 'business_sme',
    title: 'Commercial Office / Pharmacy / Clinic',
    subtitle: 'Continuous Server Uptime, Cold Storage & Office ACs',
    icon: 'Briefcase',
    appliances: {
      ac_15hp: 2,
      ac_2hp: 1,
      fridge_defrost: 2,
      lighting: 1,
      laptops_wifi: 1,
      office_servers: 1,
      water_pump: 1
    }
  }
];

export const PACKAGES = [
  {
    id: 'essential',
    name: 'Kavora Home Essential',
    tagline: 'Quiet Uninterrupted Backup for Daily Living',
    inverterRating: '5.0 kW Single-Phase Hybrid Inverter (Deye / Growatt)',
    batteryStorage: '5.12 kWh LFP Lithium Battery (Pylontech / Dyness 6,000+ Cycles)',
    solarCapacity: '3.6 kWp N-Type TOPCon Panels (JinkoSolar 590W Tier-1)',
    priceNGN: 3800000,
    priceFormatted: 'NGN 3.8 Million',
    typicalBackupHours: '12 - 16 Hours',
    targetAudience: '2-3 Bedroom Apartments & Small Offices',
    features: [
      'Powers Lights, TV, Refrigerator, Fans, Laptops & Wi-Fi 24/7',
      'Zero changeover delay (0ms UPS failover during grid cut)',
      'NEMSA-certified AC/DC Protection Board with Type 2 SPDs',
      'Remote Wi-Fi Monitoring App with live energy stats',
      '2-Year Full Workmanship & 10-Year Manufacturer Warranty'
    ]
  },
  {
    id: 'plus',
    name: 'Kavora Home Plus',
    tagline: 'Complete Household Power including Inverter AC & Pump',
    popular: true,
    inverterRating: '6.0 kW Heavy-Duty Hybrid Inverter (Deye Dual MPPT)',
    batteryStorage: '10.24 kWh Wall-Mounted LFP Storage (Pylontech / Dyness)',
    solarCapacity: '6.0 kWp High-Yield N-Type TOPCon Solar Array',
    priceNGN: 5800000,
    priceFormatted: 'NGN 5.8 Million',
    typicalBackupHours: '16 - 22 Hours',
    targetAudience: 'Family Residences & Modern Duplexes',
    features: [
      'Powers 1.5HP Inverter AC, Water Pump, Refrigerator, Freezer & Home Electronics',
      'Smart generator automatic changeover interface',
      'Heavy-duty labeled distribution panel with surge arrestors',
      'Automated daily fuel savings reporting',
      'Priority 24-hour Lagos on-site support response'
    ]
  },
  {
    id: 'max',
    name: 'Kavora Home Max',
    tagline: 'Zero-Generator Luxury Independence for Large Estates',
    inverterRating: '11.0 kW Heavy Dual Parallel Hybrid Inverter Platform',
    batteryStorage: '15.36 kWh Rack & Wall LFP Lithium Storage Module',
    solarCapacity: '8.4 kWp High-Output Rooftop Solar Array',
    priceNGN: 8500000,
    priceFormatted: 'NGN 8.5 Million',
    typicalBackupHours: '24+ Hours (Full Autonomy)',
    targetAudience: 'Large Duplexes, Luxury Villas & Multi-Story Homes',
    features: [
      'Powers 3x Inverter ACs simultaneously, Water Pump, Full Kitchen & CCTV',
      'Grid export / net-metering ready architecture',
      'Custom aluminum roof mounting rails with waterproofing QA',
      'Dedicated Kavora Care+ 24/7 remote diagnostic desk',
      'Includes free annual thermal scan & preventive maintenance'
    ]
  },
  {
    id: 'business_core',
    name: 'Kavora Business Core',
    tagline: 'Mission-Critical Power for SMEs, Clinics & Retail',
    inverterRating: '15.0 kW - 20.0 kW 3-Phase Smart Commercial Inverter',
    batteryStorage: '30.72 kWh High-Density LFP Industrial Energy Bank',
    solarCapacity: '15.0 kWp Commercial Roof TOPCon Array',
    priceNGN: 16500000,
    priceFormatted: 'NGN 16.5 Million',
    typicalBackupHours: '24+ Hours Heavy Duty',
    targetAudience: 'Pharmacies, Medical Clinics, Tech Hubs & Restaurants',
    features: [
      'Guarantees zero downtime for servers, cold chains & critical machinery',
      '3-phase load balance control with generator auto-start optimization',
      'Complete SLA with local spare board reserve in Lagos warehouse',
      'Reduces monthly diesel expenditure by over 80%',
      'Quarterly engineering audit report and health certificate'
    ]
  }
];

export const SYSTEM_COMPONENTS = [
  {
    id: 'pv_modules',
    title: '01. Solar Generation (PV Panels)',
    brand: 'JinkoSolar Tiger Neo / LONGi N-Type TOPCon (580W - 620W)',
    icon: 'Sun',
    accentColor: '#F5B82E',
    summary: 'Captures maximum sunlight yield even in Lagos cloudy seasons.',
    description: 'We exclusively deploy Tier-1 N-Type TOPCon bifacial modules with high temperature performance, anti-salt mist coating for coastal Lagos environments, and 30-year linear power warranty.',
    specs: [
      'Module Efficiency: 22.8%',
      'Temp Coefficient: -0.29%/°C',
      'IEC 61215 & IEC 61730 Certified',
      'Bifacial extra gain up to +15%'
    ]
  },
  {
    id: 'hybrid_inverter',
    title: '02. Power Conversion (Hybrid Inverter)',
    brand: 'Deye / Growatt Smart Hybrid Platform (5kW - 20kW)',
    icon: 'Cpu',
    accentColor: '#28C2D1',
    summary: 'The brain of your energy setup. Seamlessly blends solar, grid & generator.',
    description: 'Pure sine wave inverter with dual/triple MPPT tracking. Automatically switches between solar yield, battery power, grid supply, or generator signal in under 4ms during a power cut.',
    specs: [
      '0ms Transfer Time (UPS Class)',
      'Generator Auto-Start Dry Contact',
      'Peak Conversion Efficiency: 98.2%',
      'Parallel Expansion Capable up to 16 units'
    ]
  },
  {
    id: 'lfp_storage',
    title: '03. Energy Storage (LFP Lithium Battery)',
    brand: 'Pylontech / Dyness Wall-Mounted LiFePO4 Battery',
    icon: 'BatteryCharging',
    accentColor: '#4CE3F7',
    summary: 'Safe, non-combustible lithium chemistry built for 15+ years operation.',
    description: 'Cobalt-free Lithium Iron Phosphate (LFP) cells integrated with high-speed CAN/RS485 Smart BMS. Communicates directly with the inverter for cell voltage balancing and safety cut-offs.',
    specs: [
      'Usable Depth of Discharge: 95%',
      '6,000+ Cycles @ 80% DoD',
      'Integrated BMS with Cell Temperature Shield',
      'UN38.3 & IEC 62619 Certified'
    ]
  },
  {
    id: 'bos_protection',
    title: '04. Safety & Distribution (Smart BOS Board)',
    brand: 'Kavora Standardized NEMSA-Certified Balance of System Board',
    icon: 'ShieldCheck',
    accentColor: '#FCD34D',
    summary: 'The difference between a dangerous quick-fix and a national-grade installation.',
    description: 'Enclosed flame-retardant distribution panel featuring Type 2 Surge Protection Devices (SPDs), DC rotary isolators, string fuses, Schneider MCBs, and labeled earthing rods for total lightning and spike defense.',
    specs: [
      'NEMSA Certified Earthing (< 2 Ohms)',
      'Type 1/2 DC & AC Surge Arrestors',
      'IP65 Waterproof Cable Entry Glands',
      'Clear Printed Wiring Schematics'
    ]
  },
  {
    id: 'cloud_monitoring',
    title: '05. Fleet Intelligence & Monitoring',
    brand: 'Kavora Care Cloud Gateway (Wi-Fi / 4G Data Logger)',
    icon: 'Activity',
    accentColor: '#28C2D1',
    summary: 'Real-time visible telemetry from your mobile phone anywhere in the world.',
    description: 'Continuous monitoring of daily solar production, household consumption, battery state-of-charge, and grid outage events. Alerts the Kavora Lagos service desk automatically if a fault is detected.',
    specs: [
      'Real-Time App (iOS & Android)',
      'Automated Outage & Savings Logs',
      'Remote Firmware Diagnostics',
      'Instant WhatsApp Technical Alerts'
    ]
  }
];

export const CASE_STUDIES = [
  {
    id: 'lekki_duplex',
    location: 'Lekki Phase 1, Lagos',
    property: '5-Bedroom Detached Duplex',
    solution: 'Kavora Home Max (11kW Hybrid + 15.36kWh LFP)',
    previousState: 'Running 30kVA Diesel Generator 14 hrs/day. Spending ~NGN 680,000 monthly on fuel and servicing.',
    resultState: 'Zero generator noise. 94% reduction in fuel costs. Saved NGN 7.2M in Year 1.',
    quote: 'Before Kavora, every grid cut meant running to turn on the heavy diesel gen. Now our inverter ACs run quietly without a flicker.',
    client: 'Chief A. Adeleke',
    image: '/images/hero_house.jpg'
  },
  {
    id: 'ikeja_clinic',
    location: 'Ikeja GRA, Lagos',
    property: 'Specialist Medical Clinic & Pharmacy',
    solution: 'Kavora Business Core (15kW Hybrid + 30.72kWh LFP)',
    previousState: 'Frequent voltage surges destroyed cold chain vaccine fridges and diagnostic devices during public power failure.',
    resultState: '100% continuous uninterrupted power. Zero inventory loss, instant customer trust.',
    quote: 'Medical equipment requires precise voltage. Kavora engineered a setup that protects our delicate diagnostic systems completely.',
    client: 'Dr. F. Oladipo, Medical Director',
    image: '/images/lfp_battery.jpg'
  },
  {
    id: 'magodo_residence',
    location: 'Magodo Phase 2, Lagos',
    property: '4-Bedroom Executive Home',
    solution: 'Kavora Home Plus (6kW Hybrid + 10.24kWh LFP)',
    previousState: 'Grid outages of 10-18 hours daily. High sound pollution from noisy petrol generators.',
    resultState: '24-Hour continuous power. Inverter AC runs all night in total peace.',
    quote: 'The Load-Right report opened my eyes. They sized exactly what I needed without overcharging me for unnecessary hardware.',
    client: 'Engr. T. Nwosu',
    image: '/images/solar_team.jpg'
  }
];
