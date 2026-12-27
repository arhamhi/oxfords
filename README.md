<p align="center">
  <img src="docs/banner.png" alt="Oxfords" width="100%">
</p>

<p align="center">
  <b>Bring your taste. Oxfords makes sure it's done right.</b><br>
  A UI/UX skill for Claude Code, Codex and Cursor. Any look you want, no AI slop.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-4F404C" alt="MIT licence"></a>
  <img src="https://img.shields.io/badge/works%20with-Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Cursor-B6CCDD" alt="Works with Claude Code, Codex and Cursor">
  <img src="https://img.shields.io/badge/dependencies-none%20required-F9E7C9" alt="No required dependencies">
</p>

---

<p align="center">
  <img src="docs/looks.gif" alt="Three home pages for the same meteorite shop, scrolling side by side: one asked to feel like Apple, one like rainmaker.com, one a surprise" width="100%">
</p>

<p align="center"><sub>Same skill, same shop, same photos. I asked for "like Apple", "like rainmaker.com" and "surprise me". The shop is made up.</sub></p>

The first versions of Oxfords had my taste baked in. Everything came out plain and quiet, because
that's what I like. But you might want something that feels like Apple, and the next person wants
rainmaker.com, and I don't think a skill should be picking that for you.

So now it splits every design in two:

- **The look is yours.** Quiet, loud, cinematic, strange, whatever. Send it a site you love, describe a
  feeling, or say you've no idea and it shows you three different directions.
- **The floor is the same for everyone.** You can read it, it works on a phone and with a keyboard,
  the empty and error screens exist, and nothing on it is fake.

And slop is just a choice nobody made. A cream page because the AI always goes for cream is slop. A
cream page because your bakery's bags are cream is completely fine.

## What you get

**It learns from sites you love.** Give it a link and it opens the site, scrolls it, and writes
down what makes it feel that way: the type, the colours on screen, how much of it is pictures, the
pacing. Then it uses those ideas on your product and leaves their logo, words and artwork alone.

```bash
node skills/oxfords/scripts/study.mjs https://a-site-you-love.com
```

**The half that gets skipped.** AI builds the happy path and then stops. Oxfords makes it keep
going, so you get the button states, the empty screen, the error screen, what happens with a really
long name or 10,000 rows, and tap targets that work on a phone.

**It remembers what you chose.** The look gets written into a `DESIGN.md` in your project, so the next
session keeps it. If you want something that's normally a tell, like a cream page, you put it in there
with a reason and the checker stops complaining.

**Dashboards are treated as apps.** It plans the side menu first, gives each screen one job, opens details
next to the list so you don't lose your place, and saves strong colour for the thing that needs you. On a
phone the menu moves to the bottom.

<p align="center">
  <img src="docs/dashboard.gif" alt="A bakery dashboard with every order, oven and stock item on one screen, then the Oxfords version with a side menu, one list, and order details opening on the right" width="100%">
</p>

<p align="center"><sub>Same model, same request, same data. The after used Oxfords, one line about the look, and one round of feedback. The bakery is made up.</sub></p>

**Colours somebody actually picked.** Give it your brand colour, or start from one of 26 palettes, and
a script works out every shade the page needs, in light and dark, with the contrast checked.

```bash
node skills/oxfords/scripts/palette.mjs Tideline --mode both
node skills/oxfords/scripts/palette.mjs --brand "#FF8A3D"
```

<p align="center">
  <img src="docs/palettes.png" alt="The Oxfords palettes, each shown as lead, support and pop colour on a white or black card" width="100%">
</p>

## Check any site for AI slop

Point it at a URL (yours, a client's, a competitor's) and you get a score out of 100, with every
tell boxed on the site's own screenshots.

```bash
node skills/oxfords/scripts/audit.mjs https://yoursite.com
```

<p align="center">
  <img src="docs/audit.png" alt="An Oxfords audit report with a score, a bar per area, and the page's screenshot with every tell boxed and numbered" width="100%">
</p>

<p align="center"><sub>A test page built from every tell on purpose.</sub></p>

When I ran it on real sites, Apple got 94, Rainmaker 90 and gov.uk 100. Stripe got 62, I think
because so many people copied Stripe. So a high score means it didn't find the usual tells. It doesn't mean the
site is good, you still have to look at it.

There are two smaller checkers as well. `check.mjs` reads your code and needs nothing installed, so you
can put it in CI. `shoot.mjs` opens the page at phone and desktop size and finds text you can't read,
things overlapping, and buttons too small to tap. That one, `study` and `audit` use Playwright.

## Install

**Claude Code, Codex and other agents that read skills**

```bash
npx skills add arhamhi/oxfords
```

Or copy `skills/oxfords` into your skills folder (`~/.claude/skills/` for Claude Code,
`~/.agents/skills/` for Codex and others).

**Cursor**

Copy `skills/oxfords` into your project and `adapters/cursor/oxfords.mdc` into
`.cursor/rules/`.

**Anything that reads AGENTS.md**

Copy `skills/oxfords` into your project and paste `adapters/AGENTS.md` into your `AGENTS.md`.

## Use

Ask for UI work the way you already do and it loads by itself.

```text
Build a landing page for my bakery. Make it feel like aman.com.
I don't know what I want. Show me three directions.
Build the orders dashboard.
This looks AI-generated. Fix it.
Audit https://yoursite.com for AI slop.
```

If your project already has a brand or a design system, that wins.

## How it was tested

I had the same model build that meteorite shop six times, once with v2 and once with v3 for each of the
three looks. Same brief, same photos. Then I shuffled left and right and picked without knowing which
was which. A different AI model did the same, separately.

| Asked for | I picked | The other model picked |
|---|---|---|
| Like Apple | v3 | v3 |
| Like rainmaker.com | liked both | v3 |
| Surprise me | v3 | v3 |

v3 is also almost 60% shorter than v2, so your agent has a lot less to read.

It's still three pairs, one product and one model, so don't read too much into it. The slop score gave
all six pages 100, so it couldn't tell them apart. And the other model noticed that all six told the
story in nearly the same order, old and new. So I added a rule about that and ran "surprise me" again,
and it came back as a fruit stall with every meteorite in its own printed wrapper. That's the third
site in the picture at the top. It came after the test, so nobody has judged it blind.

The older v1 against v2 test, with every page from it, is in [`docs/test-run`](docs/test-run).

## Credits

I didn't come up with most of this. The usability side I learned from
[Kole Jain](https://www.youtube.com/@KoleJain)'s videos, and you should watch them. I also
studied [impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus,
[taste-skill](https://github.com/Leonxlnx/taste-skill) by Leonxlnx, and
[apple-design](https://github.com/emilkowalski/skills) by Emil Kowalski, and took ideas from
each. Everything here is written in my own words, and what came from where is in
[CREDITS.md](CREDITS.md).

The paintings in this repo were made in code, stroke by stroke. They're all in [`art`](art).

## Licence

MIT. See [LICENSE](LICENSE).
