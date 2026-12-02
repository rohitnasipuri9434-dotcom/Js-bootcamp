# MW-04: Guard the gate

## Now
Nobody can add a movie.

## After
An "Add movie" button appears. Bad input is explained in red.

## File
`src/utils/validators.js`

## Rules
- `validateMovie(data)` → `{ isValid: true/false, errors: ["message", ...] }`
- Title must contain real text
- Year is a whole number from 1888 to the current year
- Duration is more than 0
- Rating is optional; when given it is from 0 to 10
- Genres is a list of text values
- Report every problem at once
- `validateMovie(null)` reports a problem and does not crash

## Explain in your PR
Which input was hardest to check reliably, and why?
