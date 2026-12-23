# Illustrations for the ready-made blocks

`lumen/js/data/figures/<option>.json` maps a block id to its figures. `lumen/js/views/drawing.js` draws them.
Check and look at them: `node tools/figures/check.js <file.json> <out-dir>` (needs Playwright; draws every figure, reports
errors, overlapping or clipped labels, and writes contact sheets).

```json
{ "rm-physik-physik-11-1": [
  { "scene": 0, "cap": "Caption, one sentence.", "alt": "What can be seen, for someone who cannot see it.",
    "view": [xmin, xmax, ymin, ymax], "items": [ … ] } ] }
```

- `scene`: 0-based scene of the story. The figure stands between the scene's text and its question. `"intro"` = the opening
  drawing on the block's introduction (one per block, first in the list): the block's main idea at a glance, for someone who
  has not learned it yet. `"formula"` with `"formula": k` = a small drawing under formula k (0-based) of `math.formulas`:
  what the formula means, every letter of it visible in the picture. No drawing may answer a question of the story.
- `view`: the visible part of the plane, y upwards. Without `axes` both directions share one scale (a scene), so choose
  about 10 wide × 4–7 high. The drawing is 340 units ("px") wide; taller than 420 px is an error.
- `axes` (optional, for graphs): `{ "x": "$t$ in s", "y": "$v$ in m/s", "xs": 1, "ys": 5, "grid": true }`.
  `xs`/`ys` = tick spacing, or `xt`/`yt` = explicit ticks `[1, [2.5, "$t_1$"]]`. Graphs stretch to `h` px (default 190, set beside
  `view`); `"equal": true` keeps circles round (geometry, vectors). Leave a little room beyond the last tick.
- Labels are text with `$LaTeX$`, at most a few words. German number style in LaTeX: `$2{,}5$`.
- Points are `[x, y]`, or `[x, y, z]` for 3D (x towards the viewer, y right, z up; draw the three axes as arrows).
- Colours `c`: `a` yellow (the main thing), `b` blue, `c` red, `t` white, `m` grey (helper lines). No others.
- Common to all items: `c`, `w` line width, `dash: true`, `label`, `size` (label size, default 13), and where the label sits:
  `pos` = n, ne, e, se, s, sw, w, nw (seen from the point) or c. On lines and arrows the label is on the left side seen
  along the direction; `side: -1` = right side; `at: 0.3` = how far along.

| kind `k` | fields |
|---|---|
| `line`, `poly` | `pts`; poly is closed and tinted (`fill: false` = outline, `solid: true` = strong) |
| `arrow` | `from`, `to`, `both: true` for two heads |
| `fn` | `f: "x^2-4"`, `from`, `to`, `label`, `lx` = x of the label. Functions: sqrt, sin, cos, tan, exp, ln, log(x,b), abs … (radians) |
| `param` | `x: "cos(t)"`, `y: "sin(t)"`, `from`, `to` |
| `area` | `f`, `g` (default 0), `from`, `to`, `label` |
| `dot` | `at`, `open: true` hollow, `r` in px; `dots`: `pts` |
| `circle` | `at`, `r` (or `rx`, `ry`, `rot`), `fill: true`, `solid: true` |
| `rect` | `at` lower left corner, `wh: [w, h]`, `rot` degrees around that corner, `label` in the middle, `lw` line width |
| `angle` | `at`, `from`, `to` degrees counter-clockwise, `r` in px, `label`, `right: true` right-angle mark, `arrow: true` turning direction |
| `text` | `at`, `s`, `pos` |
| `dim` | `from`, `to`, `label`: a measured length |
| `spring` | `from`, `to`, `n` windings |
| `ground` | `from`, `to`: fixed surface, hatched on the right-hand side seen from `from` to `to` (floor: left → right) |
| `into`, `outof` | `at`: field or current into / out of the page |
| `bars` | `data: [[x, height, "name", "value"], …]`, `bw` width; needs `axes` (use `"xt": []`) |
| `part` | circuit part with its wires from `from` to `to`; `p` = resistor, lamp, battery (long line = plus on the `from` side), capacitor, switch, closed, coil, source (AC), meter (`s: "A"` or `"V"`) |
| `field` | direction field of y' = `f` in x and y, `nx`, `ny` |

## What makes a good figure here

1. **It explains.** Draw what the words leave invisible: which way a force points, what an area means, how two graphs relate.
   No decoration, no picture of the setting.
2. **It matches its scene**: same names, same numbers, same situation as the *worked example or explanation* in the text.
3. **It never gives away the answer** to the scene's question, not even in the caption or as a readable value on a graph.
   Draw the worked example instead of the question, or leave the asked quantity as a letter or "?".
4. **It is correct.** Compute coordinates, do not guess them: angles, intersections, vertices, tangents, lengths to scale, forces that
   balance are equally long. Curves come from `fn`, not from hand-placed points.
5. **It is calm.** One idea, at most about 8 labels, yellow for the main thing. Text belongs in the caption.
6. Caption and labels in the language of the block (German, Swiss spelling: ss, no ß). The caption says what to notice, in one or
   two short sentences.
