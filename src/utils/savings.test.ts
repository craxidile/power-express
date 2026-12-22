import { calculateSavings } from './savings';

const base = { bill: 500000, tariff: 3.95, pattern: 'daytime' as const, discount: 10 };

describe('calculateSavings', () => {
  it('matches the worked example on the page', () => {
    expect(calculateSavings(base)).toEqual({
      kwp: 680, outputKwh: 850000, shareOfUse: 56, roofM2: 4080,
      savingBaht: 336000, co2Tonnes: 425, roofLimited: false, billBand: '500k_1m',
    });
  });
  it('is capped by the roof', () => {
    const r = calculateSavings({ ...base, roofM2: 1200 });
    expect(r?.kwp).toBe(200);
    expect(r?.roofLimited).toBe(true);
  });
  it('gives nothing for unusable input', () => {
    expect(calculateSavings({ ...base, bill: 0 })).toBeNull();
    expect(calculateSavings({ ...base, tariff: 0 })).toBeNull();
  });
});
