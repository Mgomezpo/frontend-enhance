#!/usr/bin/env node
// frontend-enhance — companion detection.
// Prints, for each optional companion skill, whether it is PRESENT in the user's
// skills dir, INSTALLABLE (redistributable, with an install command), or MANUAL
// (no redistribution license — link only, fall back to built-in reference/).
// No network, no side effects. Cross-platform (uses os.homedir()).

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';

const SKILLS_DIR = join(homedir(), '.claude', 'skills');

const COMPANIONS = [
  {
    name: 'impeccable',
    role: 'audit · craft · polish (workhorse)',
    status: 'INSTALLABLE',
    license: 'Apache-2.0',
    install: 'npx impeccable@latest',
    fallback: 'reference/audit.md, reference/craft.md, reference/polish.md',
  },
  {
    name: 'uiux-pro-max',
    role: 'palette · fonts · design tokens',
    status: 'INSTALLABLE',
    license: 'MIT',
    install: 'see its repo (claudekit) — copy into ~/.claude/skills/',
    fallback: 'reference/direction.md',
  },
  {
    name: 'emil-design-eng',
    role: 'motion philosophy / feel',
    status: 'MANUAL',
    license: 'no redistribution license',
    install: 'get from author — https://animations.dev (Emil Kowalski)',
    fallback: 'reference/motion.md',
  },
  {
    name: 'design-taste-frontend',
    role: 'anti-generic design direction',
    status: 'MANUAL',
    license: 'no redistribution license',
    install: 'get from its author',
    fallback: 'reference/direction.md',
  },
];

console.log('frontend-enhance — companion check');
console.log(`skills dir: ${SKILLS_DIR}\n`);

let presentCount = 0;
for (const c of COMPANIONS) {
  const present = existsSync(join(SKILLS_DIR, c.name, 'SKILL.md'));
  const state = present ? 'PRESENT' : c.status;
  if (present) presentCount++;
  console.log(`• ${c.name}  [${state}]  — ${c.role}`);
  if (present) {
    console.log('    → use it.');
  } else if (c.status === 'INSTALLABLE') {
    console.log(`    → installable (${c.license}). Offer to run: ${c.install}`);
    console.log(`    → until then, fall back to: ${c.fallback}`);
  } else {
    console.log(`    → manual only (${c.license}). ${c.install}`);
    console.log(`    → fall back to: ${c.fallback}`);
  }
}

console.log(
  `\n${presentCount}/${COMPANIONS.length} companions present. ` +
    'Missing ones fall back to this skill\'s reference/ files — fully functional alone.',
);
