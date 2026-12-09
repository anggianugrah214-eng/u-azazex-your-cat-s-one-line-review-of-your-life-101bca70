// u-azazex-your-cat-s-one-line-review-of-your-life-101bca70 entry (Node 22, standard library only).
//
// A single line of at most 199 characters: the review a cat would write
// about its human's life choices, in the cat's own voice. The career, the
// hours, the money and the relationships all go through feline judgment.
// This program writes that line, and nothing else, to /output/entry.txt,
// where the house judge reads it.
//
// The gate: 1 to 199 characters, one line, not only whitespace.
//
// Draft 1 (CHOSEN): the star-rating frame is a review, the cat's priorities
// (warm laptop, empty bowl) judge the human's career and money, and the
// punch — the empty bowl as a "lifestyle choice" — lands on the last words.
//   "Five stars for the warm laptop, one star for the human: works until
//   3 a.m., earns nothing, and still expects me to pretend the empty food
//   bowl is a lifestyle choice."
//
// Draft 2 (the two-star review):
//   "Two stars. The human works all night, earns little, and calls it
//   ambition; I call it an empty bowl at 3 a.m."
//
// Draft 3 (the exposure economy):
//   "He traded sleep for a glowing rectangle, money for rent, and my
//   dinner for 'exposure'. One star, would not feed again."
//
// Draft 4 (ranked verdict):
//   "My human's life choices, ranked: the warm laptop, excellent; the
//   3 a.m. work calls, loud; the empty food bowl, unforgivable."
//
// Draft 5 (the coffee knew):
//   "One star: he works until 3 a.m. for money that never arrives, then
//   asks why I knocked his coffee over. The coffee knew."
//
// Draft 6 (the morning surprise):
//   "Reviewing my human: ambitious, nocturnal, broke, and somehow
//   surprised every morning that the bowl is still empty."
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): a star-rating review in the cat's voice — five stars
// for the warm laptop, one star for the human — judging the human's hours
// ("works until 3 a.m."), money ("earns nothing") and the empty food bowl,
// with the punch landing on the last few words. Verified by running it:
// entry.txt holds exactly this line, 165 code points, one line, inside the
// 199-character gate. No personal details anywhere in this file: no name,
// no account, no date — the review is about "the human".
const LINE =
  "Five stars for the warm laptop, one star for the human: works until 3 a.m., earns nothing, and still expects me to pretend the empty food bowl is a lifestyle choice.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 199 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 199 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
