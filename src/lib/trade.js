// Pure business logic for quality/quantity pricing, freight, import duty and orders.

import {
  CITIES,
  COUNTRIES,
  CURRENCIES,
  INCOTERMS,
  MATERIALS,
  SHIP_MODES,
} from '../data/materials';

export const BID_SPREAD = 0.025; // platform spread when buying from a seller
export const PACKAGING_FACTOR = 1.06; // packaging / pallet weight uplift
export const INSURANCE_RATE = 0.005; // transit insurance, % of goods + freight

const CITY_MAP = Object.fromEntries(CITIES.map((city) => [city.id, city]));
const MATERIAL_MAP = Object.fromEntries(MATERIALS.map((material) => [material.id, material]));

export const getCity = (id) => CITY_MAP[id] || CITIES[0];
export const getMaterial = (id) => MATERIAL_MAP[id] || MATERIALS[0];
export const getCountry = (code) => COUNTRIES[code] || COUNTRIES.IN;
export const getMode = (id) => SHIP_MODES[id] || SHIP_MODES.road;
export const citiesOfCountry = (code) => CITIES.filter((city) => city.country === code);

export function getGrade(material, gradeId) {
  return material.grades.find((grade) => grade.id === gradeId) || material.grades[0];
}

export function getTier(material, quantity) {
  const tiers = [...material.tiers].sort((a, b) => a.min - b.min);
  let active = tiers[0];
  for (const tier of tiers) {
    if (quantity >= tier.min) active = tier;
  }
  return active;
}

export function getNextTier(material, quantity) {
  const tiers = [...material.tiers].sort((a, b) => a.min - b.min);
  return tiers.find((tier) => tier.min > quantity) || null;
}

export function clampQuantity(material, value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 1;
  return Math.min(material.maxOrder, Math.max(1, Math.floor(number)));
}

export function isInternational(originId, destId) {
  return getCity(originId).country !== getCity(destId).country;
}

export function normalizeMode(modeId, originId, destId) {
  const crossBorder = isInternational(originId, destId);
  const mode = getMode(modeId);
  if (Boolean(mode.domestic) === Boolean(!crossBorder)) return mode.id;
  return crossBorder ? 'sea' : 'road';
}

export function haversineKm(a, b) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const earthKm = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * earthKm * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function computeDistanceKm(a, b, mode) {
  if (a.id === b.id) return 35;
  return Math.max(35, haversineKm(a, b) * mode.routeFactor);
}

const INCOTERM_COVER = {
  EXW: {},
  FOB: { originHandling: true },
  CIF: { originHandling: true, freight: true, insurance: true },
  DDP: {
    originHandling: true,
    freight: true,
    insurance: true,
    duty: true,
    tax: true,
    destCharges: true,
  },
};

/**
 * Price a material trade plus the full logistics / import landed cost.
 * Returns a complete, deterministic quote for the given inputs.
 */
