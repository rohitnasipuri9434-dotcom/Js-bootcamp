# MW-11: Go live

`■■■■■■■■■■■□` mission 11 of 12

## The story

Time to take the movies from the server instead of the local file, and to tidy My
List. Servers can fail, and the app must survive that.

## What changes on screen

**Now**

```text
| Offline mode: showing your cleaned local data. |

My List: [Inception ✔] [Coco] [Up ✔]     (mixed)
```

**After you finish**

```text
| Connected: 12 movies loaded from the server.   |

To watch (1):  [Coco]
Watched  (2):  [Inception ✔] [Up ✔]
```

## Your file

`src/services/catalogueService.js`

## `loadCatalogue()`

```text
server ──raw records──> your cleaning from MW-01 ──> { movies: [...], error: null }

server ──fails────────────────────────────────────> { movies: [],    error: "the message" }
```

Notice the second line: even when the server fails, `loadCatalogue` itself
**succeeds**. The caller only has to look at `error`.

Write it so it reads from top to bottom, with no `.then`.

## `groupByStatus(watchlist)`

```text
[A ✔, B, C ✔]  ──>  { watched: [A, C], unwatched: [B] }
```

## Try it in the browser console

```js
loadCatalogue().then(console.log)
groupByStatus([{ title: "A", watched: true }, { title: "B", watched: false }])

// pretend the server is down (refresh the page afterwards)
window.fetchAllMovies = (done) => done(new Error("down"))
loadCatalogue().then(console.log)     // { movies: [], error: "down" }
```

## Done when

- [ ] The banner says the app is connected
- [ ] A broken server gives the error shape, not a crash
- [ ] My List is split into two groups
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

What does the caller receive before the movies arrive?

---

[← MW-10](MW-10-make-it-faster.md) · [README](../../README.md) · [MW-12 →](MW-12-grand-finale.md)
