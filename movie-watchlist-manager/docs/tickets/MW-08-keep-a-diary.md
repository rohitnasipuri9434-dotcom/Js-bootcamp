# MW-08: Keep a diary

`■■■■■■■■□□□□` mission 8 of 12

## The story

The product owner wants to see what the viewer did, and a strip that announces
every movie on show.

## What changes on screen

**Now**

```text
Home   My List   Statistics   🔒 Activity
```

**After you finish**

```text
Now showing: 1. Inception • 2. 3 Idiots • 3. Interstellar ...

Activity log                                     [Clear]
Added "Coco" to the watchlist                  10:42:07
Marked movie 6 as watched                      10:41:55
```

## Your file

`src/utils/eventLogger.js`

## Part 1: `visitEachMovie(movies, visit)`

`visit` is a function someone else gives you. You decide **when** to run it, they
decide **what** it does.

```text
movies:   [ Beta ]        [ Alpha ]        [ Gamma ]
              │                │                │
          visit(Beta, 0)   visit(Alpha, 1)  visit(Gamma, 2)
```

Write the repetition yourself, without the list's built-in methods.

## Part 2: `createLogger()`

Each call creates a separate, private diary.

```text
createLogger() ──> { log, getHistory, clear }
                          │
                          ▼
                 [ private entries ]   <- reachable only through these three

diaryOne ──> [ its own entries ]
diaryTwo ──> [ its own entries ]       <- never mixed
```

| Method | Does |
|---|---|
| `log(action)` | stores `{ action: "Added Coco", timestamp: 1767000000000 }` (milliseconds, a number) |
| `getHistory()` | gives the entries, oldest first. Changing what it returns must not affect the diary |
| `clear()` | empties the diary |

## Try it in the browser console

```js
visitEachMovie([{ title: "A" }, { title: "B" }], (m, i) => console.log(i, m.title))
const one = createLogger(), two = createLogger()
one.log("hello")
one.getHistory().push("hack")
one.getHistory().length     // still 1
two.getHistory().length     // 0
```

## Done when

- [ ] Every movie is visited in order with its position
- [ ] Two diaries stay separate
- [ ] Outside code cannot change the entries
- [ ] Your actions show in the Activity tab
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

Where do the entries live after `createLogger` has finished?

---

[← MW-07](MW-07-crunch-the-numbers.md) · [README](../../README.md) · [MW-09 →](MW-09-call-the-server.md)
