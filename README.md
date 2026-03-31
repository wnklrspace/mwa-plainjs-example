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

### In a browser without a server

Open `index.html` directly in your browser.

### On a local port

This repo now includes a tiny Node server, which makes it easy to run in environments like StackBlitz.

Start it with:

```bash
npm start
```

By default the app runs at `http://localhost:3000`.

You can also choose a different port:

```bash
PORT=4173 npm start
```

### In StackBlitz

Import the folder into StackBlitz and run:

```bash
npm start
```

StackBlitz will expose the running server preview automatically.
