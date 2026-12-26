# Grid behaviour reference

What the Lab's Grid simulator is based on. The simulator is an independent approximation, not a copy
of Universal Everything, and may differ from it.

## Sources

- [LSP28 The Grid](https://github.com/lukso-network/LIPs/blob/main/LSPs/LSP-28-TheGrid.md), status
  **Draft** (read at commit `7ac1a97`)
- [LUKSO docs: Setting your Grid](https://docs.lukso.network/learn/mini-apps/setting-your-grid)
- Manual measurements of one two-tile Grid on universaleverything.io, 2026-12-24, in Chrome

## Specified by LSP28

- A grid has a `title`, `gridColumns` (recommended 2–4), optional `visibility` and a list of items.
- An item has `width` and `height` in steps (recommended 1–3), a `type` and `properties`.
- The interface decides how large a step is.
- Items have no position fields. We infer that list order determines placement.

## Observed on Universal Everything

All sizes are CSS pixels. The grid area was at most 880 wide, with 16 between cells and each card
inset 12 inside its cell.

| Window width         | Layout      | Cell width | One step | Two steps | Step ÷ width |
| -------------------- | ----------- | ---------- | -------- | --------- | ------------ |
| 412 (device view)    | Stacked     | 380        | 213      | 442       | 0.56         |
| 968 (device view)    | Stacked     | 880        | 493      | 1002      | 0.56         |
| 1440 (device view)   | Stacked     | 880        | 493      | 1002      | 0.56         |
| 968 (desktop window) | Two columns | 432        | 324      | 664       | 0.75         |

**Unresolved:** the same window width produced both layouts. The cause is unknown.

One card had a 40 high title strip above its frame; the other did not. The two frames had neither a
`sandbox` nor an `allow` attribute.

## Observed in the Grid editor

Reported by the maintainer, not measured: a tile can be resized to the full width of the grid, and to
at least 4 steps high. No height limit was found. The Lab's limit of 6 is its own choice.

In edit mode a whole tile can also be dragged to a new place, and the others rearrange to make room
before it is dropped. The Lab does the same by changing list order, so it can only offer places that
the placement rule can produce.

## Simulator rules

These are the Lab's choices, as implemented.

| Rule               | Value                                                                         |
| ------------------ | ----------------------------------------------------------------------------- |
| Grid area          | At most 880 wide                                                              |
| Gap and card inset | 16 and 12                                                                     |
| `gridColumns`      | 2–4                                                                           |
| Item `width`       | 1 to the column count, so a tile can span the full grid                       |
| Item `height`      | 1–6                                                                           |
| Mobile presets     | Stacked: every item is full width; step is 0.56 × cell width                  |
| Desktop presets    | Columns: step is 0.75 × cell width                                            |
| Item height        | `height × step + (height − 1) × 16`                                           |
| Placement          | List order, first free space from the top left. Rearranging changes the order |

The 0.75 ratio rests on one reading at one width. How three and four columns look has not been
observed.

## Known differences

- The real Grid editor has confirm and undo buttons. The Lab saves every change immediately.

- The Lab always applies its own iframe sandbox and ignores a per-item `sandbox`. The observed frames
  had none, so features such as popups or forms may work there and be blocked in the Lab (decided in
  M3.2).
- Only mini-app (`IFRAME`) tiles and placeholders are simulated, not text, image or social items.
- `visibility` is ignored.

## Viewport presets

| Preset           | Layout  | Grid width                         |
| ---------------- | ------- | ---------------------------------- |
| Small phone, 360 | Stacked | 328 (derived from the 412 reading) |
| Phone, 412       | Stacked | 380                                |
| Tablet, 968      | Stacked | 880                                |
| Desktop          | Columns | 880                                |
