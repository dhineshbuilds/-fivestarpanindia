export const CONTACT_PHONE_DISPLAY = '+91 98423 31677';
export const CONTACT_PHONE_RAW = '98423 31677';
export const CONTACT_PHONE_HREF = 'tel:+919842331677';

export const BUSINESS_VERTICALS = [
  {
    id: 'community-applications',
    index: '01',
    name: 'Community Applications',
    shortTag: 'Civic & Neighbourhood Tech',
    headline: 'Practical digital applications built for neighbourhoods, co-ops, and households.',
    summary:
      'Pan India designs and operates accessible, vernacular-first community applications connecting resident associations, cooperatives, and families for everyday coordination.',
    image: '/images/community-apps.jpg',
    imageAlt: 'Pan India community hub and digital coordination workspace',
    certifications: ['Vernacular UI', 'Low-Bandwidth Ready', 'Household Pass'],
    capabilities: [
      {
        title: 'Neighbourhood Portals',
        detail: 'Resident welfare, co-op billing, and local service directories.',
      },
      {
        title: 'Farmer & Mandi Apps',
        detail: 'Harvest slot scheduling, digital weighment, and settlement logs.',
      },
      {
        title: 'Travel & Group Sync',
        detail: 'Shared yatra itineraries, seat allocation, and live alerts.',
      },
      {
        title: 'Clinic & Health Vault',
        detail: '15-minute OPD tokens and family diagnostic record lockers.',
      },
    ],
  },
  {
    id: 'food-processing',
    index: '02',
    name: 'Food Processing',
    shortTag: 'Agro & Cold-Chain Purity',
    headline: 'Farm-grade spices, pulses, and cold-pressed nutrition processed with zero shortcuts.',
    summary:
      'Direct partnerships with regional farmer collectives to clean, grade, mill, and hygienically pack staples, spices, and ready-to-cook community nutrition packs.',
    image: '/images/food-processing.jpg',
    imageAlt: 'Modern Indian food processing facility with graded spices, pulses, and stainless-steel tables',
    certifications: ['FSSAI Certified', 'Cold-Chain Ready', 'Direct Mandi Sourcing'],
    capabilities: [
      {
        title: 'Spice & Grain Milling',
        detail: 'Optical sorting and low-heat grinding for turmeric, chilli, and millets.',
      },
      {
        title: 'Community Ration Packs',
        detail: 'Portion-sealed staple kits for apartments, hostels, and co-ops.',
      },
      {
        title: 'Cold-Storage Logistics',
        detail: 'Temperature-monitored transit preserving freshness across districts.',
      },
      {
        title: 'Farmer Settlement Desk',
        detail: 'Transparent moisture grading and same-week digital payouts.',
      },
    ],
  },
  {
    id: 'tours-travels',
    index: '03',
    name: 'Tours and Travels',
    shortTag: 'Curated Bharat Mobility',
    headline: 'Safe, punctual heritage circuits, pilgrimage yatras, and group travel built for families.',
    summary:
      'From multi-generational temple yatras and cultural trails to group charters, our verified fleet and multilingual tour captains make every mile effortless.',
    image: '/images/tours-travels.jpg',
    imageAlt: 'Scenic Indian heritage travel route at golden hour with modern touring coach',
    certifications: ['GPS-Tracked Fleet', 'Senior-Friendly Routes', 'Verified Captains'],
    capabilities: [
      {
        title: 'Heritage & Pilgrimage',
        detail: 'Curated Golden Triangle, Jyotirlinga, and South temple circuits.',
      },
      {
        title: 'Group & School Charters',
        detail: 'End-to-end coach and tempo-traveller coordination.',
      },
      {
        title: 'Senior Escort Care',
        detail: 'Rest-stop pacing, medical kit readiness, and ground coordinators.',
      },
      {
        title: 'Live Trip Companion',
        detail: 'Shared itinerary, boarding alerts, and family live-location links.',
      },
    ],
  },
  {
    id: 'health-care',
    index: '04',
    name: 'Health Care',
    shortTag: 'Primary & Preventive Care',
    headline: 'Dignified neighbourhood clinics, preventive diagnostics, and tele-care within reach.',
    summary:
      'Accessible primary healthcare centres and mobile screening camps connecting families to trusted physicians, lab diagnostics, and chronic-care follow-ups.',
    image: '/images/health-care.jpg',
    imageAlt: 'Warm modern Indian community healthcare clinic with physician consulting a family',
    certifications: ['Qualified Physicians', 'NABL-Partnered Labs', 'Bilingual Care Desk'],
    capabilities: [
      {
        title: 'Neighbourhood OPD',
        detail: 'Walk-in family consultations, maternal wellness, and geriatric care.',
      },
      {
        title: 'Preventive Lab Panels',
        detail: 'Same-day blood panels, diabetes & cardiac screenings.',
      },
      {
        title: 'Tele-Health Follow-Ups',
        detail: 'Regional-language video consultations with specialist doctors.',
      },
      {
        title: 'Digital Health Locker',
        detail: 'Prescriptions, lab trends, and checkup reminders.',
      },
    ],
  },
];

