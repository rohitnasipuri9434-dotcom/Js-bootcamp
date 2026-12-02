# MW-06: Find it fast

## Now
No search box, no genre buttons, no sorting.

## After
All three appear and work together.

## File
`src/services/searchService.js`

## Rules
- `searchByTitle(movies, text)` matches part of a title, upper or lower case
- `filterByGenre(movies, genre)` ignores upper or lower case
- `sortMovies(movies, key, order)`: key is `rating`, `year` or `title`; order is `asc` or `desc`
- Movies without a rating always come last
- The list you receive keeps its order

## Explain in your PR
How did you keep unrated movies last in both directions?
