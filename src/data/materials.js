// Static market, geography and logistics data for the ICube Materials Desk.

export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1, locale: 'en-US', name: 'US Dollar' },
  INR: { code: 'INR', symbol: '₹', rate: 83.2, locale: 'en-IN', name: 'Indian Rupee' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, locale: 'de-DE', name: 'Euro' },
  AED: { code: 'AED', symbol: 'AED', rate: 3.67, locale: 'en-AE', name: 'UAE Dirham' },
};

// Destination-country import rules.
// `duties` is the import duty rate keyed by the material's duty class.
// `taxRate` is the VAT/GST/consumption tax applied on the duty-paid value.
export const COUNTRIES = {
  IN: {
    code: 'IN',
    name: 'India',
    taxRate: 0.18,
    taxLabel: 'GST (IGST)',
    clearanceFee: 120,
    duties: { metals: 0.075, construction: 0.1, agri: 0.3, softs: 0.1 },
  },
  AE: {
    code: 'AE',
    name: 'United Arab Emirates',
    taxRate: 0.05,
    taxLabel: 'VAT',
    clearanceFee: 140,
    duties: { metals: 0.05, construction: 0.05, agri: 0.05, softs: 0.05 },
  },
  US: {
    code: 'US',
    name: 'United States',
    taxRate: 0,
    taxLabel: 'Sales tax',
    clearanceFee: 185,
    duties: { metals: 0.25, construction: 0.1, agri: 0.06, softs: 0.08 },
    dutyNotes: {
      metals: 'Includes the 25% Section 232 tariff on steel & aluminium.',
    },
  },
  DE: {
    code: 'DE',
    name: 'Germany',
    taxRate: 0.19,
    taxLabel: 'VAT',
    clearanceFee: 170,
    duties: { metals: 0, construction: 0, agri: 0.08, softs: 0 },
  },
  GB: {
    code: 'GB',
    name: 'United Kingdom',
    taxRate: 0.2,
    taxLabel: 'VAT',
    clearanceFee: 165,
    duties: { metals: 0, construction: 0, agri: 0.06, softs: 0 },
  },
  VN: {
    code: 'VN',
    name: 'Vietnam',
    taxRate: 0.1,
    taxLabel: 'VAT',
    clearanceFee: 130,
    duties: { metals: 0.05, construction: 0.08, agri: 0.1, softs: 0.05 },
  },
  SG: {
    code: 'SG',
    name: 'Singapore',
    taxRate: 0.09,
    taxLabel: 'GST',
    clearanceFee: 110,
    duties: { metals: 0, construction: 0, agri: 0, softs: 0 },
  },
  CN: {
    code: 'CN',
    name: 'China',
    taxRate: 0.13,
    taxLabel: 'VAT',
    clearanceFee: 150,
    duties: { metals: 0.06, construction: 0.08, agri: 0.12, softs: 0.06 },
  },
  JP: {
    code: 'JP',
    name: 'Japan',
    taxRate: 0.1,
    taxLabel: 'Consumption tax',
    clearanceFee: 150,
    duties: { metals: 0.02, construction: 0.03, agri: 0.06, softs: 0.02 },
  },
};

