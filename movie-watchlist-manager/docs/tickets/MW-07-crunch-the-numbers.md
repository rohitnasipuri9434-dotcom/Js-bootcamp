# MW-07: Crunch the numbers

## Now
The "Statistics" tab is locked.

## After
Statistics open and a "Top 10" row appears on Home.

## File
`src/services/statsService.js`

## Rules
- `getTotalWatchTime(movies)` counts minutes of watched movies only
- `getAverageRating(movies)` skips missing ratings, one decimal place, `0` when there are none
- `countByGenre(movies)` → `{ "Sci-Fi": 2, Drama: 1 }`
- `getTopRated(movies, limit)` gives the best movies, 3 when no limit is given
- The list you receive is not changed

## Explain in your PR
What happens in your code when the list is empty?
