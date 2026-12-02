# MW-09: Call the server

`■■■■■■■■■□□□` mission 9 of 12

## The story

Cast and reviews live on a server, and the server is slow. You cannot get an answer
immediately: you hand the server a function, and it runs that function when it is ready.

Read `src/api/fakeMovieApi.js` before you start. Use only what it gives you.

## What changes on screen

**Now**

```text
+---------+
| INCEPT. |
| [+ My List]          (no way to see details)
+---------+
```

**After you finish**

```text
      +-- INCEPTION -----------------+
      | [Load details]               |
      | Finished in 905 ms           |
      | Cast:    Leonardo DiCaprio.. |
      | Reviews: Loved Inception     |
      +------------------------------+
```

## Your file

`src/services/movieLoader.js`

## `loadMovieDetails(id, done)`

```text
time ─────────────────────────────────────────────────────>

ask details ──300ms──> got it
                       ask reviews ───400ms───> got it
                                                ask cast ─200ms─> got it
                                                                  done(...)
                                                          total about 900 ms
```

## What `done` receives

| Situation | Call | Meaning |
|---|---|---|
| Everything worked | `done(null, { details, reviews, cast })` | `details` is the record exactly as the server sent it |
| Any step failed | `done(error)` | pass the server's error on, and stop |

`done` runs **exactly once**, never zero times and never twice.

```text
details ok? ──no──> done(error)  STOP
    │yes
reviews ok? ──no──> done(error)  STOP
    │yes
cast ok?    ──no──> done(error)  STOP
    │yes
done(null, everything)
```

## Try it in the browser console

```js
loadMovieDetails(1, console.log)     // null, { details, reviews, cast }
loadMovieDetails(999, console.log)   // an error, printed once
console.log("when does this line print?")
```

## Done when

- [ ] Success and failure both reach `done` as shown
- [ ] `done` never runs twice
- [ ] Details open in the app
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

In what order do your lines actually run?

---

[← MW-08](MW-08-keep-a-diary.md) · [README](../../README.md) · [MW-10 →](MW-10-make-it-faster.md)
