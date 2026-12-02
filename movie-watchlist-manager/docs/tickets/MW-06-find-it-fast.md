# MW-06: Find it fast

`■■■■■■□□□□□□` mission 6 of 12

## The story

Twelve movies are easy to scan. A thousand are not. Give viewers search, genre
buttons and sorting.

## What changes on screen

**Now**

```text
CINETRACK   Home   My List                [Add movie]
```

**After you finish**

```text
CINETRACK   Home   My List   [ Search titles ]  [Add movie]
(All) (Sci-Fi) (Drama) (Comedy) ...        [Sort: ... v]
```

## Your file

`src/services/searchService.js`

## The three steps work together

```text
all movies ─> searchByTitle ─> filterByGenre ─> sortMovies ─> screen
              "inter"          "sci-fi"         year, desc
```

## What to write

| Function | Example | Result |
|---|---|---|
| `searchByTitle(movies, text)` | `"AM"` | finds `Gamma` (part of the title, any letter case) |
| `filterByGenre(movies, genre)` | `"comedy"` | finds movies listing `Comedy` |
| `sortMovies(movies, key, order)` | key: `rating`, `year`, `title`<br>order: `asc`, `desc` | a sorted list |

## Movies without a rating always go last

```text
ratings:        7     9     (none)

high to low:    9     7     (none)
low to high:    7     9     (none)
```

The list you receive must keep its original order.

## Try it in the browser console

```js
const clean = normalizeCatalogue(rawMovies)
searchByTitle(clean, "inter")
filterByGenre(clean, "SCI-FI")
sortMovies(clean, "rating", "asc").at(-1).title   // "Untitled Project"
clean[0].title                                    // still "Inception"
```

## Done when

- [ ] Search, genre and sort work separately and together
- [ ] Unrated movies are last in both directions
- [ ] The original order is untouched
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

How did you keep unrated movies last in both directions?

---

[← MW-05](MW-05-my-list.md) · [README](../../README.md) · [MW-07 →](MW-07-crunch-the-numbers.md)