export const COMMUNITY_APPS = [
  {
    id: 'annapurna',
    name: 'Annapurna Connect',
    vertical: 'Food Processing App',
    tagline: 'Direct harvest booking, batch purity tracking, and community pantry orders.',
    summary:
      'Connects local growers, Pan India processing mills, and neighbourhood households in a single transparent ledger.',
    audience: 'Farmers, Co-ops & Households',
    workflows: [
      {
        step: 'Mandi Harvest Slot',
        detail: 'Reserve grading & moisture-check windows at the nearest mill.',
        status: 'Active · 14 Hubs',
      },
      {
        step: 'Batch Purity QR Scan',
        detail: 'View mill date, FSSAI lot, and origin district on every pack.',
        status: '100% Traceable',
      },
      {
        step: 'Community Bulk Pantry',
        detail: 'Bundle monthly staple orders for direct mill dispatch.',
        status: 'Weekly Dispatch',
      },
    ],
    benefitNote: 'Available in 6 Indian languages.',
  },
  {
    id: 'yatramitra',
    name: 'YatraMitra Sangam',
    vertical: 'Tours & Travels App',
    tagline: 'Community group travel organizer with live route safety and transparent pricing.',
    summary:
      'Coordinate seat preferences, hotel check-ins, meal stops, and live coach tracking from one clean interface.',
    audience: 'Families, Senior Clubs & Institutions',
    workflows: [
      {
        step: 'Circuit & Seat Planner',
        detail: 'Pick curated temple, hill, or heritage circuits with clear tariffs.',
        status: 'Zero Hidden Fees',
      },
      {
        step: 'Live Fleet & Stop Alerts',
        detail: 'Family members view verified coach progress and ETA milestones.',
        status: 'GPS Verified',
      },
      {
        step: 'Group Meal & Stay Pass',
        detail: 'Pre-coordinated dietary preferences and senior room requests.',
        status: 'Concierge Ready',
      },
    ],
    benefitNote: 'One-tap direct helpline to tour captain.',
  },
  {
    id: 'swasthyasetu',
    name: 'SwasthyaSetu Care',
    vertical: 'Health Care App',
    tagline: 'Neighbourhood OPD booking, diagnostic locker, and elder-care reminders.',
    summary:
      'Reduces clinic wait times and keeps every family member’s diagnostic history organized across Pan India clinics.',
    audience: 'Patients, Caregivers & Seniors',
    workflows: [
      {
        step: '15-Minute OPD Token',
        detail: 'Book morning or evening clinic slots without crowded queues.',
        status: 'Instant Token',
      },
      {
        step: 'Lab Report Vault',
        detail: 'Verified pathology PDFs and trend comparisons in plain language.',
        status: 'Encrypted Vault',
      },
      {
        step: 'Medicine & Checkup Nudges',
        detail: 'Caregiver alerts for BP, sugar screenings, and refills.',
        status: 'Caregiver Sync',
      },
    ],
    benefitNote: 'High-contrast large type for effortless senior use.',
  },
  {
    id: 'parivar',
    name: 'Pan India Parivar',
    vertical: 'Unified Community Pass',
    tagline: 'One household membership uniting community apps, food, travel, and health.',
    summary:
      'Single household ID recognized across food depots, tour desks, and primary clinics.',
    audience: 'Pan India Community Members',
    workflows: [
      {
        step: 'Unified Household ID',
        detail: 'One family profile across all four Pan India businesses.',
        status: 'All 4 Businesses',
      },
      {
        step: 'Cross-Vertical Credits',
        detail: 'Food co-op savings unlock annual preventive health rebates.',
        status: 'Auto-Applied',
      },
      {
        step: 'Priority Community Desk',
        detail: 'Direct assistance for community camps and group yatras.',
        status: '98423 31677',
      },
    ],
    benefitNote: 'Built for long-term household resilience.',
  },
];

