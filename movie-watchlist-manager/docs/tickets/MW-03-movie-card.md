# MW-03: Design the movie card

## Now
Grey `?` posters with plain text.

## After
Poster artwork, the big featured banner and a readable line on hover.

## File
`src/utils/formatters.js`

## Rules
- `formatDuration(148)` → `"2h 28m"`, `(45)` → `"45m"`, `(120)` → `"2h"`, `(0)` → `"0m"`
- `formatMovie(movie)` → `"Inception (2010) | 2h 28m | Rating: 8.8"`
- Without a rating it ends with `Rating: N/A`; a rating of `0` is still shown as `0`

## Explain in your PR
Why can a rating of 0 cause a bug?
