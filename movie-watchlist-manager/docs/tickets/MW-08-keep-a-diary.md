# MW-08: Keep a diary

## Now
No record of what the user does.

## After
The "Activity" tab opens and a "Now showing" strip appears.

## File
`src/utils/eventLogger.js`

## Rules
- `visitEachMovie(movies, visit)` runs `visit(movie, position)` for every movie in order.
  Write the repetition yourself, without the list's built-in methods
- `createLogger()` gives back an object with `log`, `getHistory` and `clear`
- `log(action)` stores `{ action, timestamp }`; the timestamp is a number of milliseconds
- Whatever `getHistory()` returns can be changed without affecting the diary
- Two diaries never share entries

## Explain in your PR
Where do the entries live after `createLogger` has finished?
