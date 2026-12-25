# Gear Calculator

A bicycle gear calculator that runs entirely in the browser. Drag numbered circles to change chainrings and cassette cogs, then hover a gear to see its gear inches and speed.

- A column for every gear, on a gear inch scale
- Compare two setups side by side (Setup B is drawn in teal)
- Wheel size (16" to 32", including 27", 650B and 700c) and a tire width slider from 20 mm to 5", with an editable circumference
- Cadence and mph / km/h
- Keyboard accessible: arrow keys move a gear, Delete removes it
- No build step, no dependencies, no tracking

Part of a set of free bicycle-building tools started by Matt Cardinal of Signal Cycles.

## Run it locally

ES modules need a web server (opening `index.html` directly won't work):

```
npm start
```

Then open http://localhost:8000.

## Test

```
npm test
```

The math lives in `src/gearing.js` with no DOM access, and is covered by `test/gearing.test.js`.

## Project layout

```
index.html       page markup
src/gearing.js   pure gearing math (tested)
src/app.js       UI: drawing, dragging, views
src/style.css    styles
test/            unit tests for the math
```

## Feedback and feature requests

Open an [issue](../../issues/new/choose). Issues are requests, not commitments: this is a spare-time project, so replies may be slow.

Pull requests are welcome. For anything bigger than a small fix, please open an issue first so we can agree on the approach.

## Disclaimer

Results are calculations, not engineering advice. Verify anything that matters before you buy parts or cut tubes.

## License

[MIT](LICENSE)

## About the wheel sizes

Wheel sizes use the ISO bead seat diameter (16" = 305, 18" = 355, 20" = 406, 24" = 507, 26" = 559, 650B = 584, 700c / 29" = 622, 27" = 630, 32" = 686 mm). Rolling circumference is estimated from the bead seat diameter and tire width. Real circumference varies with the tire, pressure and load, so you can type your own value into the circumference box. Note that some older "20 inch" (451) and "16 inch" (349) wheels use different bead seat diameters.
