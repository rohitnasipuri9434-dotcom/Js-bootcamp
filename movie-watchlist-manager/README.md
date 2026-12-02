# CineTrack — Movie Watchlist Manager

The cinema is dark. You are the junior developer who has to bring it back to
life. The designers built the whole app, but it stays hidden until your code
works. Each mission you finish reveals a new part of it.

## Run

There is nothing to install. From the `movie-watchlist-manager` folder, open the
app directly:

```bash
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

Or run it on a local server (needs Python 3), then visit http://localhost:8000:

```bash
python3 -m http.server 8000    # on Windows: python -m http.server 8000
```

Press Ctrl+C to stop the server. After every change, save and refresh the browser.
The bar at the bottom tells you the current mission and what is still wrong.
Keep the browser console open (F12, or Cmd+Option+I on Mac) to see errors.

## Rules

- Write code only inside `src/models`, `src/utils` and `src/services`.
- Do not edit `index.html`, `ui/`, `styles/`, `src/data/` or `src/api/`.
- Keep the function names and inputs, and keep the `function name() {}` form.
- No `import`, `export`, `require` or libraries. All files share one global scope.
- No HTML, CSS or page code is needed. Your functions take data and return data.
- Do not read `ui/`. Solve from the tickets.

## Missions

Do them in order: [docs/tickets](docs/tickets). Workflow: [docs/workflow.md](docs/workflow.md).
Read one ticket at a time.

## Folder structure

```text
movie-watchlist-manager/
├── index.html      the app (given)
├── styles/         design (given)
├── ui/             screens and mission control (given)
├── src/
│   ├── data/       raw movie records (given)
│   ├── api/        fake server (given)
│   ├── models/     your code
│   ├── utils/      your code
│   └── services/   your code
└── docs/           tickets and workflow
```
