import { computeQuote, getMaterial, normalizeMode, formatMoney } from './trade';

const base = {
  materialId: 'tmt-steel',
  gradeId: 'fe500d',
  quantity: 25,
  originId: 'raipur',
  destId: 'dubai',
  modeId: 'sea',
  incoterm: 'CIF',
};

describe('quality and quantity pricing', () => {
  test('premium quality raises goods value relative to standard grade', () => {
    const standard = computeQuote(base);
    const premium = computeQuote({ ...base, gradeId: 'fe550d' });
    const economy = computeQuote({ ...base, gradeId: 'fe500' });
    expect(premium.goodsValue).toBeGreaterThan(standard.goodsValue);
    expect(economy.goodsValue).toBeLessThan(standard.goodsValue);
    expect(premium.qualityAdj).toBeGreaterThan(0);
    expect(economy.qualityAdj).toBeLessThan(0);
  });

  test('larger quantities unlock volume tiers and lower the unit price', () => {
    const small = computeQuote({ ...base, quantity: 5 });
    const mid = computeQuote({ ...base, quantity: 60 });
    const large = computeQuote({ ...base, quantity: 200 });
    expect(small.tier.discount).toBe(0);
    expect(mid.tier.discount).toBe(0.04);
    expect(large.tier.discount).toBe(0.065);
    expect(mid.unitPrice).toBeLessThan(small.unitPrice);
    expect(large.unitPrice).toBeLessThan(mid.unitPrice);
    expect(mid.volumeDiscount).toBeLessThan(0);
  });

  test('sell side returns a net payout below the gross offer with a volume premium', () => {
    const quote = computeQuote({ ...base, quantity: 60 });
    expect(quote.offer.grossOffer).toBeGreaterThan(quote.goodsValue);
    expect(quote.offer.platformFee).toBeGreaterThan(0);
    expect(quote.offer.netPayout).toBe(quote.offer.grossOffer - quote.offer.platformFee);
  });
});

describe('routing, freight and import logic', () => {
  test('domestic route uses road/rail, has no duty and applies domestic tax', () => {
    const quote = computeQuote({ ...base, destId: 'mumbai', modeId: 'road' });
    expect(quote.international).toBe(false);
    expect(quote.mode.id).toBe('road');
    expect(quote.charges.duty).toBe(0);
    expect(quote.charges.originHandling).toBe(0);
    expect(quote.charges.freight).toBeGreaterThan(0);
    expect(quote.charges.tax).toBeGreaterThan(0);
    expect(quote.landedTotal).toBeGreaterThan(quote.goodsValue);
  });

  test('cross-border route applies destination duty and tax on the CIF value', () => {
    const quote = computeQuote({ ...base, destId: 'new-york', modeId: 'sea' });
    const cif = quote.goodsValue + quote.charges.freight + quote.charges.insurance;
    expect(quote.international).toBe(true);
    expect(quote.dutyRate).toBe(0.25);
    expect(quote.charges.duty).toBe(Math.round(cif * 0.25));
    expect(quote.charges.originHandling).toBeGreaterThan(0);
    expect(quote.dutyNote).toMatch(/Section 232/);
  });

  test('international routes normalise road/rail to sea and domestic normalises sea/air to road', () => {
    expect(normalizeMode('road', 'raipur', 'dubai')).toBe('sea');
    expect(normalizeMode('air', 'raipur', 'dubai')).toBe('air');
    expect(normalizeMode('sea', 'raipur', 'mumbai')).toBe('road');
    expect(normalizeMode('rail', 'raipur', 'mumbai')).toBe('rail');
  });

  test('air freight is faster but costlier than sea for the same cargo', () => {
    const sea = computeQuote({ ...base, modeId: 'sea' });
    const air = computeQuote({ ...base, modeId: 'air' });
    expect(air.transitDays).toBeLessThan(sea.transitDays);
    expect(air.charges.freight).toBeGreaterThan(sea.charges.freight);
  });

  test('incoterm changes who covers each charge, never the landed total', () => {
    const cif = computeQuote({ ...base, incoterm: 'CIF' });
    const exw = computeQuote({ ...base, incoterm: 'EXW' });
    const ddp = computeQuote({ ...base, incoterm: 'DDP' });
    expect(cif.landedTotal).toBe(exw.landedTotal);
    expect(cif.landedTotal).toBe(ddp.landedTotal);
    expect(cif.sellerCovers.freight).toBe(true);
    expect(cif.sellerCovers.duty).toBeUndefined();
    expect(exw.sellerCovers.freight).toBeUndefined();
    expect(ddp.sellerCovers.duty).toBe(true);
  });

  test('zero quantity produces a zero quote instead of NaN', () => {
    const quote = computeQuote({ ...base, quantity: 0 });
    expect(quote.goodsValue).toBe(0);
    expect(quote.landedTotal).toBe(0);
    expect(Number.isFinite(quote.landedPerUnit)).toBe(true);
  });
});

describe('formatting and catalogue', () => {
  test('money formats in the selected currency', () => {
    expect(formatMoney(1000, 'USD')).toContain('1,000');
    expect(formatMoney(1000, 'INR')).toMatch(/₹|INR/);
  });

  test('every material exposes three graded qualities and increasing tier thresholds', () => {
    ['tmt-steel', 'cement-opc', 'copper-cathode'].forEach((id) => {
      const material = getMaterial(id);
      expect(material.grades).toHaveLength(3);
      const mins = material.tiers.map((tier) => tier.min);
      expect([...mins].sort((a, b) => a - b)).toEqual(mins);
      expect(material.maxOrder).toBeLessThanOrEqual(material.stock);
    });
  });
});
