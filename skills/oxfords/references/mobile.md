# Native phone apps

For a web page on a phone, use `landing.md` or `app-ui.md`. The look still belongs to the product. The platform decides how things behave.

## One screen, one job

- Where the desktop shows five things, pick one. Remove things before shrinking text.
- Body 17pt on iOS, 15 at the least for main content, 11 as the floor. Support the system text size, and check the largest one.
- One side margin everywhere, 16 to 20pt. Each section runs one way, a stack or a sideways scroll.
- One large figure or picture can carry the screen. It needs no card around it.
- Not everything is a list. An app made of lists feels like Settings.

## Getting around

- A tab bar holds two to five places, each an icon with a label. Actions do not go in it.
- Large title at the top level, small inline title deeper in. Content scrolls under the bars.
- Push to go deeper, a sheet for a task done without leaving, a full screen for a mode like the camera.
- Never block the system back gesture.
- When a screen's actions change, put the new ones where the old ones were. Delete never sits beside the main action.

## Touch

- Targets are 44pt on iOS and 48dp on Android.
- Things under a finger follow it exactly, then settle with the speed they were let go. Edges resist.
- Swipes and long presses are shortcuts. Each has a visible way to do the same thing.
- Haptics mark moments that matter, not every tap.

## Feeling native

- Use the system's icons, controls, safe areas and settings lists. Use the system font unless the brand has a reason.
- On current iOS the floating layer (tab bar, toolbar buttons, sheets, menus) is Liquid Glass, used through the system components. Content is never glass, and glass never sits on glass. Give it a solid fallback for reduced transparency.
- In an HTML mock, imitate that layer with blur, a light inner edge and a soft shadow, and draw a proper status bar or leave it empty.
- Follow the system's light and dark. Map neutral tokens to semantic colours (`label`, `systemBackground`, `separator`) so contrast settings keep working, and use the brand colour as the tint.
- Generate colours with `palette.mjs --mode both --ground white,black` if the look is quiet.

A mock needs the main screen and main flow working. Other tabs can say what will be there.
