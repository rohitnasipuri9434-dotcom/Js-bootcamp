# MW-01: Clean the raw reels

`■□□□□□□□□□□□` mission 1 of 12

## The story

The old server stores every movie as a deep, messy record. The screens need a
simple, flat movie. You are the translator between the two.

Open `src/data/movies.js` first and compare several records. They do not all look the same.

## What changes on screen

**Now**

```text
+------------------------------------------+
|  BRING CINETRACK TO LIFE                 |
|  { "movie_id": "MV-001", "info": { ...   |
|  (only one raw record, no movies)        |
+------------------------------------------+
```

**After you finish**

```text
+------------------------------------------+
|  All movies                              |
|  [ ? ]      [ ? ]      [ ? ]      [ ? ]  |
|  Inception  3 Idiots   Interste.. The ..  |
+------------------------------------------+
```

## Your file

`src/models/movie.js`

## One record, before and after

```text
RAW RECORD (what you receive)              CLEAN MOVIE (what you give back)

movie_id: "MV-002" ----------------------> id: 2
info
 ├─ name: "  3 Idiots " -----------------> title: "3 Idiots"
 └─ released
     ├─ year: 2009 ----------------------> year: 2009
     └─ month: "December"                  (not needed)
runtime
 ├─ hours: 2      ┐
 └─ minutes: 50   ┘----------------------> duration: 170
tags
 ├─ language: "Hindi" -------------------> language: "Hindi"
 └─ genres: [...] -----------------------> genres: ["Comedy", "Drama"]
people
 ├─ director: "Rajkumar Hirani" ---------> director: "Rajkumar Hirani"
 └─ cast: [...] -------------------------> cast: ["Aamir Khan", "R. Madhavan"]
scores
 ├─ { source: "critics",  value: 79 }      (ignore)
 └─ { source: "audience", value: "8.4" } -> rating: 8.4
                                           watched: false   (always starts false)
```

## Watch out for these differences

| In the raw data | In your clean movie |
|---|---|
| Title has extra spaces | spaces at the start and end removed |
| Length is `{ value: 148, unit: "min" }` | `duration: 148` |
| Length is `{ hours: 2, minutes: 50 }` | `duration: 170` |
| Rating is text, `"8.4"` | a number, `8.4` |
| The audience score is not first in the list | still found |
| No audience score | `rating: null` |
| No director | `director: "Unknown"` |
| No genres | `genres: []` |

## What to write

| Function | You receive | You give back |
|---|---|---|
| `normalizeMovie(raw)` | one raw record | one clean movie with exactly the fields above |
| `normalizeCatalogue(rawList)` | a list of raw records | a list of clean movies, same order |

The raw record must stay untouched, even if someone later changes your clean movie
(for example by adding a genre to it).

## Try it in the browser console

```js
normalizeMovie(rawMovies[1])
normalizeMovie(rawMovies[10])        // the one with missing information
normalizeCatalogue(rawMovies).length // 12
```

## Done when

- [ ] `rawMovies[1]` gives exactly the clean movie shown above
- [ ] The movie with missing information has no errors
- [ ] All 12 records are cleaned
- [ ] The raw data is unchanged
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

Which records were different from the rest, and how did you handle them?

---

[README](../../README.md) · [MW-02 →](MW-02-data-detective.md)
