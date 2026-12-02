# MW-10: Make it faster

`■■■■■■■■■■□□` mission 10 of 12

## The story

Your last solution works, but the team finds it hard to read and viewers find it
slow. Improve both.

## What changes on screen

**Now**

```text
[Load details]                         about 900 ms
```

**After you finish**

```text
[Load details] [Step by step] [Turbo load]
                  900 ms          400 ms
```

## Your file

`src/services/movieLoader.js`

## Step 1: `modernize(serverFunction)`

Wrap a server function so it is nicer to use.

```text
OLD STYLE                              NEW STYLE
fetchCast(1, yourFunction)             const newFetchCast = modernize(fetchCast)
                                       newFetchCast(1)
                                         .then(success, failure)
```

It must work for any server function, whatever number of inputs come before the last one.

## Step 2: two ways of loading

```text
loadStepByStep(id)          one after another
details ███░░░░░░
reviews    ████░░
cast           ██            total ≈ 300 + 400 + 200 = 900 ms

loadAllAtOnce(id)           all started together
details ███
reviews ████
cast    ██                   total ≈ the slowest one = 400 ms
```

| Function | Success gives | Unknown id |
|---|---|---|
| `loadStepByStep(id)` | `{ details, reviews, cast }` | fails |
| `loadAllAtOnce(id)` | `{ details, reviews, cast }` | fails |

## Try it in the browser console

```js
modernize(fetchCast)(1).then(console.log)

console.time("turbo")
loadAllAtOnce(1).then((data) => { console.log(data); console.timeEnd("turbo") })

loadAllAtOnce(999).then(console.log, (error) => console.log(error.message))
```

## Done when

- [ ] Both loaders give the same shape
- [ ] Step by step takes about 900 ms, turbo about 400 ms
- [ ] Unknown ids end in failure
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

Why is one faster? When would that approach be impossible?

---

[← MW-09](MW-09-call-the-server.md) · [README](../../README.md) · [MW-11 →](MW-11-go-live.md)
