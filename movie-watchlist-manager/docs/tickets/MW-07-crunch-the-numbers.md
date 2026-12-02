# MW-07: Crunch the numbers

`■■■■■■■□□□□□` mission 7 of 12

## The story

Viewers love numbers about themselves: time spent watching, average score,
favourite genres.

## What changes on screen

**Now**

```text
Home   My List   🔒 Statistics
```

**After you finish**

```text
Statistics
+-------------+ +--------------+ +----------------+
| 3           | | 2h 10m       | | 8              |
| In list     | | Time watched | | Average rating |
+-------------+ +--------------+ +----------------+
Drama    ██████████ 2        Top rated
Comedy   █████      1        1. Alpha ★ 9
```

## Your file

`src/services/statsService.js`

## Worked example

| title | watched | duration | rating | genres |
|---|---|---|---|---|
| Beta | yes | 100 | 7 | Drama |
| Alpha | no | 50 | 9 | Drama, Comedy |
| Gamma | yes | 30 | none | |

| Function | Answer for this table | Why |
|---|---|---|
| `getTotalWatchTime(movies)` | `130` | only watched: 100 + 30 |
| `getAverageRating(movies)` | `8` | (7 + 9) / 2, the missing one is skipped |
| `countByGenre(movies)` | `{ Drama: 2, Comedy: 1 }` | one movie can count in several genres |
| `getTopRated(movies, 1)` | `[ Alpha ]` | a list of whole movies, best first |

## Details

- Average is rounded to one decimal place: ratings 7, 8, 8 give `7.7`
- No ratings at all gives `0`
- `getTopRated(movies)` without a limit gives 3 movies
- The list you receive is not changed

## Try it in the browser console

```js
const clean = normalizeCatalogue(rawMovies)
countByGenre(clean)
getTopRated(clean).map((m) => m.title)
getAverageRating([])        // 0
```

## Done when

- [ ] All four answers match the worked example
- [ ] Empty lists cause no errors
- [ ] A Top 10 row appears on Home
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

What happens in your code when the list is empty?

---

[← MW-06](MW-06-find-it-fast.md) · [README](../../README.md) · [MW-08 →](MW-08-keep-a-diary.md)
