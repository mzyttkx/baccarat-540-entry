// Baccarat Rouge 540: Write the Home Recipe — make.fun entry.
// A mixable home recipe from the public notes: measured drops, dilution, maceration.
// Node 22, standard library only. Writes the text to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = "Original inspired-by blend from the public notes (not the commercial formula). Materials (perfumery suppliers): ambroxan, amberwood accord (Iso E Super type), ambergris accord, saffron accord, jasmine sambac absolute, fir balsam absolute, Atlas cedarwood, ethyl maltol, oakmoss substitute (Evernyl), perfumer's alcohol.\nConcentrate, in drops: ambroxan 30, amberwood accord 25, ambergris accord 7, ethyl maltol 10% in alcohol 12, fir balsam 5, cedarwood 4, oakmoss substitute 3, saffron accord 8, jasmine sambac 6. Build base first, heart next, saffron and jasmine last, swirling 30 seconds between additions so the sweetness melts into the amberwood.\nDilute 2 ml concentrate into 8 ml perfumer's alcohol for a 20% parfum. Macerate sealed in the dark 3 weeks, shaking every few days; by week two the saffron-jasmine top settles into the woody amber base. Rest 48 hours in the fridge, then bottle.\nWear two sprays, chest and wrist, never rubbed. Store cool and dark; best within a year.".replace(/\'/g, "'");

// Gate: UTF-8 text of 1 to 1000 characters, not only white space. Count
// code points, not UTF-16 units, so punctuation never skews the length.
const charCount = [...text].length;
if (charCount < 1 || charCount > 1000 || text.trim() === '') {
  console.error(`text out of gate range: ${charCount} chars`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), text, 'utf8');
console.log(text);
