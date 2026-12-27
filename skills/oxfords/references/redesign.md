# Redesigning what exists

People already use this. Keep what they rely on and what the brand owns. Change the rest with confidence.

## 1. Write down what stays

Render the old page (`shoot.mjs`) and read its source. Make `keep.txt`, one line per piece of visible text that must survive: menu labels, product and plan names, prices, legal text, figures. Lines starting with `#` are notes: routes, field names, brand colours, what each colour means. Link targets and form fields are compared for you.

Then list what is broken, using `review.md`.

## 2. How far to go

| They said | Do |
|---|---|
| Fix it, clean it up | Same structure and identity. Fix the floor, hierarchy and tells |
| Redesign it, it looks dated | New layout and look. Same content, names and links, and the brand stays recognisable |
| Rebrand, start again | Settle a new look with `look.md`. Keep what works underneath |

If unclear, take the smaller one and say so.

The brand owns its logo, its colour and a typeface somebody chose. A cream page, a stock font or a gradient that arrived with the last template is not identity. If you cannot tell, ask.

## 3. Prove it

```bash
node scripts/keep.mjs old.html new.html --keep keep.txt
```

If a page is built by script, compare the `.rendered.html` files that `shoot.mjs` saves. Fix each FAIL, or tell the person what changed and why. Labels, links, field names, prices, legal text and the meaning of a colour never change silently.
