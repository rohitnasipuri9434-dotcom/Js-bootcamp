# MW-05: Build My List

## Now
The "My List" tab is locked.

## After
You can add movies, mark them watched and remove them.

## File
`src/services/watchlistService.js`

## Rules
- `addMovie(watchlist, movie)`, `removeMovie(watchlist, movieId)` and
  `markAsWatched(watchlist, movieId)` each give back a new list
- The list you receive, and the movies in it, stay exactly as they were
- Adding the same id twice raises an error: `Movie already in watchlist`
- An unknown id raises an error: `Movie not found`
- A watched movie has `watched: true` and a `watchedAt` value

## Explain in your PR
What could go wrong if you changed the list you received?
