# MW-10: Make it faster

## The situation
The team finds the last solution hard to read, and users find it slow.

## Now
One "Load details" button, about 900 ms.

## After
"Step by step" and "Turbo load" buttons. Turbo takes about 400 ms.

## File
`src/services/movieLoader.js`

## Rules
- `modernize(serverFunction)` gives back a new function. It takes the same inputs
  without the last one, and returns an object the caller can use as
  `.then(...)` for success and failure
- `loadStepByStep(id)` starts each request after the previous one finishes
- `loadAllAtOnce(id)` finishes in about the time of the slowest request
- Both lead to `{ details, reviews, cast }`, and fail for an unknown id

## Explain in your PR
Why is one faster? When would that approach be impossible?
