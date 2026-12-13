// Baccarat Rouge 540: Write the Home Recipe — make.fun entry.
// An original inspired-by blend built from the public notes, measured
// in drops so a careful home perfumer can actually mix and wear it.
// Node 22, standard library only. Writes the recipe to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The recipe: materials and sourcing, proportions, build order, dilution
// to a wearable 20% parfum, maceration, and plain wearing/storage notes.
const recipe = [
  'Original inspired-by blend from the public notes, not the commercial formula. Materials (perfumery suppliers): ambroxan, amberwood accord (Iso E Super type), ambergris accord, saffron accord, jasmine sambac absolute, fir balsam absolute, Atlas cedarwood, ethyl maltol, oakmoss substitute (Evernyl), perfumer\'s alcohol.',
  'Concentrate, in drops: ambroxan 30, amberwood accord 25, ambergris accord 7, ethyl maltol 10% in alcohol 12, fir balsam 5, cedarwood 4, oakmoss substitute 3, saffron accord 8, jasmine sambac 6. Build base first, heart next, saffron and jasmine last, swirling 30 seconds between additions so the sweetness melts into the amberwood.',
  'Dilute 2 ml concentrate into 8 ml perfumer\'s alcohol for a 20% parfum. Macerate sealed in the dark 3 weeks, shaking every few days; by week two the saffron-jasmine top settles into the woody amber base. Rest 48 hours in the fridge, then bottle.',
  'Wear two sprays, chest and wrist, never rubbed. Store cool and dark; best within a year.',
].join('\n');

// Gate: UTF-8 text of 1 to 1000 characters, not only white space. Count
// code points rather than UTF-16 units so punctuation counts once.
const charCount = [...recipe].length;
if (charCount < 1 || charCount > 1000 || recipe.trim() === '') {
  console.error(`recipe out of gate range: ${charCount} chars`);
  process.exit(1);
}

// The numbers must add up before the recipe ships: the concentrate drops
// total 100, and 2 ml in 8 ml alcohol is exactly a 20% parfum.
const drops = [30, 25, 7, 12, 5, 4, 3, 8, 6];
if (drops.reduce((a, b) => a + b, 0) !== 100 || 2 / (2 + 8) !== 0.2) {
  console.error('recipe proportions do not add up');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), recipe, 'utf8');
console.log(recipe);
