# States, forms and words

The happy path is the smaller half. Make every state reachable (`?state=empty` is enough) so it can be looked at.

| State | Shows |
|---|---|
| First run | What will appear here, and the one action that fills it |
| No results | The search quoted back, and a way to clear it |
| Loading | Nothing for 300ms, then a skeleton shaped like the result |
| Error | What failed, how to recover, a retry. Codes are never the message |
| Offline, stale or not allowed | What still works, how old the data is, or who can give access |
| Too much | An 80-character name, a seven-digit number, thousands of rows, longer languages |

## Feedback

- Respond where the person is already looking, within 100ms. Show it on press, act on release, and cancel if they slide off first.
- Update at once when success is likely, and roll back with a reason if it fails.
- A button that is working says so and cannot fire twice.
- A control that is off says why in text next to it. Use `aria-disabled` so the reason is still read out.
- Prefer undo to "Are you sure?". When you must ask, name the thing and what will happen, and label the button "Delete project".
- A toast confirms. It never carries an error someone has to act on.
- Keep people's place and input through a refresh, an error or a tab switch.

## Forms

- A visible label above each field. A toolbar search can use an icon, a placeholder and an accessible name.
- Say the format before they get it wrong. Check when they leave the field. Put the error under it, saying how to fix it, in space already reserved so nothing jumps.
- Never clear the form. Warn before leaving with unsaved changes.
- Use the right input type and autofill names.

## Words

- Use the name customers use, and one word per thing everywhere.
- Buttons say what happens. Links make sense on their own.
- If a screen needs instructions, fix the control.
- Sentence case. Dates, money and plurals follow the person's locale.

## Accessibility beyond the floor

Real buttons and links, one main heading, no skipped levels. Tab order follows reading order. Esc closes, focus moves into a dialog and comes back after. Changes without a page load are announced. It survives 200% zoom and high-contrast mode. Alt text says what the picture tells you, and is empty for decoration.