export const CITIES = [
  // India
  { id: 'raipur', name: 'Raipur', country: 'IN', lat: 21.2514, lng: 81.6296 },
  { id: 'mumbai', name: 'Mumbai', country: 'IN', lat: 19.076, lng: 72.8777 },
  { id: 'new-delhi', name: 'New Delhi', country: 'IN', lat: 28.6139, lng: 77.209 },
  { id: 'chennai', name: 'Chennai', country: 'IN', lat: 13.0827, lng: 80.2707 },
  { id: 'ahmedabad', name: 'Ahmedabad', country: 'IN', lat: 23.0225, lng: 72.5714 },
  { id: 'kolkata', name: 'Kolkata', country: 'IN', lat: 22.5726, lng: 88.3639 },
  { id: 'pune', name: 'Pune', country: 'IN', lat: 18.5204, lng: 73.8567 },
  { id: 'surat', name: 'Surat', country: 'IN', lat: 21.1702, lng: 72.8311 },
  { id: 'bengaluru', name: 'Bengaluru', country: 'IN', lat: 12.9716, lng: 77.5946 },
  { id: 'kochi', name: 'Kochi', country: 'IN', lat: 9.9312, lng: 76.2673 },
  { id: 'ludhiana', name: 'Ludhiana', country: 'IN', lat: 30.901, lng: 75.8573 },
  { id: 'jaipur', name: 'Jaipur', country: 'IN', lat: 26.9124, lng: 75.7873 },
  // UAE
  { id: 'dubai', name: 'Dubai', country: 'AE', lat: 25.2048, lng: 55.2708 },
  { id: 'abu-dhabi', name: 'Abu Dhabi', country: 'AE', lat: 24.4539, lng: 54.3773 },
  { id: 'sharjah', name: 'Sharjah', country: 'AE', lat: 25.3463, lng: 55.4209 },
  // United States
  { id: 'houston', name: 'Houston', country: 'US', lat: 29.7604, lng: -95.3698 },
  { id: 'new-york', name: 'New York', country: 'US', lat: 40.7128, lng: -74.006 },
  { id: 'los-angeles', name: 'Los Angeles', country: 'US', lat: 34.0522, lng: -118.2437 },
  { id: 'chicago', name: 'Chicago', country: 'US', lat: 41.8781, lng: -87.6298 },
  // Germany
  { id: 'hamburg', name: 'Hamburg', country: 'DE', lat: 53.5511, lng: 9.9937 },
  { id: 'munich', name: 'Munich', country: 'DE', lat: 48.1351, lng: 11.582 },
  { id: 'frankfurt', name: 'Frankfurt', country: 'DE', lat: 50.1109, lng: 8.6821 },
  { id: 'berlin', name: 'Berlin', country: 'DE', lat: 52.52, lng: 13.405 },
  // United Kingdom
  { id: 'london', name: 'London', country: 'GB', lat: 51.5074, lng: -0.1278 },
  { id: 'birmingham', name: 'Birmingham', country: 'GB', lat: 52.4862, lng: -1.8904 },
  { id: 'felixstowe', name: 'Felixstowe', country: 'GB', lat: 51.9617, lng: 1.3513 },
  // Vietnam
  { id: 'ho-chi-minh', name: 'Ho Chi Minh City', country: 'VN', lat: 10.8231, lng: 106.6297 },
  { id: 'hanoi', name: 'Hanoi', country: 'VN', lat: 21.0278, lng: 105.8342 },
  { id: 'hai-phong', name: 'Hai Phong', country: 'VN', lat: 20.8449, lng: 106.6881 },
  // Singapore
  { id: 'singapore', name: 'Singapore', country: 'SG', lat: 1.3521, lng: 103.8198 },
  // China
  { id: 'shanghai', name: 'Shanghai', country: 'CN', lat: 31.2304, lng: 121.4737 },
  { id: 'ningbo', name: 'Ningbo', country: 'CN', lat: 29.8683, lng: 121.544 },
  { id: 'shenzhen', name: 'Shenzhen', country: 'CN', lat: 22.5431, lng: 114.0579 },
  { id: 'guangzhou', name: 'Guangzhou', country: 'CN', lat: 23.1291, lng: 113.2644 },
  // Japan
  { id: 'tokyo', name: 'Tokyo', country: 'JP', lat: 35.6762, lng: 139.6503 },
  { id: 'osaka', name: 'Osaka', country: 'JP', lat: 34.6937, lng: 135.5023 },
  { id: 'yokohama', name: 'Yokohama', country: 'JP', lat: 35.4437, lng: 139.638 },
];

// Shipping modes. Domestic routes use road / rail; cross-border routes use sea / air.
// ratePerKgKm is USD per chargeable kg per route km.
export const SHIP_MODES = {
  road: {
    id: 'road',
    label: 'Road',
    tagline: 'Full truck load',
    icon: 'truck',
    domestic: true,
    routeFactor: 1.25,
    speedKmDay: 620,
    baseDays: 0.7,
    ratePerKgKm: 0.000042,
    baseFee: 70,
    minFee: 120,
    terminalFee: 30,
    capacityKg: 9000,
    loadLabel: 'trucks',
  },
  rail: {
    id: 'rail',
    label: 'Rail',
    tagline: 'Rake / wagon load',
    icon: 'train',
    domestic: true,
    routeFactor: 1.2,
    speedKmDay: 520,
    baseDays: 1.1,
    ratePerKgKm: 0.000026,
    baseFee: 140,
    minFee: 220,
    terminalFee: 70,
    capacityKg: 58000,
    loadLabel: 'rail wagons',
  },
  sea: {
    id: 'sea',
    label: 'Sea freight',
    tagline: 'FCL / LCL ocean',
    icon: 'ship',
    domestic: false,
    routeFactor: 1.35,
    speedKmDay: 620,
    baseDays: 4.5,
    borderDays: 1,
    ratePerKgKm: 0.000014,
    baseFee: 520,
    minFee: 780,
    terminalFee: 380,
    capacityKg: 21000,
    loadLabel: '20 ft boxes',
  },
  air: {
    id: 'air',
    label: 'Air freight',
    tagline: 'Express cargo',
    icon: 'plane',
    domestic: false,
    routeFactor: 1.07,
    speedKmDay: 4200,
    baseDays: 1,
    borderDays: 0.5,
    ratePerKgKm: 0.00028,
    baseFee: 180,
    minFee: 320,
    terminalFee: 140,
    capacityKg: 4500,
    loadLabel: 'freighter pallets',
  },
};

