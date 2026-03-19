# Simple Calculator

A small, responsive calculator built with HTML, CSS and JavaScript. It supports basic arithmetic (addition, subtraction, multiplication, division), decimals, Clear (AC), Backspace (DEL), equals, and keyboard input.

I created the markup, styling, and JS logic, wired button clicks and keyboard handling, handled decimal edge-cases and division-by-zero, and included a clean responsive layout. Next you can run it locally, tweak the styles, or add features like percent, sign-change, memory, or expression parsing with operator precedence.

## Files
- `index.html` — the page markup and layout.
- `styles.css` — styling and responsive layout.
- `script.js` — calculator logic and keyboard support.

## Features
- Basic arithmetic: + − × ÷
- Decimal numbers support
- Clear (AC) and Delete (DEL / Backspace)
- Equals (= / Enter)
- Keyboard support (numbers, ., +, -, *, /, Enter, Backspace, Escape)
- Division-by-zero handling (shows `Error`)
- Simple responsive design for small screens

## Usage
1. Save the three files (`index.html`, `styles.css`, `script.js`) in the same folder.
2. Open `index.html` in your browser.

Optional: serve the folder with a local HTTP server for development:
- Python 3: `python -m http.server 8000`
- Node (http-server): `npx http-server .`

Then open http://localhost:8000 in your browser.

## Keyboard Shortcuts
- 0–9: Enter digits
- . : Decimal point
- +, -, *, / : Operators
- Enter or = : Evaluate
- Backspace : Delete last digit
- Escape : Clear (AC)

## Development notes
- The current implementation computes operations sequentially when chaining operators (no operator precedence). For example, pressing `2 + 3 * 4` will compute after each operator is entered rather than following math precedence rules.
- Floating-point results are rounded to 12 significant decimal places to avoid long floating artifacts.

## Possible improvements
- Add operator precedence / expression parser so `2 + 3 * 4` → `14`.
- Add percent (%) and sign-toggle (+/−).
- Add memory (M+, M-, MR, MC).
- Improve accessibility (focus styles, ARIA labels for buttons).
- Animations and theme toggles (dark mode).

## Contributing
Feel free to open issues or send pull requests if you want enhancements or bug fixes. Small changes like CSS tweaks or adding features are welcome.

## License
MIT License — see below.

MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

[Full MIT text omitted for brevity — include it in your repo if needed.]