export const FIVE_STAR_STANDARDS = [
  {
    num: '01',
    wide: true,
    title: 'Pure & Traceable Food Standards',
    desc: 'Every batch entering Pan India Food Processing undergoes moisture grading, metal detection, and FSSAI-compliant hygienic packing before reaching community kitchens.',
  },
  {
    num: '02',
    wide: true,
    title: 'Dependable, Human-First Travel',
    desc: 'Clean coaches, rested captains, verified stays, and clear schedules — designed so elders and children travel with complete peace of mind.',
  },
  {
    num: '03',
    wide: false,
    title: 'Preventive Primary Health Access',
    desc: 'Neighbourhood doctors and transparent lab tariffs so families act early rather than waiting for emergencies.',
  },
  {
    num: '04',
    wide: false,
    title: 'Vernacular Community Applications',
    desc: 'Practical apps engineered for real Indian households — legible typography, low-bandwidth speed, and regional language clarity.',
  },
  {
    num: '05',
    wide: false,
    title: 'One Accountable Direct Line',
    desc: 'Real people answer when communities call. Reach our unified coordination desk directly on +91 98423 31677.',
  },
];

export const IMPACT_STATS = [
  {
    value: '4',
    label: 'Core Businesses',
    note: 'Community Apps, Food Processing, Tours & Travels, Health Care',
  },
  {
    value: '4',
    label: 'Flagship Platforms',
    note: 'Vernacular digital tools built for daily utility',
  },
  {
    value: '5★',
    label: 'Quality Charter',
    note: 'Zero-compromise safety, purity & care',
  },
  {
    value: '24/7',
    label: 'Direct Coordination',
    note: 'Unified community desk · 98423 31677',
  },
];

export const COMMUNITY_VOICES = [
  {
    sector: 'Food Processing · Annapurna Connect',
    quote:
      'Our housing society switched to Pan India’s bulk spice and pulse packs six months ago. Every pouch carries the mill date, and the aroma is unmistakable.',
    author: 'Meenakshi Sundaram',
    role: 'Resident Co-op Coordinator, Coimbatore',
  },
  {
    sector: 'Tours & Travels · YatraMitra Sangam',
    quote:
      'Organizing a 34-member senior citizens pilgrimage used to take weeks of stressful calls. With Pan India’s captain and live route tracker, everyone felt cared for.',
    author: 'Raghavendra Kulkarni',
    role: 'Senior Citizen Cultural Circle, Pune',
  },
  {
    sector: 'Health Care · SwasthyaSetu Care',
    quote:
      'Patients arrive calm because they booked their 15-minute slot from home, and their previous lab charts are already open when they sit down with me.',
    author: 'Dr. Ananya Deshmukh',
    role: 'Primary Care Physician, Nagpur Clinic',
  },
];