export function computeQuote({
  materialId,
  gradeId,
  quantity,
  originId,
  destId,
  modeId,
  incoterm = 'CIF',
}) {
  const material = getMaterial(materialId);
  const grade = getGrade(material, gradeId);
  const qty = Math.max(0, Number(quantity) || 0);
  const tier = getTier(material, qty);
  const origin = getCity(originId);
  const dest = getCity(destId);
  const originCountry = getCountry(origin.country);
  const destCountry = getCountry(dest.country);
  const crossBorder = origin.country !== dest.country;
  const activeModeId = normalizeMode(modeId, origin.id, dest.id);
  const mode = getMode(activeModeId);
  const activeIncoterm = crossBorder ? (INCOTERMS[incoterm] ? incoterm : 'CIF') : 'DDP';
  const incotermInfo =
    INCOTERMS[activeIncoterm] || { id: 'DDP', name: 'Delivered Duty Paid', blurb: '' };

  // --- Quality & quantity pricing -------------------------------------
  const baseAmount = material.basePrice * qty;
  const qualityAdj = baseAmount * (grade.multiplier - 1);
  const preVolume = baseAmount + qualityAdj;
  const volumeDiscount = -(preVolume * tier.discount);
  const goodsValue = Math.round(baseAmount + qualityAdj + volumeDiscount);
  const unitPrice = qty > 0 ? goodsValue / qty : 0;

  // Seller-side bid: same quality price, volume acts as a premium, minus spread.
  const grossOffer = Math.round(preVolume * (1 + tier.discount));
  const platformFee = Math.round(grossOffer * BID_SPREAD);
  const netPayout = grossOffer - platformFee;

  // --- Freight & transit ----------------------------------------------
  const distanceKm = qty > 0 ? Math.round(computeDistanceKm(origin, dest, mode)) : 0;
  const chargeableKg = Math.ceil(qty * material.weightKgPerUnit * PACKAGING_FACTOR);
  const transitDays =
    qty > 0
      ? Math.max(
          1,
          Math.ceil(
            mode.baseDays +
              distanceKm / mode.speedKmDay +
              (crossBorder ? mode.borderDays || 0 : 0),
          ),
        )
      : 0;
  const freight =
    qty > 0
      ? Math.max(mode.minFee, Math.round(mode.baseFee + chargeableKg * distanceKm * mode.ratePerKgKm))
      : 0;
  const loads = qty > 0 ? Math.max(1, chargeableKg / mode.capacityKg) : 0;

  // --- Trade costs, duty & landed cost --------------------------------
  const originHandling = crossBorder && qty > 0 ? Math.max(90, Math.round(goodsValue * 0.006)) : 0;
  const insurance = qty > 0 ? Math.round((goodsValue + freight) * INSURANCE_RATE) : 0;
  const cifValue = goodsValue + freight + insurance;
  const dutyRate = crossBorder ? destCountry.duties[material.dutyClass] ?? 0.05 : 0;
  const duty = crossBorder ? Math.round(cifValue * dutyRate) : 0;
  const taxRate = destCountry.taxRate;
  const tax = Math.round((crossBorder ? cifValue + duty : goodsValue + freight) * taxRate);
  const destCharges =
    qty > 0
      ? Math.round(
          mode.terminalFee +
            (crossBorder ? destCountry.clearanceFee + (duty > 0 ? 45 : 0) : 0) +
            Math.max(40, goodsValue * 0.003),
        )
      : 0;

  const charges = { originHandling, freight, insurance, duty, tax, destCharges };
  const logisticsTotal = originHandling + freight + insurance + duty + tax + destCharges;
  const landedTotal = goodsValue + logisticsTotal;
  const landedPerUnit = qty > 0 ? landedTotal / qty : 0;
  const sellerCovers = crossBorder ? INCOTERM_COVER[activeIncoterm] : INCOTERM_COVER.DDP;

  return {
    material,
    grade,
    quantity: qty,
    tier,
    baseAmount: Math.round(baseAmount),
    qualityAdj: Math.round(qualityAdj),
    volumeDiscount: Math.round(volumeDiscount),
    preVolume: Math.round(preVolume),
    goodsValue,
    unitPrice,
    offer: { grossOffer, platformFee, netPayout, volumeBonus: grossOffer - Math.round(preVolume) },
    origin,
    dest,
    originCountry,
    destCountry,
    international: crossBorder,
    mode,
    incoterm: activeIncoterm,
    incotermInfo,
    distanceKm,
    transitDays,
    chargeableKg,
    loads,
    dutyRate,
    taxRate,
    taxLabel: destCountry.taxLabel,
    dutyNote: crossBorder ? destCountry.dutyNotes?.[material.dutyClass] || null : null,
    charges,
    logisticsTotal,
    landedTotal,
    landedPerUnit,
    sellerCovers,
    eta: new Date(Date.now() + transitDays * 86400000).toISOString(),
  };
}

/* ------------------------------------------------------------------ */
/* Charging line metadata (shared by trade desk, shipment planner, PiP) */
/* ------------------------------------------------------------------ */

export const CHARGE_LABELS = {
  originHandling: 'Origin handling & docs',
  freight: 'Freight',
  insurance: 'Transit insurance',
  duty: 'Import duty',
  tax: 'Import tax',
  destCharges: 'Clearance, handling & last mile',
};

export function chargeRows(quote) {
  const { charges, mode, international, destCountry, dutyRate, taxRate, taxLabel } = quote;
  const rows = [];
  rows.push({ key: 'freight', label: `${mode.label}`, value: charges.freight });
  rows.push({ key: 'insurance', label: CHARGE_LABELS.insurance, value: charges.insurance });
  if (international) {
    rows.push({ key: 'originHandling', label: CHARGE_LABELS.originHandling, value: charges.originHandling, note: 'Export packaging, loading & documents' });
    rows.push({
      key: 'duty',
      label: `${CHARGE_LABELS.duty} · ${destCountry.name} (${formatPct(dutyRate)})`,
      value: charges.duty,
      note: quote.dutyNote || `HS ${quote.material.hsCode}`,
    });
    rows.push({
      key: 'tax',
      label: `${taxLabel} (${formatPct(taxRate)})`,
      value: charges.tax,
      note: 'Applied on duty-paid CIF value',
    });
  } else {
    rows.push({
      key: 'tax',
      label: `${taxLabel} (${formatPct(taxRate)})`,
      value: charges.tax,
      note: 'Domestic GST/VAT on goods + freight',
    });
  }
  rows.push({ key: 'destCharges', label: CHARGE_LABELS.destCharges, value: charges.destCharges });
  if (international) {
    // Lead with origin handling for cross-border orders.
    rows.sort((a, b) => (a.key === 'originHandling' ? -1 : b.key === 'originHandling' ? 1 : 0));
  }
  return rows.filter((row) => row.value > 0 || row.key === 'freight');
}

