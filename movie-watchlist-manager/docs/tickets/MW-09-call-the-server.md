# MW-09: Call the server

## Now
No way to see cast or reviews.

## After
"Details" and "More info" open a pop-up that loads from the server.

## File
`src/services/movieLoader.js` (read `src/api/fakeMovieApi.js` first)

## Rules
- `loadMovieDetails(id, done)` gets details, then reviews, then cast
- Success: `done(null, { details, reviews, cast })`, where `details` is the server record
- Failure: `done(error)`
- `done` runs exactly once
- Use only what the server file gives you for this ticket

## Explain in your PR
In what order do your lines actually run?