export const INCOTERMS = {
  EXW: { id: 'EXW', name: 'Ex Works', blurb: 'Buyer collects at origin and arranges every leg.' },
  FOB: { id: 'FOB', name: 'Free On Board', blurb: 'Seller clears export & loads; buyer arranges freight onward.' },
  CIF: { id: 'CIF', name: 'Cost, Insurance & Freight', blurb: 'Seller pays origin handling, freight and transit insurance.' },
  DDP: { id: 'DDP', name: 'Delivered Duty Paid', blurb: 'Seller delivers to destination with duty & taxes included.' },
};

/* ------------------------------------------------------------------ */
/* Deterministic sparkline series (ends at base price, % level scale). */
/* ------------------------------------------------------------------ */

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

function seeded(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildSpark(id, changePct, points = 32) {
  const rand = seeded(hashString(id));
  const drifts = [];
  let drift = 0;
  for (let i = 0; i < points; i += 1) {
    drift = drift * 0.72 + (rand() - 0.5) * 1.5;
    drifts.push(drift);
  }
  const start = 100;
  const end = 100 + changePct;
  return drifts.map((noise, i) => {
    const t = i / (points - 1);
    const value = start + (end - start) * t + noise * Math.sin(Math.PI * t);
    return Math.round(value * 100) / 100;
  });
}

const DEFAULT_TIERS = [
  { min: 0, discount: 0 },
  { min: 10, discount: 0.02 },
  { min: 50, discount: 0.04 },
  { min: 150, discount: 0.065 },
];

const RAW_MATERIALS = [
  {
    id: 'tmt-steel',
    name: 'TMT Steel Bars',
    shortName: 'TMT Steel',
    symbol: 'Fe',
    category: 'Metals',
    unit: 'MT',
    basePrice: 685,
    stock: 4200,
    maxOrder: 600,
    originCityId: 'raipur',
    hsCode: '7214.20',
    dutyClass: 'metals',
    weightKgPerUnit: 1000,
    accent: '#f6b35a',
    changePct: 1.24,
    summary: 'BIS-certified construction rebar, mill test certificate included.',
    grades: [
      { id: 'fe550d', label: 'Fe 550D', score: 98, multiplier: 1.08, note: 'High-tensile, BIS certified' },
      { id: 'fe500d', label: 'Fe 500D', score: 94, multiplier: 1.0, note: 'Standard construction grade' },
      { id: 'fe500', label: 'Fe 500', score: 88, multiplier: 0.93, note: 'Value grade, light structures' },
    ],
    tiers: DEFAULT_TIERS,
  },
  {
    id: 'hr-coil',
    name: 'HR Steel Coils',
    shortName: 'HR Coils',
    symbol: 'HR',
    category: 'Metals',
    unit: 'MT',
    basePrice: 612,
    stock: 2800,
    maxOrder: 400,
    originCityId: 'mumbai',
    hsCode: '7208.39',
    dutyClass: 'metals',
    weightKgPerUnit: 1000,
    accent: '#d7dce7',
    changePct: -0.42,
    summary: 'Hot-rolled coils for fabrication, pipes and white goods.',
    grades: [
      { id: 'prime-e350', label: 'Prime E350', score: 97, multiplier: 1.07, note: 'Low-alloy structural' },
      { id: 'commercial-e250', label: 'Commercial E250', score: 93, multiplier: 1.0, note: 'General fabrication' },
      { id: 'mill-edge-b', label: 'Mill-edge B', score: 88, multiplier: 0.92, note: 'Seconds & surplus' },
    ],
    tiers: DEFAULT_TIERS,
  },
  {
    id: 'copper-cathode',
    name: 'Copper Cathodes',
    shortName: 'Copper',
    symbol: 'Cu',
    category: 'Metals',
    unit: 'MT',
    basePrice: 9120,
    stock: 640,
    maxOrder: 120,
    originCityId: 'mumbai',
    hsCode: '7403.11',
    dutyClass: 'metals',
    weightKgPerUnit: 1000,
    accent: '#ff9f6e',
    changePct: 0.86,
    summary: 'Refined cathode bundles for wire, rods and foils.',
    grades: [
      { id: 'lme-a', label: 'LME Grade A', score: 99, multiplier: 1.06, note: '99.99% Cu, LME registered' },
      { id: 'grade-a', label: 'Grade A', score: 95, multiplier: 1.0, note: '99.97% Cu, cathode sheets' },
      { id: 'grade-b', label: 'Grade B', score: 89, multiplier: 0.92, note: 'Refined B, wire drawing' },
    ],
    tiers: [
      { min: 0, discount: 0 },
      { min: 5, discount: 0.015 },
      { min: 25, discount: 0.03 },
      { min: 75, discount: 0.05 },
    ],
  },
  {
    id: 'aluminium-ingot',
    name: 'Aluminium Ingots',
    shortName: 'Aluminium',
    symbol: 'Al',
    category: 'Metals',
    unit: 'MT',
    basePrice: 2465,
    stock: 1250,
    maxOrder: 300,
    originCityId: 'pune',
    hsCode: '7601.10',
    dutyClass: 'metals',
    weightKgPerUnit: 1000,
    accent: '#8ec5ff',
    changePct: -0.31,
    summary: 'Primary and secondary ingots for extrusion and casting.',
    grades: [
      { id: 'a8', label: 'A8 99.85%', score: 98, multiplier: 1.07, note: 'Primary high-purity ingot' },
      { id: 'a7', label: 'A7 99.7%', score: 94, multiplier: 1.0, note: 'Standard primary ingot' },
      { id: 'adc12', label: 'ADC12 Alloy', score: 89, multiplier: 0.93, note: 'Die-casting secondary alloy' },
    ],
    tiers: DEFAULT_TIERS,
  },
  {
    id: 'cement-opc',
    name: 'Cement OPC',
    shortName: 'Cement',
    symbol: 'Ce',
    category: 'Construction',
    unit: 'MT',
    basePrice: 56,
    stock: 18000,
    maxOrder: 4000,
    originCityId: 'surat',
    hsCode: '2523.29',
    dutyClass: 'construction',
    weightKgPerUnit: 1000,
    accent: '#b7a99a',
    changePct: 0.52,
    summary: 'Bulk cement in 50 kg bags or bulkers, plant fresh.',
    grades: [
      { id: 'opc53', label: 'OPC 53 Grade', score: 96, multiplier: 1.05, note: 'High early strength' },
      { id: 'ppc', label: 'PPC', score: 92, multiplier: 1.0, note: 'Fly-ash blended, durable' },
      { id: 'opc43', label: 'OPC 43 Grade', score: 88, multiplier: 0.94, note: 'General construction' },
    ],
    tiers: [
      { min: 0, discount: 0 },
      { min: 100, discount: 0.02 },
      { min: 500, discount: 0.04 },
      { min: 2000, discount: 0.07 },
    ],
  },
  {
    id: 'natural-rubber',
    name: 'Natural Rubber',
    shortName: 'Rubber',
    symbol: 'Ru',
    category: 'Softs',
    unit: 'MT',
    basePrice: 1640,
    stock: 380,
    maxOrder: 150,
    originCityId: 'kochi',
    hsCode: '4001.21',
    dutyClass: 'softs',
    weightKgPerUnit: 1000,
    accent: '#9be29b',
    changePct: 1.72,
    summary: 'Ribbed smoked sheets and block rubber, moisture tested.',
    grades: [
      { id: 'rss1', label: 'RSS 1', score: 97, multiplier: 1.08, note: 'Premium smoked sheet' },
      { id: 'rss4', label: 'RSS 4', score: 93, multiplier: 1.0, note: 'Industrial standard' },
      { id: 'tsr20', label: 'TS R20', score: 89, multiplier: 0.92, note: 'Block rubber, tyre grade' },
    ],
    tiers: [
      { min: 0, discount: 0 },
      { min: 10, discount: 0.02 },
      { min: 50, discount: 0.04 },
      { min: 120, discount: 0.065 },
    ],
  },
  {
    id: 'cotton',
    name: 'Raw Cotton',
    shortName: 'Cotton',
    symbol: 'Ct',
    category: 'Agri',
    unit: 'MT',
    basePrice: 1485,
    stock: 920,
    maxOrder: 300,
    originCityId: 'ahmedabad',
    hsCode: '5201.00',
    dutyClass: 'agri',
    weightKgPerUnit: 1000,
    accent: '#f1e4c8',
    changePct: -0.64,
    summary: 'Ginned cotton bales, staple length and micronaire certified.',
    grades: [
      { id: 'dch32', label: 'DCH-32', score: 98, multiplier: 1.1, note: 'Extra-long staple' },
      { id: 'shankar6', label: 'Shankar-6', score: 93, multiplier: 1.0, note: 'Benchmark medium staple' },
      { id: 'mcu5', label: 'MCU-5', score: 89, multiplier: 0.94, note: 'Long staple, fine count' },
    ],
    tiers: DEFAULT_TIERS,
  },
  {
    id: 'iron-ore',
    name: 'Iron Ore Fines',
    shortName: 'Iron Ore',
    symbol: 'Or',
    category: 'Metals',
    unit: 'MT',
    basePrice: 118,
    stock: 26000,
    maxOrder: 5000,
    originCityId: 'kolkata',
    hsCode: '2601.11',
    dutyClass: 'metals',
    weightKgPerUnit: 1000,
    accent: '#c98f6b',
    changePct: 0.38,
    summary: 'Hematite fines, Fe content and moisture assayed per lot.',
    grades: [
      { id: 'fe65', label: 'Fe 65%', score: 98, multiplier: 1.1, note: 'High-grade sinter feed' },
      { id: 'fe62', label: 'Fe 62%', score: 94, multiplier: 1.0, note: 'Benchmark 62% Fe fines' },
      { id: 'fe58', label: 'Fe 58%', score: 88, multiplier: 0.9, note: 'Lower-grade blending ore' },
    ],
    tiers: [
      { min: 0, discount: 0 },
      { min: 500, discount: 0.02 },
      { min: 2000, discount: 0.045 },
      { min: 10000, discount: 0.08 },
    ],
  },
  {
    id: 'teak-timber',
    name: 'Teak Timber',
    shortName: 'Teak',
    symbol: 'Ti',
    category: 'Softs',
    unit: 'm³',
    basePrice: 438,
    stock: 1450,
    maxOrder: 400,
    originCityId: 'kochi',
    hsCode: '4407.29',
    dutyClass: 'softs',
    weightKgPerUnit: 650,
    accent: '#e0b070',
    changePct: 0.95,
    summary: 'Kiln-dried sawn teak, moisture below 12%, FSC lots available.',
    grades: [
      { id: 'timber-a', label: 'Grade A', score: 97, multiplier: 1.12, note: 'Clear, furniture grade' },
      { id: 'timber-b', label: 'Grade B', score: 93, multiplier: 1.0, note: 'Minor knots, joinery' },
      { id: 'timber-c', label: 'Grade C', score: 87, multiplier: 0.86, note: 'Construction & framing' },
    ],
    tiers: [
      { min: 0, discount: 0 },
      { min: 20, discount: 0.02 },
      { min: 100, discount: 0.04 },
      { min: 400, discount: 0.07 },
    ],
  },
  {
    id: 'basmati-rice',
    name: 'Basmati Rice',
    shortName: 'Basmati',
    symbol: 'Ba',
    category: 'Agri',
    unit: 'MT',
    basePrice: 1025,
    stock: 3100,
    maxOrder: 800,
    originCityId: 'new-delhi',
    hsCode: '1006.30',
    dutyClass: 'agri',
    weightKgPerUnit: 1000,
    accent: '#f4e8a8',
    changePct: 0.18,
    summary: 'Aged long-grain basmati in 25 kg bags or jumbo bags.',
    grades: [
      { id: '1121-steam', label: '1121 Steam', score: 98, multiplier: 1.08, note: 'Extra-long grain, aged 12 months' },
      { id: '1121-sella', label: '1121 Sella', score: 94, multiplier: 1.0, note: 'Parboiled golden grain' },
      { id: 'pusa-1509', label: 'Pusa 1509', score: 90, multiplier: 0.94, note: 'Value long-grain variety' },
    ],
    tiers: [
      { min: 0, discount: 0 },
      { min: 10, discount: 0.015 },
      { min: 50, discount: 0.035 },
      { min: 200, discount: 0.06 },
    ],
  },
];

export const MATERIALS = RAW_MATERIALS.map((material) => ({
  ...material,
  spark: buildSpark(material.id, material.changePct),
}));

export const CITIES_BY_COUNTRY = CITIES.reduce((acc, city) => {
  if (!acc[city.country]) acc[city.country] = [];
  acc[city.country].push(city);
  return acc;
}, {});
