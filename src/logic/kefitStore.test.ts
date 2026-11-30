import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGeminiHistoryPayload,
  calculatePackPricing,
  formatPeruvianPhone,
  getDailyWaterTarget,
  getFirstName,
  getHydrationStatus,
  getInitial,
  getRecommendedMix,
  parseKefitState,
  syncDailyWaterState,
  updatePackFlavorCount,
  updateWaterGlasses,
  validateOtp,
  validatePeruvianPhone,
} from './kefitStore';

test('calculatePackPricing applies S/ 50 discount at 6 vasitos', () => {
  const pricing = calculatePackPricing({cacao: 4, mango: 2});
  assert.equal(pricing.totalCups, 6);
  assert.equal(pricing.unitTotal, 54);
  assert.equal(pricing.finalTotal, 50);
  assert.equal(pricing.savings, 4);
  assert.equal(pricing.isCompletePack, true);
});

test('calculatePackPricing prices partial packs at S/ 9 per vasito', () => {
  const pricing = calculatePackPricing({cacao: 3, mango: 1});
  assert.equal(pricing.totalCups, 4);
  assert.equal(pricing.unitTotal, 36);
  assert.equal(pricing.finalTotal, 36);
  assert.equal(pricing.savings, 0);
  assert.equal(pricing.isCompletePack, false);
});

test('updatePackFlavorCount respects lower bound 0 and upper bound 12', () => {
  const start = {cacao: 4, mango: 2};
  assert.deepEqual(updatePackFlavorCount(start, 'cacao', 1), {cacao: 5, mango: 2});
  assert.deepEqual(updatePackFlavorCount({cacao: 0, mango: 2}, 'cacao', -1), {cacao: 0, mango: 2});
  assert.deepEqual(updatePackFlavorCount({cacao: 10, mango: 2}, 'cacao', 1), {cacao: 10, mango: 2});
});

test('getRecommendedMix favors the chosen flavor 4 to 2', () => {
  assert.deepEqual(getRecommendedMix('cacao'), {cacao: 4, mango: 2});
  assert.deepEqual(getRecommendedMix('mango'), {cacao: 2, mango: 4});
});

test('Peruvian phone formatting and validation work properly', () => {
  assert.equal(formatPeruvianPhone('984512907'), '984 512 907');
  assert.equal(validatePeruvianPhone('984 512 907').valid, true);
  assert.equal(validatePeruvianPhone('884512907').valid, false);
  assert.equal(validatePeruvianPhone('984512').valid, false);
});

test('OTP validation requires 6 numeric digits', () => {
  assert.equal(validateOtp(['1', '2', '3', '4', '5', '6']), true);
  assert.equal(validateOtp(['1', '2', '3', '4', '5', '']), false);
});

test('getFirstName and getInitial handle whitespace and empty strings', () => {
  assert.equal(getFirstName('  Valeria Quispe '), 'Valeria');
  assert.equal(getInitial('valeria'), 'V');
  assert.equal(getFirstName(''), 'Kefit');
  assert.equal(getInitial(''), 'K');
});

test('parseKefitState safely parses saved state and ignores corrupt JSON', () => {
  const fallback = {hasOnboarded: false, screen: '01', name: 'Valeria'};
  assert.deepEqual(parseKefitState(null, fallback), fallback);
  assert.deepEqual(parseKefitState('{bad json', fallback), fallback);
  const restored = parseKefitState(
    JSON.stringify({hasOnboarded: true, screen: '13', name: 'Mateo'}),
    fallback,
  );
  assert.equal(restored.hasOnboarded, true);
  assert.equal(restored.screen, '13');
  assert.equal(restored.name, 'Mateo');
});

test('getDailyWaterTarget and getHydrationStatus calculate goal-adjusted water targets', () => {
  assert.equal(getDailyWaterTarget('muscle').glasses, 10);
  assert.equal(getDailyWaterTarget('joints').glasses, 9);
  assert.equal(getDailyWaterTarget('fit').glasses, 8);

  const mid = getHydrationStatus(4, 'muscle');
  assert.equal(mid.ml, 1000);
  assert.equal(mid.targetMl, 2500);
  assert.equal(mid.percent, 40);
  assert.equal(mid.remainingGlasses, 6);
  assert.equal(mid.goalMet, false);

  const done = getHydrationStatus(10, 'muscle');
  assert.equal(done.goalMet, true);
  assert.equal(done.percent, 100);
  assert.equal(done.remainingGlasses, 0);
});

test('updateWaterGlasses clamps between 0 and 16', () => {
  assert.equal(updateWaterGlasses(0, -1), 0);
  assert.equal(updateWaterGlasses(4, 1), 5);
  assert.equal(updateWaterGlasses(16, 1), 16);
});

test('syncDailyWaterState resets glasses on a new day and preserves same-day count', () => {
  assert.deepEqual(syncDailyWaterState(4, '', '2026-11-29'), {
    waterGlasses: 4,
    waterDate: '2026-11-29',
  });
  assert.deepEqual(syncDailyWaterState(6, '2026-11-29', '2026-11-29'), {
    waterGlasses: 6,
    waterDate: '2026-11-29',
  });
  assert.deepEqual(syncDailyWaterState(6, '2026-11-28', '2026-11-29'), {
    waterGlasses: 0,
    waterDate: '2026-11-29',
  });
});

test('buildGeminiHistoryPayload guarantees user-first alternating turns', () => {
  const raw = [
    {id: '0', role: 'model' as const, text: 'Hola', timestamp: '10:00'},
    {id: '1', role: 'user' as const, text: '¿Cuánta agua?', timestamp: '10:01'},
    {id: '2', role: 'model' as const, text: '10 vasos hoy.', timestamp: '10:02'},
    {id: '3', role: 'user' as const, text: 'Mensaje pendiente', timestamp: '10:03'},
  ];
  assert.deepEqual(buildGeminiHistoryPayload(raw), [
    {role: 'user', text: '¿Cuánta agua?'},
    {role: 'model', text: '10 vasos hoy.'},
  ]);
});
