// A tell is a choice nobody made. When somebody did make it, DESIGN.md says so and the checkers
// stop counting it:
//
//   ## Chosen on purpose
//   - bone-page: the bakery's paper bags are this exact cream
//
// Things that are broken for the person using the page can never be chosen.

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const DESIGN_HEADING = /^#{1,6}\s+chosen on purpose\s*$/i;
export const NEVER = new Set(['img-no-alt', 'no-focus-style', 'no-reduced-motion', 'tiny-text', 'text-contrast',
  'clipped-text', 'overlapping-text', 'sideways-scroll', 'hidden-overflow', 'target-size', 'no-name', 'placeholder-label',
  'field-border', 'focus-invisible', 'focus-ring', 'focus-offscreen', 'focus-escapes-modal', 'hidden-content',
  'render-error', 'danger-as-brand', 'placeholder-content', 'viewport-100vh']);

// { chosen: Map(rule -> reason), refused: [line, ...] }
// `known` is the set of real rule ids; anything else is a typo worth saying out loud.
export function parseChosen(md, known = null) {
  const chosen = new Map(), refused = [];
  let on = false;
  for (const line of md.split('\n')) {
    if (/^#{1,6}\s/.test(line)) { on = DESIGN_HEADING.test(line); continue; }
    const m = on && /^\s*[-*]\s+`?([a-z][a-z0-9-]+)`?\s*:\s*(.*)$/.exec(line);
    if (!m) continue;
    if (NEVER.has(m[1])) refused.push(`${m[1]} is broken for the person using it, so it cannot be chosen`);
    else if (known && !known.has(m[1])) refused.push(`${m[1]} is not a rule`);
    else if (m[2].trim().split(/\s+/).length < 3) refused.push(`${m[1]} needs a reason`);
    // One reason pasted beside every rule is a waiver, not a set of choices.
    else if ([...chosen.values()].includes(m[2].trim())) refused.push(`${m[1]} repeats another rule's reason; give its own`);
    else chosen.set(m[1], m[2].trim());
  }
  return { chosen, refused };
}

// The nearest DESIGN.md at or above `from`, stopping at the project root.
export function findChosen(from, known = null) {
  for (let d = resolve(from), i = 0; i < 6; i++, d = dirname(d)) {
    const f = join(d, 'DESIGN.md');
    if (existsSync(f)) return { file: f, ...parseChosen(readFileSync(f, 'utf8'), known) };
    if (existsSync(join(d, '.git')) || dirname(d) === d) break;
  }
  return { file: null, chosen: new Map(), refused: [] };
}
