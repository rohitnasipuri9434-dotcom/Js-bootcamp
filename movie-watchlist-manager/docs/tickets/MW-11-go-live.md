# MW-11: Go live

## Now
"Offline mode", and My List is one mixed pile.

## After
The app connects to the server and My List splits into "To watch" and "Watched".

## File
`src/services/catalogueService.js`

## Rules
- `loadCatalogue()` gets all movies from the server and cleans them
- It leads to `{ movies, error: null }`
- When the server fails it still succeeds, with `{ movies: [], error: "the message" }`
- Write it so it reads from top to bottom, with no `.then`
- `groupByStatus(watchlist)` → `{ watched: [...], unwatched: [...] }`

## Explain in your PR
What does the caller receive before the movies arrive?
