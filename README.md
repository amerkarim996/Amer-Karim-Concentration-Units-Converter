# Amer Karim - Concentration Units Converter

An Arabic study tool for the solutions chapter of the Thanawiya Amma chemistry course: one solution described five ways at once, and the water a dilution needs.

**Live page:** https://amerkarim996.github.io/Amer-Karim-Concentration-Units-Converter/

## What it does

- **From a mass percent.** Give the mass percent of the solute, the density of the solution and the molar mass of the solute, and the page gives the molarity, the molality, the mole fraction of the solute, the grams per litre and the parts per million, all taken on one litre of solution.
- **From a molarity.** The same three numbers the other way round give back the mass percent, the grams per litre and the molality.
- **A dilution.** C1 V1 = C2 V2 gives the final volume, the water to add and the moles carried over.

## The chemistry

On a basis of one litre of solution:

    mass of solution = 1000 x density
    mass of solute   = mass of solution x percent / 100
    molarity         = mass of solute / molar mass
    molality         = molarity / (mass of solvent in kg)
    mole fraction    = moles of solute / (moles of solute + moles of solvent)
    ppm              = grams of solute per litre x 1000

Molality is not molarity: it divides by the kilograms of solvent, not by the litres of solution, which is why it is always the larger of the two for these solutions. The solvent is water at 18.015 g/mol unless another molar mass is given.

This tool converts between the units of one solution. For the moles in a volume, the mass of a solute or a titration, use the solution and stoichiometry tools.

## Running it

Open `index.html` in a browser. Nothing to install, no network calls, no tracking. The arithmetic lives in `lib.js` and runs unchanged in the browser and in Node.

```bash
npm test
```

## Tests

Ten tests in `test/concentration.test.js` with the built-in `node:test` runner: ten percent acid at 1.05 g/mL giving its molarity, grams per litre and solvent mass, the same solution's molality and mole fraction, ppm as the grams per litre in milligrams, a twenty percent solution of a lighter solute, molality above molarity, the molarity route giving the mass percent back, a dilution with its final volume, added water and moles, the refusals for a percent outside the range, a zero density, a molarity that implies more than a hundred percent, a dilution that does not dilute and text, the library loaded in a bare context with no `module` object, and that the page loads the same library the tests run.

## Licence

MIT, see `LICENSE`.