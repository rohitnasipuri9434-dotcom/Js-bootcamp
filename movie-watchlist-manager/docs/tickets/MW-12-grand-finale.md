# MW-12: Grand finale

## Now
A few buttons are still hidden and search reacts on every key.

## After
"Recommend tonight", "Load all details" and a calm search.

## File
`src/services/advancedService.js`

## Rules
- `loadManyMovies(ids)` leads to `{ loaded: [...], failed: [...] }`; one bad id
  must not lose the others
- `keepTrying(task, attempts)`: `task()` gives a later result. Try again after a
  failure, at most `attempts` times, then fail with the last error
- `waitForPause(action, delay)` gives back a function. `action` runs only when
  that function has not been called for `delay` milliseconds, using the latest inputs

## Explain in your PR
How does your function remember the earlier call?
