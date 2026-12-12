const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const C = require('../lib.js');

test('ten percent hydrochloric acid at 1.05 g per mL is 2.88 molar', () => {
  const r = C.fromMassPercent({ massPercent: 10, densityGPerMl: 1.05, molarMass: 36.46 });
  assert.ok(Math.abs(r.molarity - 2.8799) < 0.001, 'molarity ' + r.molarity);
  assert.ok(Math.abs(r.gramsPerLitre - 105) < 1e-9, 'g/L ' + r.gramsPerLitre);
  assert.ok(Math.abs(r.solventMassG - 945) < 1e-9, 'solvent ' + r.solventMassG);
});

test('the same solution is 3.05 molal with a mole fraction of 0.052', () => {
  const r = C.fromMassPercent({ massPercent: 10, densityGPerMl: 1.05, molarMass: 36.46 });
  assert.ok(Math.abs(r.molality - 3.0475) < 0.001, 'molality ' + r.molality);
  assert.ok(Math.abs(r.moleFraction - 0.05204) < 1e-4, 'x ' + r.moleFraction);
});

test('parts per million is the grams per litre in milligrams', () => {
  const r = C.fromMassPercent({ massPercent: 10, densityGPerMl: 1.05, molarMass: 36.46 });
  assert.ok(Math.abs(r.ppm - 105000) < 1e-6, 'ppm ' + r.ppm);
  assert.ok(Math.abs(r.ppm - r.gramsPerLitre * 1000) < 1e-6);
});

test('a twenty percent solution of a lighter solute is six molar', () => {
  const r = C.fromMassPercent({ massPercent: 20, densityGPerMl: 1.2, molarMass: 40 });
  assert.ok(Math.abs(r.molarity - 6) < 1e-9, 'molarity ' + r.molarity);
  assert.ok(Math.abs(r.molality - 6.25) < 1e-9, 'molality ' + r.molality);
});

test('molality is always larger than molarity for these solutions', () => {
  const r = C.fromMassPercent({ massPercent: 15, densityGPerMl: 1.1, molarMass: 58.5 });
  assert.ok(r.molality > r.molarity, 'molality ' + r.molality + ' vs ' + r.molarity);
});

test('the molarity route gives the mass percent back', () => {
  const forward = C.fromMassPercent({ massPercent: 10, densityGPerMl: 1.05, molarMass: 36.46 });
  const back = C.fromMolarity({ molarity: forward.molarity, densityGPerMl: 1.05, molarMass: 36.46 });
  assert.ok(Math.abs(back.massPercent - 10) < 0.001, 'percent ' + back.massPercent);
  assert.ok(Math.abs(back.molality - forward.molality) < 1e-6, 'molality round trip');
});

test('a dilution keeps the moles and tops the volume up with water', () => {
  const d = C.dilution({ stockMolarity: 2, stockVolumeMl: 25, finalMolarity: 0.5 });
  assert.strictEqual(d.finalVolumeMl, 100);
  assert.strictEqual(d.waterToAddMl, 75);
  assert.ok(Math.abs(d.moles - 0.05) < 1e-12, 'moles ' + d.moles);
});

test('bad input is refused with an Arabic message', () => {
  assert.throws(() => C.fromMassPercent({ massPercent: 0, densityGPerMl: 1, molarMass: 40 }), /بين صفر/);
  assert.throws(() => C.fromMassPercent({ massPercent: 100, densityGPerMl: 1, molarMass: 40 }), /بين صفر/);
  assert.throws(() => C.fromMassPercent({ massPercent: 10, densityGPerMl: 0, molarMass: 40 }), /أكبر من صفر/);
  assert.throws(() => C.fromMolarity({ molarity: 30, densityGPerMl: 1, molarMass: 40 }), /100/);
  assert.throws(() => C.dilution({ stockMolarity: 1, stockVolumeMl: 10, finalMolarity: 1 }), /أقل من/);
  assert.throws(() => C.fromMassPercent({ massPercent: 'abc', densityGPerMl: 1, molarMass: 40 }), /رقم/);
});

test('the library works in a bare context with no module object', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lib.js'), 'utf8');
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  assert.strictEqual(typeof ctx.Concentration.fromMassPercent, 'function');
  const r = ctx.Concentration.fromMassPercent({ massPercent: 20, densityGPerMl: 1.2, molarMass: 40 });
  assert.ok(Math.abs(r.molarity - 6) < 1e-9);
});

test('the page loads the same library the tests run', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(html.includes('lib.js'), 'the page must load lib.js');
  assert.ok(/Concentration\.(fromMassPercent|fromMolarity|dilution)/.test(html), 'the page must call the library');
});