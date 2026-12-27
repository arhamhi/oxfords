# Colour

Decide what colour does in this look before picking any:

- **Quiet:** the page is white, grey or black, and colour comes from the product, photos or data. Best for tools and for things that sell themselves on sight.
- **Flooded:** whole sections or pages in one strong colour, with type and pictures sitting in it.
- **Pictured:** photographs or illustration set the palette, and everything else is sampled from them.

All three are fine. In each, one colour is clearly the boss, the others have one job, and the same colour means the same thing everywhere.

## Tokens

Define each colour once as a CSS variable, named for its job, and use only those. For a tool, or any quiet look, generate the set:

```bash
node scripts/palette.mjs list --mode light                    # 26 palettes with their character
node scripts/palette.mjs Tideline --mode both                 # full light and dark sheet
node scripts/palette.mjs --brand "#FF8A3D" --mode both        # built from their colour
node scripts/palette.mjs --lead "#2F5D50" --support "#E0A43A" --pop "#F3E9D2"
node scripts/palette.mjs contrast "#CE7D36" "#FFFFFF"
```

`--ground white|grey` for light, `near-black|black` for dark, one per mode with `both`. `--ramps` adds 50 to 950 steps. The header of the sheet says what it moved to stay readable; read it.

| Tokens | For |
|---|---|
| `--page`, `--surface`, `--surface-2`, `--selected` | the page, one step up, two steps up, the current row |
| `--line`, `--line-strong` | dividers, input borders |
| `--text`, `--text-2`, `--text-3` | main, secondary, small details |
| `--action`, `--on-action`, `--control` | main button, its text, quiet button |
| `--lead`, `--support`, `--pop` | the palette, each with `-hover`, `-pressed`, `-ink` (as text on the page), `-tint`, `-line`, and `--on-…` for text on top |
| `--danger`, `--warning`, `--success`, `--info` | fixed state colours, with the same endings |
| `--series-1` to `--series-6`, `--series-muted` | charts, in order |
| `--focus`, `--overlay`, `--shadow-1`, `--shadow-2` | the rest |

For a flooded or pictured look, set your own page, text and action colours. Use the generated state colours if they fit, and check pairs with `contrast`.

## Rules that hold in any look

- A client's colour stays exactly as given. If it is unreadable as text, use a darker or lighter version for text only.
- Red for delete and errors, even when the brand is red, and never the same treatment as the main button. State is never shown by colour alone: add a word.
- Secondary text is a solid colour that suits its background. On a coloured section, tint it from that colour, since grey on colour looks dirty.
- Dark mode is designed: raised things get lighter, colours calm down, text is off-white.
- Avoid the category's reflex (blue for finance, green for health) unless the brand owns it.

## In a tool

Buttons, inputs, menus and bars stay neutral so that colour can mean something. Put the palette on the content that answers the screen's main question, usually one key block or the chart. Colour a status only when somebody has to act on it.

Charts take the series colours in order. To single out one bar, mute the others. Past three series, label each one directly.
