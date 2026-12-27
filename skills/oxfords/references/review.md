# Reviewing a screen

Look first and measure second, so the tool does not steer your eye. The builder sees what they meant, so when you can, give the look pass to a fresh agent with only the screenshots, the brief, `DESIGN.md` and this file.

**Judge it against its own look, not your taste.** The question is whether it does what it set out to do.

## Look

Run `node scripts/shoot.mjs <page>` and open every image.

1. What lands first? Is it the right thing?
2. Take the three questions a visitor most likely has. How fast is each answered?
3. Where am I, what can I do, how do I get out?
4. What is the one idea? Where does the page forget it?
5. Would it still fit with a competitor's logo on it?
6. What could go without anything getting worse?
7. Is the phone version designed, or just squeezed?

## Use

Tab through it. Break it: long names, no data, a failed request, a slow connection. Press every button. Think of a first-timer, an expert in a hurry, someone on a keyboard, and someone on a phone with one hand.

## Measure

`check.mjs` on the source and `shoot.mjs` on the page. Neither can see a dead button, a card inside a card in every case, or an ugly picture. That part is yours.

## Report

Most serious first, one line each: `P1  Orders table: no way to find an order. Add search above it.`

| Level | Means |
|---|---|
| P0 | Someone cannot finish, or loses data |
| P1 | Someone gets confused or makes a mistake |
| P2 | Something is missing or inconsistent. Any FAIL is at least this |
| P3 | Only a designer would notice |

Say what works too, so it survives the fixes, and end with what you could not check. Stop when no P0 or P1 is open and a fresh look finds nothing new.
