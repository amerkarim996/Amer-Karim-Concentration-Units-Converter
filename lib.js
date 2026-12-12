// Amer Karim Concentration Units Converter - one solution described five ways: molarity, molality, mole fraction,
// mass percent and parts per million, all from the mass percent, the density and the molar mass (no DOM)
(function (root) {
  'use strict';

  var WATER = 18.015; // g/mol

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }
  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // from the mass percent, the density of the solution and the molar mass of the solute
  function fromMassPercent(opts) {
    var o = opts || {};
    var percent = num(o.massPercent, 'النسبة المئوية الكتلية');
    if (percent <= 0 || percent >= 100) throw new Error('النسبة المئوية لازم تكون بين صفر و100 من غير حدودهما');
    var density = positive(o.densityGPerMl, 'كثافة المحلول');
    var molarMass = positive(o.molarMass, 'الكتلة المولية للمذاب');
    var solventMolarMass = o.solventMolarMass === undefined ? WATER : positive(o.solventMolarMass, 'الكتلة المولية للمذيب');

    var solutionMassG = 1000 * density;             // one litre of solution
    var soluteMassG = solutionMassG * percent / 100;
    var solventMassG = solutionMassG - soluteMassG;
    var moles = soluteMassG / molarMass;
    var solventMoles = solventMassG / solventMolarMass;

    return {
      massPercent: percent,
      densityGPerMl: density,
      molarMass: molarMass,
      molarity: moles,                               // per litre, and the basis is one litre
      molality: moles / (solventMassG / 1000),
      moleFraction: moles / (moles + solventMoles),
      gramsPerLitre: soluteMassG,
      ppm: soluteMassG * 1000,
      solventMassG: solventMassG
    };
  }

  // the other way round: a molarity and a density give back the mass percent
  function fromMolarity(opts) {
    var o = opts || {};
    var molarity = positive(o.molarity, 'التركيز المولاري');
    var density = positive(o.densityGPerMl, 'كثافة المحلول');
    var molarMass = positive(o.molarMass, 'الكتلة المولية للمذاب');
    var gramsPerLitre = molarity * molarMass;
    var percent = gramsPerLitre / (10 * density);
    if (percent >= 100) throw new Error('النسبة المئوية طلعت 100 أو أكتر: راجع التركيز أو الكثافة');
    var solventMassG = 1000 * density - gramsPerLitre;
    return {
      massPercent: percent,
      molarity: molarity,
      gramsPerLitre: gramsPerLitre,
      molality: molarity / (solventMassG / 1000),
      solventMassG: solventMassG
    };
  }

  // a dilution keeps the moles: C1 V1 = C2 V2
  function dilution(opts) {
    var o = opts || {};
    var c1 = positive(o.stockMolarity, 'تركيز المحلول الأصلي');
    var v1 = positive(o.stockVolumeMl, 'حجم المحلول الأصلي');
    var c2 = positive(o.finalMolarity, 'التركيز المطلوب');
    if (c2 >= c1) throw new Error('التركيز المطلوب لازم يكون أقل من تركيز المحلول الأصلي');
    var v2 = c1 * v1 / c2;
    return { finalVolumeMl: v2, waterToAddMl: v2 - v1, moles: c1 * v1 / 1000 };
  }

  var api = { WATER: WATER, fromMassPercent: fromMassPercent, fromMolarity: fromMolarity, dilution: dilution };
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.Concentration = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);