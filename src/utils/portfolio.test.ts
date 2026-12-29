import { isOperating, portfolioFromImpact } from './portfolio';

// Project 20 (614.7 kWp) reaches COD in January 2027.
test('before COD it is installed but not operating', () => {
  const p = portfolioFromImpact(22, 8219.6, '2026-12-29', '2026-12');
  expect([p.installedSites, p.operatingSites]).toEqual([23, 22]);
  expect([(p.installedKWp / 1000).toFixed(2), (p.operatingKWp / 1000).toFixed(2)]).toEqual(['8.83', '8.22']);
  expect(isOperating(20, '2026-12')).toBe(false);
});

test('from the COD month it is operating, even if the feed figures are older', () => {
  const p = portfolioFromImpact(22, 8219.6, '2026-12-29', '2027-01');
  expect([p.installedSites, p.operatingSites]).toEqual([23, 23]);
  expect(isOperating(20, '2027-01')).toBe(true);
});

test('it is not counted twice once the feed includes it', () => {
  const p = portfolioFromImpact(23, 8834.3, '2027-01-01', '2027-01');
  expect([p.installedSites, p.operatingSites]).toEqual([23, 23]);
  expect((p.installedKWp / 1000).toFixed(2)).toBe('8.83');
});
