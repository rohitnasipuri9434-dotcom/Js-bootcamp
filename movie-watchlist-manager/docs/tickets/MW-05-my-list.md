# MW-05: Build My List

`■■■■■□□□□□□□` mission 5 of 12

## The story

Viewers want a personal list: add a movie, mark it as watched, remove it. The app
keeps the list; your functions make the **next version** of it.

## What changes on screen

**Now**

```text
Home   🔒 My List   🔒 Statistics   🔒 Activity
```

**After you finish**

```text
Home   My List (2)   🔒 Statistics   🔒 Activity

My List
+-----------+   +-----------+
| Inception |   | Coco      |
| [Watched] |   | [Watched] |
| [Remove]  |   | [Remove]  |
+-----------+   +-----------+
```

## Your file

`src/services/watchlistService.js`

## The golden rule: old list stays, new list comes out

```text
 old list  [A, B] ──> addMovie(old, C) ──> new list [A, B, C]
    │
    └──> still [A, B]  ✔

 old list  [A, B] ──> markAsWatched(old, B.id) ──> new list [A, B*]
    │                                               B* = copy with watched info
    └──> B inside it still says watched: false  ✔
```

## What to write

| Function | New list contains | Raise an error when |
|---|---|---|
| `addMovie(watchlist, movie)` | everything, plus `movie` at the end | the id is already there: `Movie already in watchlist` |
| `removeMovie(watchlist, movieId)` | everything except that movie | the id is not there: `Movie not found` |
| `markAsWatched(watchlist, movieId)` | same movies; that one has `watched: true` and a `watchedAt` value | the id is not there: `Movie not found` |

The error text must match exactly. The app shows it to the user.

## Try it in the browser console

```js
const list = [{ id: 1, title: "A", watched: false }]
const bigger = addMovie(list, { id: 2, title: "B", watched: false })
list.length                    // still 1
bigger.length                  // 2
markAsWatched(list, 1)
list[0].watched                // still false
removeMovie(list, 99)          // error: Movie not found
```

## Done when

- [ ] Add, watched and remove work in the app
- [ ] Adding the same movie twice shows a red message
- [ ] Your input list and its movies never change
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

What could go wrong if you changed the list you received?

---

[← MW-04](MW-04-guard-the-gate.md) · [README](../../README.md) · [MW-06 →](MW-06-find-it-fast.md)
