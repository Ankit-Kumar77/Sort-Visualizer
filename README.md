# SortLab

[Open SortLab](https://sortlabapp.pages.dev/)

An interactive sorting course built with JavaScript modules, CSS and Vite. Explore Bubble, Selection, Insertion, Merge, Quick, Heap, Counting and Radix Sort. The app runs in the browser and bundles its own icons and fonts.

## Run locally

Use Node.js 22.14 or newer on the Node 22 line, or Node 24 LTS, with npm.

```sh
npm ci
npm run dev
```

Open [the local site](http://127.0.0.1:5173/) or use the address Vite prints. Use the development server to resolve imports and the raw JavaScript example source.

## First lesson

1. Open **Visualizer**. The title is an algorithm selector. The screen starts on the first recorded operation.
2. Use **Edit array** to load a preset or enter 2–100 integers from 1 through 100. **Shuffle** retains the values. Changing **Size** generates a fresh array.
3. Step through a pass. The chart shows values above the bars and zero-based indices below them when there is room. The highlighted pseudocode and explanation follow the current step. Use the arrow beside **JavaScript** to choose Java, C++ or Python. The copy button copies the active example without line numbers.
4. Open **Compare** to examine the same input under two algorithms. Pick a different algorithm using either title.
5. Open **Learn** for the lesson library and glossary. Try the experiment in each lesson, answer the four questions in **Practice**, then check **My progress**.

| Shortcut | Action |
| --- | --- |
| Space | Play or pause when focus is on the page |
| Left or right arrow | Move one operation backward or forward |
| R | Reset to the first operation |
| Escape | Exit expanded view or close the input dialog |

### Interpreting results

Comparisons count decisions between keys. Each swap counts as two writes. Writes measure assignments to the main array. Auxiliary buffer writes, index checks and key-range discovery are excluded. In Compare, one tick advances each unfinished algorithm by one recorded step. Animation speed is independent of CPU performance. Fast playback can group several steps in one repaint. The step buttons and timeline can reach every recorded frame.

A lesson is marked complete when its visualization reaches the end. A completed comparison credits both lessons. Quiz attempts keep the best percentage. Progress uses the existing `algorithmAcademyProgress` local storage key, including the original numeric lesson IDs. Data stays in the same browser profile and origin. Switching ports or domains starts a separate history. If storage is unavailable the app keeps progress in memory for the session.

## Quality checks

| Command | Purpose |
| --- | --- |
| `npm run check` | Run ESLint, Prettier checks, unit tests and the production build |
| `npm test` | Check algorithms, runnable examples, trace states, counts, quizzes, inputs and progress |
| `npm run test:examples` | Run the 24 standalone Python, Java and C++ examples and check their output against each lesson's sample array |
| `npm run test:browser` | Run the Playwright CLI smoke test in Chrome with the dev server running at port 5173 |
| `npm run format` | Apply project formatting |
| `npm run build` | Generate optimized static assets in `dist/` |
| `npm run preview` | Serve the generated build locally |

GitHub Actions runs `npm run check` on pushes and pull requests. The separate browser script uses installed Google Chrome and an isolated Playwright CLI session. It tests playback of all eight algorithms, both comparison charts, keyboard controls, a complete quiz, local persistence, theme switching and five viewport widths.

## Cloudflare deployment

Cloudflare Pages builds the repository root on pushes to `main`. Use `npm run build` and publish `dist/`. No database or secrets are required.

The visualizer opens at `/`. Lessons, comparisons and quizzes have shareable paths such as `/sort/radix`, `/compare/quick/merge` and `/practice/heap`. Older hash links still open the same views. Pages automatically serves `index.html` for these routes when there is no top-level `404.html`. The separate Workers configuration in `wrangler.jsonc` enables the same fallback.

## Project structure

| Path | Responsibility |
| --- | --- |
| `index.html`, `src/main.js` | Document shell, navigation and browser history |
| `src/core/` | Sorting functions, operation recording, input generation, code examples and storage |
| `src/content/` | Lesson data, pseudocode, exercises, glossary and quiz bank |
| `src/features/` | Visualization, comparison, practice and progress screens |
| `src/ui/` | Shared controls, chart rendering and code viewer |
| `src/styles/` | Theme variables, layouts and responsive component styles |
| `public/` | Brand mark and favicon |
| `tests/` | Node tests and the Playwright CLI scenario |
| `docs/archive/` | Historical notes from the earlier Algorithm Academy version |

### Running the examples

Each folder under `src/content/examples/` contains a complete `Main.java`, `main.cpp` and `main.py` program. The page displays the same source files that the example tests run. JavaScript examples come from the visualization engine. Switching languages changes the listing while the same JavaScript engine continues to animate the array.

The example tests use Python 3, JDK 11 or newer and a C++17 compiler. Set `PYTHON` or `CXX` to override the default executable paths. These tools are only needed to run the examples locally.

### Adding a sorting method

Add the function to `src/core/algorithms.js` using the lesson ID followed by `Sort`. Keep each optional `record?.(...)` call in its own statement. The viewer removes these calls from the source to create the runnable example. The first argument is the one-based line in the lesson’s pseudocode. Add lesson and question entries, retain the existing lesson ID order, and update the progress bounds and browser scenario for the new method. Run both quality checks before merging.

## Credits

Created by [Ankit](https://github.com/Ankit-Kumar77) · [LinkedIn](https://www.linkedin.com/in/ankit-kumarrr). Icons by Lucide. DM Sans and JetBrains Mono are bundled through Fontsource.
