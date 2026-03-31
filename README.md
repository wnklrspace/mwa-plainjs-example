# Harbor Health Planner Demo

A small demo app that shows how to build an interactive web interface with basic HTML, CSS, and JavaScript.

The app renders a list of care services, lets you add them to a plan, and updates the screen after each click. There is no framework, no build step, and no dependency install.

## Files

- `index.html` sets up the page and loads the stylesheet and script.
- `styles.css` contains the layout and visual styling.
- `script.js` contains the data, the render functions, and the click handling.

## What it demonstrates

- rendering UI with plain JavaScript,
- storing app state in a simple variable,
- updating state when buttons are clicked,
- re-rendering the page with `innerHTML`, and
- using event delegation for button actions.

## Running the demo

Open `index.html` directly in your browser.

If you want to serve it locally instead, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
