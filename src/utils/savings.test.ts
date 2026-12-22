import { calculateSavings } from './savings';

const base = { bill: 500000, tariff: 3.86, ftRise: 0.8711, pattern: 'daytime' as const, discount: 10 };

describe('calculateSavings', () => {
  it('matches the worked example on the page', () => {
    expect(calculateSavings(base)).toEqual({
      kwp: 700, outputKwh: 875000, shareOfUse: 56, roofM2: 4200,
      savingBaht: 414000, extraFtMonthly: 113000, co2Tonnes: 437, roofLimited: false, billBand: '500k_1m',
    });
  });
  it('adds no Ft rise for a 2027 bill', () => {
    const r = calculateSavings({ ...base, tariff: 4.73, ftRise: 0 });
    expect(r?.extraFtMonthly).toBe(0);
    expect(r?.kwp).toBe(570);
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
