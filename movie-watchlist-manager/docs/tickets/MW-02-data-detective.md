# MW-02: Data detective

`■■□□□□□□□□□□` mission 2 of 12

## The story

The content team keeps asking questions: "Which movie has id 3?", "What did each
director make?", "How many movies per language?" Reorganise the clean movies to answer them.

## What changes on screen

**Now**

```text
+------------------------------------------+
|  All movies                              |
|  [ ? ] [ ? ] [ ? ] [ ? ]                 |
+------------------------------------------+
```

**After you finish**

```text
+------------------------------------------+
|  Directors                               |
|  +----------------+  +----------------+  |
|  | C. Nolan       |  | R. Hirani      |  |
|  | Inception, ... |  | 3 Idiots       |  |
|  +----------------+  +----------------+  |
|  English 6 · Hindi 4 · Korean 1 · ...    |
+------------------------------------------+
```

## Your file

`src/services/insightService.js`

## The same list, organised three ways

```text
YOU RECEIVE
[ {id:1, title:"Inception",    director:"Nolan",  language:"English"},
  {id:2, title:"3 Idiots",     director:"Hirani", language:"Hindi"},
  {id:3, title:"Interstellar", director:"Nolan",  language:"English"} ]

indexById                 titlesByDirector                      countByLanguage
{                         {                                     {
  1: {whole movie},         Nolan:  ["Inception",                 English: 2,
  2: {whole movie},                  "Interstellar"],             Hindi: 1
  3: {whole movie}          Hirani: ["3 Idiots"]                }
}                         }
```

## What to write

| Function | Keys of your answer | Values of your answer |
|---|---|---|
| `indexById(movies)` | each movie id | the whole movie |
| `titlesByDirector(movies)` | each director name | list of that director's titles, in the order they appear |
| `countByLanguage(movies)` | each language | how many movies use it |

An empty list always gives an empty object `{}`.

## Try it in the browser console

```js
const clean = normalizeCatalogue(rawMovies)
indexById(clean)[3].title                  // "Interstellar"
titlesByDirector(clean)["Christopher Nolan"]
countByLanguage(clean)                     // { English: 6, Hindi: 4, Korean: 1, French: 1 }
countByLanguage([])                        // {}
```

## Done when

- [ ] All three answers match the shapes above
- [ ] A director with several movies has all of them
- [ ] Empty lists give `{}`
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

When is looking up by id better than going through the whole list?

---

[← MW-01](MW-01-clean-the-raw-reels.md) · [README](../../README.md) · [MW-03 →](MW-03-movie-card.md)
