# DSA Sorting Visualizer

An interactive React app that visualizes how classic sorting algorithms work,
step by step — built to combine algorithmic fundamentals (DSA) with frontend
engineering (React, component design, animation via state).

## Live demo

_Add your deployed link here after deploying to Vercel/Netlify._

## Features

- **5 algorithms implemented from scratch as JS generator functions:**
  Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort
  (see `src/algorithms/sortingAlgorithms.js`)
- Step-by-step animation — each algorithm `yield`s a snapshot after every
  comparison/swap, decoupling algorithm logic entirely from the UI/animation
  layer
- Adjustable array size (5–80 elements) and playback speed
- Live comparison and swap counters
- Big-O complexity reference panel (best/average/worst/space) per algorithm
- Play / Pause / Resume / Reset controls

## Tech stack

- React 18 + Vite
- Plain CSS (custom properties, no UI framework)
- Node's built-in `assert` module for algorithm correctness tests
- GitHub Actions CI — runs algorithm tests + production build on every push/PR

## Why generator functions?

Rather than running an algorithm to completion and animating the *result*,
each algorithm is written as a generator that pauses and `yield`s a snapshot
after every meaningful step. This means:

- The algorithm implementation is 100% pure JS with zero UI dependencies —
  fully unit-testable in isolation (`test/sortingAlgorithms.test.js`)
- The React layer just pulls one step at a time (`generator.next()`) on a
  timer, so animation speed is completely decoupled from algorithm logic

## Project structure

```
dsa-visualizer/
├── src/
│   ├── algorithms/sortingAlgorithms.js   # pure JS, generator-based, framework-agnostic
│   ├── components/
│   │   ├── Bars.jsx              # renders the array as animated bars
│   │   ├── Controls.jsx          # algorithm/size/speed selectors + play controls
│   │   └── ComplexityPanel.jsx   # Big-O reference table
│   └── App.jsx                   # drives the generator step-by-step
├── test/sortingAlgorithms.test.js  # correctness tests for all 5 algorithms
└── .github/workflows/ci.yml
```

## Getting started

```bash
npm install
npm test        # verifies all 5 algorithms correctly sort 7 different test cases
npm run dev      # http://localhost:5174
npm run build    # production build
```

## Testing approach

Each algorithm is tested against 7 cases — a normal array, single element,
empty array, all-duplicate values, reverse-sorted, already-sorted, and
negative numbers — and checked against `Array.prototype.sort` as the
source of truth. All 35 assertions (5 algorithms × 7 cases) pass.

## Possible next steps

- Add graph algorithms (BFS/DFS pathfinding grid visualizer)
- Add a searching algorithms tab (binary search, linear search)
- Persist user's preferred algorithm/settings
- Add Jest + React Testing Library coverage for the UI components
