# MW-01: Clean the raw reels

## The situation
The old server sends messy, nested records. The app cannot show anything until
each record becomes one clean, predictable movie. Study `src/data/movies.js`
carefully: not every record looks the same.

## Now
A dark screen with one raw record.

## After
The first wall of movies appears.

## File
`src/models/movie.js`

## `normalizeMovie(raw)` returns exactly this shape

```js
{
  id: 2,                       // from "MV-002"
  title: "3 Idiots",           // no extra spaces
  year: 2009,
  language: "Hindi",
  genres: ["Comedy", "Drama"], // [] when missing
  duration: 170,               // always total minutes
  rating: 8.4,                 // the audience score as a number, null when missing
  director: "Rajkumar Hirani", // "Unknown" when missing
  cast: ["Aamir Khan", "R. Madhavan"],
  watched: false
}
```

- Changing the result must never change the raw record
- `normalizeCatalogue(rawList)` returns all movies cleaned

## Explain in your PR
Which records were different from the rest, and how did you handle them?
