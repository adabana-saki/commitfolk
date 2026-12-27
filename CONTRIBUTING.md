# Adding a craft

One craft is one file in `src/crafts`. Copy the closest existing one, change it, and add it to the list in `src/crafts/index.mjs`.

| Field | What it is |
|---|---|
| `id`, `name`, `place` | `kolam`, `Sikku kolam`, `Tamil Nadu, India`. Name the place as closely as you can |
| `made` | Finishes the sentence "896 contributions, ..." |
| `unit` | Finishes "1 day = ..." |
| `zero` | What a day without commits is, in this craft |
| `about` | One or two sentences. Say what is traditional and what you invented |
| `ink`, `plate` | Colours for the words and the plain area behind them |
| `defs(p)` | Shared shapes. Start every id with `p` |
| `ground(x, y, w, h, p)` | The cloth, wall or floor |
| `days(g, p)` | The days. `each(g, (day, x, y) => ...)` visits them; `day.v` runs from 0 (nothing) to 4 (busiest). One day is 17 x 17 |
| `band(x0, w, p)` | A border 34 high that repeats every 34 or 68 |
| `tool()` | What the maker is holding, with its tip at 0,0 |

Three things make a craft feel real here:

1. **A quiet day is a material, not a hole.** Bare linen, plain stitches, a dot still waiting for its line.
2. **Neighbours notice each other.** Lines join, scraps merge, months share one sheet of paper.
3. **You know it.** Write about something you make, grew up with, or have asked a maker about, and leave out designs that belong to a family, clan or community unless they are yours to share.

Then run:

```sh
npm test
npm run gallery
```

and open `gallery/<your-craft>-graph.svg` in a browser. No packages need installing.
