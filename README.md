<h1 align="center">SortLab</h1>

<p align="center">
  Explore eight sorting algorithms, one comparison, swap, or write at a time.
</p>

<p align="center">
  <strong><a href="https://sortlabapp.pages.dev/">Open SortLab</a></strong> ·
  <a href="https://sortlabapp.pages.dev/learn">Browse lessons</a> ·
  <a href="https://sortlabapp.pages.dev/compare/quick/merge">Compare two sorts</a> ·
  <a href="https://sortlabapp.pages.dev/practice">Take a quiz</a>
</p>

[![SortLab homepage showing Bubble Sort comparing 67 and 42, with three values in their final positions and the active pseudocode line highlighted](docs/images/sortlab-home.png)](https://sortlabapp.pages.dev/)

## Try it in a minute

**Can two algorithms make the same number of comparisons but different numbers of swaps?**

1. Open [Bubble Sort vs. Selection Sort](https://sortlabapp.pages.dev/compare/bubble/selection).
2. Choose **Edit array**, enter `5, 4, 3, 2, 1`, then select **Apply array**.
3. Press **Play** and watch the counters. Both algorithms make **10 comparisons**. Bubble Sort swaps adjacent values **10 times**, while Selection Sort puts each minimum in place with **2 swaps** in total.

Try the same experiment with `1, 2, 3, 4, 5`. Which algorithm spots that the array is already sorted?

## Explore the visualizer

- **Follow the code.** Step forward or backward to see the active line of pseudocode and an explanation of what changed. Switch to JavaScript, Python, Java, or C++ to read and copy the implementation.
- **Change the input.** Enter 2–100 integers from 1 to 100, shuffle the current values, or load a preset such as nearly sorted or duplicate values.
- **Compare two approaches.** Run both algorithms on the same array. Each tick moves both sorts forward by one step until they finish. The counters measure operations, and playback speed controls the animation.
- **Check your understanding.** Each lesson includes an experiment and a four-question quiz. [My progress](https://sortlabapp.pages.dev/progress) records completed lessons and your best scores in the current browser. No account is required.

| Key | Action |
| --- | --- |
| <kbd>Space</kbd> | Play or pause when the page has focus |
| <kbd>←</kbd> / <kbd>→</kbd> | Step backward or forward |
| <kbd>R</kbd> | Return to the first step |
| <kbd>Esc</kbd> | Close a dialog or exit the expanded view |

## Algorithm guide

Select a name to open the interactive lesson. The bounds below describe the implementations in [SortLab's sorting engine](src/core/algorithms.js).

| Algorithm | Average time | Worst time | Stable | What to watch |
| --- | --- | --- | :---: | --- |
| [Bubble](https://sortlabapp.pages.dev/sort/bubble) | O(n²) | O(n²) | Yes | A pass with no swaps ends the sort. |
| [Selection](https://sortlabapp.pages.dev/sort/selection) | O(n²) | O(n²) | No | Each pass finds the next minimum before swapping. |
| [Insertion](https://sortlabapp.pages.dev/sort/insertion) | O(n²) | O(n²) | Yes | Each new value moves into the sorted prefix. |
| [Merge](https://sortlabapp.pages.dev/sort/merge) | O(n log n) | O(n log n) | Yes | Two sorted halves combine into one sorted range. |
| [Quick](https://sortlabapp.pages.dev/sort/quick) | O(n log n) | O(n²) | No | Picking the last value as pivot can leave one side empty. |
| [Heap](https://sortlabapp.pages.dev/sort/heap) | O(n log n) | O(n log n) | No | The largest value moves from the root to the end. |
| [Counting](https://sortlabapp.pages.dev/sort/counting) | O(n + k) | O(n + k) | Yes | Cumulative counts determine output positions. |
| [Radix](https://sortlabapp.pages.dev/sort/radix) | O(d(n + b)) | O(d(n + b)) | Yes | Each pass handles one digit, starting with the ones place. |

Here, **n** is the input length, **k** is the number of counters from zero through the largest key, **d** is the number of digits in that key, and **b** is the base (10). A [stable sort](https://sortlabapp.pages.dev/learn/glossary) preserves the relative order of equal keys.

## Run locally

SortLab uses JavaScript modules, CSS, and Vite. Use **Node.js 24 LTS** with npm, or Node.js 22.x starting at 22.14.

```sh
git clone https://github.com/Ankit-Kumar77/Sort-Visualizer.git
cd Sort-Visualizer
npm ci
npm run dev
```

Open [localhost on port 5173](http://127.0.0.1:5173/) or use the address Vite prints. The app runs entirely in the browser. It needs no database, API keys, or backend server.

### Development checks

[![GitHub Actions checks](https://github.com/Ankit-Kumar77/Sort-Visualizer/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/Ankit-Kumar77/Sort-Visualizer/actions/workflows/check.yml)

| Command | Purpose |
| --- | --- |
| `npm run check` | Run ESLint, Prettier checks, unit tests, and a production build. |
| `npm test` | Test sorting, operation counts, examples, quizzes, inputs, and progress. |
| `npm run test:examples` | Run all 24 standalone Python, Java, and C++ programs and verify their output. |
| `npm run test:browser` | Exercise navigation, playback, comparisons, quizzes, and five viewport widths in Chrome. Start the dev server on port 5173 first. |
| `npm run format` | Apply the project's Prettier configuration. |
| `npm run build` | Generate the static site in `dist/`. |
| `npm run preview` | Serve the production build locally. |

[GitHub Actions](.github/workflows/check.yml) runs `npm run check` and `npm run test:examples` on pushes and pull requests. The examples require Python 3, JDK 11 or newer, and a C++17 compiler. Set `PYTHON` or `CXX` to override the default executables.

<details>
<summary><strong>How the visualizer works</strong></summary>

[The sorting functions](src/core/algorithms.js) report operations to [the trace recorder](src/core/trace.js). Each frame stores the array, active indices, pseudocode line, explanation, and running counts. Playback can jump directly to a frame without running the sort again.

A swap counts as two writes to the main array. The counters exclude writes to temporary buffers, index checks, and key-range discovery. Reaching the last frame completes the lesson. Finishing a comparison credits both lessons.

The JavaScript examples come from the same functions that drive playback. The [standalone programs](src/content/examples/) supply the Python, Java, and C++ listings. Switching languages changes the code you see while the JavaScript engine continues to drive the chart.

Scores, lesson completion, and theme preferences stay in local storage under `algorithmAcademyProgress`. Each browser profile and site address has its own history. When storage is unavailable, progress lasts for the current session.

</details>

<details>
<summary><strong>Project structure and contributing a lesson</strong></summary>

| Path | Responsibility |
| --- | --- |
| [index.html](index.html) and [src/main.js](src/main.js) | Page shell, navigation, and browser history |
| [src/core/](src/core/) | Algorithms, operation recording, inputs, code examples, and storage |
| [src/content/](src/content/) | Lessons, pseudocode, standalone programs, glossary, and quiz bank |
| [src/features/](src/features/) | Visualizer, comparisons, quizzes, and progress |
| [src/ui/](src/ui/) and [src/styles/](src/styles/) | Chart rendering, code viewer, controls, themes, and responsive layouts |
| [tests/](tests/) | Unit tests, example checks, and the Playwright scenario |

To add a sorting method, name the function after the lesson ID followed by `Sort`. Put each optional `record?.(...)` call on its own statement so the code viewer can remove it. Its first argument is the one-based pseudocode line number.

Append the lesson to [lessons.js](src/content/lessons.js) to preserve existing progress IDs. Add the quiz, sample programs, and tests. Update the progress limits, lesson totals, and browser scenario before running the checks above.

</details>

<details>
<summary><strong>Cloudflare Pages deployment</strong></summary>

Cloudflare Pages builds the repository root on pushes to `main`. The build command is `npm run build` and the output directory is `dist/`.

The visualizer opens at `/`. Pages serves `index.html` for lesson and quiz paths when the build has no top-level `404.html`. Older hash links still work. The separate [Workers configuration](wrangler.jsonc) enables the same fallback.

</details>

---

Built by [Ankit](https://github.com/Ankit-Kumar77) · [LinkedIn](https://www.linkedin.com/in/ankit-kumarrr)<br>
Icons by [Lucide](https://lucide.dev/) · DM Sans and JetBrains Mono via [Fontsource](https://fontsource.org/)
