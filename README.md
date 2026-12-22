# Gear Calculator

A bicycle gear calculator that runs entirely in the browser. Drag numbered circles to change chainrings and cassette cogs, then hover a gear to see its gear inches and speed.

- Three views: columns, line and chart
- Compare two setups side by side (Setup B is drawn in teal)
- Tire size, circumference, cadence and mph / km/h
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
