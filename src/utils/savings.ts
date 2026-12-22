import calc from '../config/calculator.json';

export type Pattern = 'daytime' | '24h' | 'night';

export interface SavingsInput {
  bill: number; // THB a month, before VAT
  tariff: number; // THB per kWh on that bill
  ftRise?: number; // THB per kWh added since that bill; the saving uses the new price
  pattern: Pattern;
  roofM2?: number; // 0 or missing = not known
  discount: number; // per cent below the tariff, chosen by the visitor
}

const roundTo = (v: number, step: number) => Math.round(v / step) * step;

/** Rough PPA estimate. Returns null when the input cannot give a sensible answer. */
export const calculateSavings = (i: SavingsInput) => {
  if (!(i.bill >= 1000) || !(i.tariff >= 1 && i.tariff <= 15)) return null;
  const useKwh = (i.bill / i.tariff) * 12;
  const ftRise = i.ftRise ?? 0;
  const wanted =
    (useKwh * calc.daytimeShare[i.pattern] * calc.useOfDaytime) /
    calc.yieldKwhPerKwp;
  const fits = i.roofM2 ? i.roofM2 / calc.roofM2PerKwp : Infinity;
  const raw = Math.min(wanted, fits);
  const kwp = raw >= 100 ? roundTo(raw, 10) : Math.round(raw);
  if (kwp < 1) return null;
  const output = kwp * calc.yieldKwhPerKwp;
  return {
    kwp,
    outputKwh: roundTo(output, 1000),
    shareOfUse: Math.round((output / useKwh) * 100),
    roofM2: roundTo(kwp * calc.roofM2PerKwp, 10),
    savingBaht: roundTo(
      output * (i.tariff + ftRise) * (i.discount / 100),
      1000
    ),
    extraFtMonthly: roundTo((useKwh / 12) * ftRise, 1000),
    co2Tonnes: Math.round((output * calc.co2KgPerKwh) / 1000),
    roofLimited: fits < wanted,
    billBand:
      i.bill < 150000
        ? 'lt_150k'
        : i.bill < 500000
          ? '150k_500k'
          : i.bill <= 1000000
            ? '500k_1m'
            : 'gt_1m',
  };
};
