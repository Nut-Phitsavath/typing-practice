# Typing Practice

A typing trainer that looks and works like a retro typewriter. It tracks your speed and mistakes on every key, then builds practice around your weak spots.

**[Try it live](https://nut-phitsavath.github.io/typing-practice/)**

## What it does

- Eleven modes, including timed rounds, famous quotes, your own text, numbers and symbols
- Lessons built around your three weakest keys
- A marker to race that moves at your best speed
- A speed chart and key map, with progress you can save to a file and load back

## How it is built

Plain HTML, CSS and JavaScript. There is no framework, build step or dependency.

- `script.js`: the app
- `progress.js`: saved progress and text helpers, kept away from the page so they can be tested
- `sentences.js`: practice sentences and quotes

## Run it

Open `index.html` in a browser. To run the tests:

```bash
node --test progress.test.js
```

The desk texture is credited in [img/CREDITS.md](img/CREDITS.md).
