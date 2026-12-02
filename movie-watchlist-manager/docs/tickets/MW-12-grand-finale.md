# MW-12: Grand finale

`■■■■■■■■■■■■` mission 12 of 12

## The story

Three last problems: one bad movie id ruins a bulk load, a shaky server fails
at random, and search reacts to every single key press.

## What changes on screen

**Now**

```text
(no Recommend button, no Load all button, search runs on every key)
```

**After you finish**

```text
[Recommend tonight]  ->  "Tonight's pick: Interstellar"
[Load all details]   ->  "Loaded 3, failed 1"
Search waits until you stop typing
```

## Your file

`src/services/advancedService.js`

## 1. `loadManyMovies(ids)`

```text
ids [1, 999, 2] ──> 1 ✔   999 ✘   2 ✔
                         │
                         ▼
          { loaded: [two items], failed: [one item] }
```

One failure must not lose the successful ones. Use the server's movie details for each id.

## 2. `keepTrying(task, attempts)`

`task()` gives a later result that may succeed or fail.

```text
keepTrying(task, 3)

try 1 ✘ ──> try 2 ✘ ──> try 3 ✔  ──> success with that value
try 1 ✘ ──> try 2 ✘ ──> try 3 ✘  ──> fail with the LAST error
try 1 ✔                          ──> stop at once, no more tries
```

## 3. `waitForPause(action, delay)`

It gives back a new function. Calling that function does not run `action` yet.

```text
delay = 400 ms

calls:     "i"   "in"   "int"
time:  ─────┼─────┼──────┼──────── 400 ms quiet ────────┼──>
                                                action("int") runs once
```

Every new call restarts the wait. Only the latest inputs are used.

## Try it in the browser console

```js
loadManyMovies([1, 999, 2]).then(console.log)

const say = waitForPause(console.log, 500)
say("a"); say("b"); say("c")          // only "c" appears, half a second later
```

## Done when

- [ ] One bad id does not lose the others
- [ ] Recommend shows tonight's pick
- [ ] Search waits for a pause (refresh after finishing)
- [ ] The app reaches 12 of 12
- [ ] The bar at the bottom of the app says all missions are complete

## Explain in your PR

How does your function remember the earlier call?

---

[← MW-11](MW-11-go-live.md) · [README](../../README.md)