/* ------------------------------------------------------------------ */
/* Formatting helpers                                                  */
/* ------------------------------------------------------------------ */

export function formatPct(rate, digits = 2) {
  const pct = rate * 100;
  const rounded = Number(pct.toFixed(digits));
  return `${rounded}%`;
}

export function formatMoney(usd, currency = 'USD', options = {}) {
  const meta = CURRENCIES[currency] || CURRENCIES.USD;
  const raw = (Number(usd) || 0) * meta.rate;
  const abs = Math.abs(raw);
  const decimals =
    options.decimals !== undefined ? options.decimals : abs >= 1000 ? 0 : 2;
  try {
    return new Intl.NumberFormat(meta.locale, {
      style: 'currency',
      currency: meta.code,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(raw);
  } catch (error) {
    return `${meta.symbol}${raw.toFixed(decimals)}`;
  }
}

export function signedMoney(usd, currency = 'USD') {
  const value = Number(usd) || 0;
  const sign = value > 0 ? '+' : value < 0 ? '−' : '';
  return `${sign}${formatMoney(Math.abs(value), currency)}`;
}

export function formatQty(quantity, unit) {
  const value = Number(quantity) || 0;
  const text = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(value);
  return `${text} ${unit}`;
}

export function formatNumber(value, digits = 0) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(Number(value) || 0);
}

export function formatDate(iso, withTime = false) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  const base = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  return withTime
    ? `${base}, ${date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`
    : base;
}

/* ------------------------------------------------------------------ */
/* Orders                                                              */
/* ------------------------------------------------------------------ */

export function buildOrderFromQuote(quote, { side, id, status, createdAt = new Date().toISOString() }) {
  const totalUsd = side === 'buy' ? quote.landedTotal : quote.offer.netPayout;
  return {
    id,
    side,
    materialId: quote.material.id,
    gradeId: quote.grade.id,
    quantity: quote.quantity,
    unit: quote.material.unit,
    originId: quote.origin.id,
    destId: quote.dest.id,
    mode: quote.mode.id,
    incoterm: quote.incoterm,
    international: quote.international,
    totalUsd,
    status: status || (side === 'buy' ? 'Confirmed' : 'Settled'),
    createdAt,
  };
}

const SEED_ORDERS = [
  {
    id: 'IC-20486',
    side: 'buy',
    materialId: 'copper-cathode',
    gradeId: 'lme-a',
    quantity: 12,
    originId: 'mumbai',
    destId: 'hamburg',
    mode: 'sea',
    incoterm: 'CIF',
    status: 'In transit',
    daysAgo: 3,
  },
  {
    id: 'IC-20487',
    side: 'sell',
    materialId: 'tmt-steel',
    gradeId: 'fe500d',
    quantity: 80,
    originId: 'raipur',
    destId: 'dubai',
    mode: 'sea',
    incoterm: 'CIF',
    status: 'Settled',
    daysAgo: 2,
  },
  {
    id: 'IC-20488',
    side: 'buy',
    materialId: 'basmati-rice',
    gradeId: '1121-steam',
    quantity: 45,
    originId: 'new-delhi',
    destId: 'new-york',
    mode: 'sea',
    incoterm: 'DDP',
    status: 'Delivered',
    daysAgo: 6,
  },
  {
    id: 'IC-20489',
    side: 'buy',
    materialId: 'cement-opc',
    gradeId: 'opc53',
    quantity: 650,
    originId: 'surat',
    destId: 'chennai',
    mode: 'rail',
    incoterm: 'DDP',
    status: 'In transit',
    daysAgo: 1,
  },
  {
    id: 'IC-20490',
    side: 'sell',
    materialId: 'natural-rubber',
    gradeId: 'rss1',
    quantity: 35,
    originId: 'kochi',
    destId: 'singapore',
    mode: 'sea',
    incoterm: 'FOB',
    status: 'Settled',
    daysAgo: 4,
  },
];

export function buildSeedOrders() {
  return SEED_ORDERS.map((seed) => {
    const createdAt = new Date(Date.now() - seed.daysAgo * 86400000).toISOString();
    const quote = computeQuote({
      materialId: seed.materialId,
      gradeId: seed.gradeId,
      quantity: seed.quantity,
      originId: seed.originId,
      destId: seed.destId,
      modeId: seed.mode,
      incoterm: seed.incoterm,
    });
    return buildOrderFromQuote(quote, {
      side: seed.side,
      id: seed.id,
      status: seed.status,
      createdAt,
    });
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function nextOrderId(orders) {
  const max = orders.reduce((highest, order) => {
    const number = Number(String(order.id).replace(/[^\d]/g, ''));
    return Number.isFinite(number) ? Math.max(highest, number) : highest;
  }, 20480);
  return `IC-${max + 1}`;
}
