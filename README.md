# SortLab ⚡

An interactive sorting algorithm visualizer built with vanilla JavaScript. Watch Bubble Sort, Selection Sort, Merge Sort, and Quick Sort animate in real-time on a dynamic bar chart.

![SortLab Screenshot](https://img.shields.io/badge/status-stable-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

- **4 Algorithms** — Bubble Sort, Selection Sort, Merge Sort, Quick Sort
- **Real-time Animation** — Color-coded bars showing comparisons, swaps, and sorted elements
- **Interactive Controls** — Adjust array size (10–150), animation speed, shuffle, start/stop
- **Live Statistics** — Comparisons, swaps, elapsed time updated in real-time
- **Beautiful Dark UI** — Glassmorphism panels, gradient accents, smooth transitions
- **Responsive** — Works on desktop and mobile

## 🚀 Quick Start

No dependencies — just open `index.html` in your browser:

```bash
# Clone and open
git clone https://github.com/abdulazeez/sortlab.git
cd sortlab
open index.html    # macOS
# or: xdg-open index.html (Linux) / start index.html (Windows)
```

Or use a local server:

```bash
npx serve .
```

## 🏗️ Architecture

The project uses a clean **generator-based architecture** where each algorithm yields actions that the visualizer interprets:

```
algorithms.js  →  yields { type: 'compare', indices: [i, j] }
                  yields { type: 'swap', indices: [i, j] }
                  yields { type: 'overwrite', index, value }
                  yields { type: 'sorted', index }

visualizer.js  →  Steps through generator, maps actions to CSS classes
                  Handles timing, stats tracking, start/stop lifecycle

main.js        →  Wires DOM controls to the Visualizer & SortAlgorithms
```

This design makes adding new algorithms trivial — just write a generator that yields actions.

## 📁 Project Structure

```
sortlab/
├── index.html          # Entry point
├── css/
│   └── style.css       # Dark theme with custom properties
├── js/
│   ├── algorithms.js   # Generator-based sort implementations
│   ├── visualizer.js   # Rendering & animation engine
│   └── main.js         # DOM setup & controls
└── README.md
```

## 🎨 Algorithm Colors

| Color | Meaning |
|-------|---------|
| 🟣 Purple | Default bar |
| 🟡 Yellow | Being compared |
| 🔴 Red | Being swapped |
| 🟢 Green | Sorted in place |
| 🔵 Cyan | Pivot (Quick Sort) |

## 📊 Complexity Reference

| Algorithm | Best | Average | Worst | Space |
|-----------|------|---------|-------|-------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |

## 📄 License

MIT © [Abdulazeez](https://github.com/abdulazeez)
