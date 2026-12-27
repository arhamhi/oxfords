---
name: oxfords
description: Use when building, changing, redesigning, reviewing or auditing any interface - website, landing page, dashboard, table, form, settings, onboarding, mobile app screen - or choosing its look, colours or dark theme. Use when someone wants a site to feel like another site they love, wants to see a few different directions, says a UI looks AI-generated, generic, cluttered or unfinished, or asks to audit or score a page for AI slop.
license: MIT
---

# Oxfords

The person brings the taste. Oxfords makes sure it is done right.

Every design has two halves. Keep them apart:

- **The look** is theirs. It can be quiet like Apple, cinematic, loud, playful, dense or strange. Oxfords has no house style, and no look is off limits.
- **The floor** is the same for everyone: readable, finished, honest, works on a phone and a keyboard.

**Slop is a choice nobody made.** A cream page because the model always reaches for cream is slop. A cream page because the bakery's bags are cream is design. So the tells in `references/slop-floor.md` are never the default, and any of them is allowed when the look calls for it and `DESIGN.md` says why.

Clearing out slop only gets you to clean, and clean is forgettable. Finish the job: one idea people would remember, carried through every part of the page with real care.

## Pick the job

| Asked for | Do | Read |
|---|---|---|
| A website, landing page, anything that has to win someone over | Settle the look, then build | `references/look.md`, `references/landing.md` |
| Dashboard, table, settings, any tool people work in | Build; the look shows in type, colour and small details | `references/app-ui.md`, `references/states-forms-copy.md` |
| A native phone app | Build | `references/mobile.md`, `references/states-forms-copy.md` |
| "Make this better" on something that exists | Redesign | `references/redesign.md`, then the row above that fits |
| "Is this good?" | Review | `references/review.md` |
| "How AI does this look?", a URL to score | Audit | `references/audit.md` |
| Fixing what a review or audit found | Change only what each finding names, then run the check again | |

Read `references/slop-floor.md` for every build. Open `references/colour.md` when you need a palette or tokens, and `references/motion.md` when things move.

What the person asked for wins, then the project's own `DESIGN.md`, brand and design system, then Oxfords.

## Build

1. **Read the brief.** Who uses it, where, and the one thing they came to do. Look at what already exists: brand, product, photos, code. Ask only when a wrong guess would waste the build.
2. **Settle the look.** For a site, follow `references/look.md`. For a tool, plan its screens and side menu first (`references/app-ui.md`), then use the project's own look, or choose a type family, a palette and light or dark, with a reason for each.
3. **Write the words and data first.** Real labels, uneven believable numbers, one very long value. Never invent customers, quotes, ratings or results. Where proof is missing, leave it out and tell the person.
4. **Build the whole thing.** The first screen, everything after it, the phone version, and the states people hit when things go wrong.
5. **Look at it.** Render it, open every screenshot, and compare it with the look you settled on. Fix what is weak, then look again. The first version that works is a draft.
6. **Check it** with the scripts below, and fix every FAIL.
7. **Write `DESIGN.md`** in a real project, so the next session keeps the look. The format is in `references/look.md`.

## The floor

These hold in every look and cannot be chosen away:

- Text is readable: 4.5:1 contrast, 3:1 for large text, icons and control borders, and nothing under 11px.
- Every control does something, shows hover, press and keyboard focus, and is big enough to hit: 24px at least, 44px on touch.
- It works at 320px wide with no sideways scroll, and nothing depends on hover.
- Content is there without waiting for an animation, and reduced motion is respected.
- Loading, empty, error and very long content are all designed wherever they can happen.
- Deleting looks like deleting, never like the brand's main button.
- Nothing is fake: no invented proof, no dead buttons, no made-up numbers posing as real. A form that is not connected yet never says it worked: say nothing was sent, on the page and to the person.

## Scripts

They live in this skill's `scripts/` folder and need no packages, except the ones marked *, which use Playwright with its own browser or the Chrome already installed.

| Command | Use |
|---|---|
| `node scripts/study.mjs <url>` * | Learn how a site somebody loves gets its look |
| `node scripts/palette.mjs list` | Palettes, and full light and dark tokens from any colours |
| `node scripts/check.mjs <path>` | Read the source for tells |
| `node scripts/shoot.mjs <page>` * | Screenshots at phone and desktop, plus contrast, overlap, focus and target checks |
| `node scripts/keep.mjs <old> <new>` | Prove a redesign lost nothing |
| `node scripts/audit.mjs <url or page>` * | Score a page for slop and write a report |

A FAIL gets fixed, or, when it is part of the look, a line in `DESIGN.md`. A WARN is a question: fix it, or know why it stays. If a script exits 3 there was no browser, so take screenshots another way or say plainly what was not measured.

## Done

- Blur your eyes: one thing lands first, and it is the right thing.
- Put a competitor's logo on it. If it still fits, it is too generic.
- Point at any choice and say why it is that. "It looked clean" is not a reason.
- The checks pass, and you looked at the final screenshots yourself.

Then tell the person what you built, the look and why, and anything you could not check.
