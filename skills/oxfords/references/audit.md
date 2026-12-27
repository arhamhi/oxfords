# Auditing a page for slop

The answer is a score out of 100 and a report with every tell boxed on the page's own screenshots. The audit changes nothing.

## 1. Measure

```bash
node scripts/audit.mjs <url or file.html> --out oxfords-audit
```

The slop score covers type, colour, layout and copy, 25 each. A strong tell costs 5 or 9, plus 1 for each extra place up to 3. Habits good designers share cost 2. Problems like weak contrast and tiny buttons are listed apart as build problems and never touch the score, because humans ship those too. Only what the page shows is judged, never unused styles. A local page's `DESIGN.md` is read for choices made on purpose, and the report gives the score before and after them.

| Score | Reads as |
|---|---|
| 90 to 100 | few known tells |
| 75 to 89 | a few tells |
| 55 to 74 | generated in places |
| 35 to 54 | generated |
| under 35 | a template |

## 2. Look

A script cannot tell a choice from a default. Open `desktop.jpg` and `phone.jpg` and write `notes.json`:

```json
[
  { "rule": "purple-gradient", "keep": "Stripe has owned this since 2020" },
  { "rule": "verbose-copy", "text": "74 words before the first button" },
  { "cat": "layout", "title": "Logos of companies that are not customers", "fix": "Show real ones or none", "why": "Buyers check", "level": "fail" }
]
```

- `keep` a tell when it clearly belongs to this brand: it is used with intent, all the way through. Name a rule without `keep` to overrule a weak reason in `DESIGN.md`.
- Add what only eyes catch: fake product screens, stock pictures from three different worlds, copy that says everything twice.
- `cat` is type, colour, layout, copy, or finish for a build problem. Note only what you can point at.

```bash
node scripts/audit.mjs --from oxfords-audit/oxfords-audit.json --notes notes.json
```

## 3. Hand it over

Give them `oxfords-audit.html`. In chat: the score, the three tells that matter most, and what was not checked. A high score means it does not look generated. It does not mean it is good, so say which one you mean.

One page in its first state is measured. Exit code 3 means no browser, so there is no audit. Do not score from code alone.
