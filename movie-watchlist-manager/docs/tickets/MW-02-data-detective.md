# MW-02: Data detective

## The situation
The content team has questions about the clean movies.

## Now
Movies are listed, but nothing is organised.

## After
A "Directors" collection and a language summary appear.

## File
`src/services/insightService.js`

## Rules
- `indexById(movies)` → `{ 1: movie, 2: movie, ... }`
- `titlesByDirector(movies)` → `{ "Christopher Nolan": ["Inception", "Interstellar", ...] }`
- `countByLanguage(movies)` → `{ English: 6, Hindi: 4 }`
- An empty list gives an empty object

## Explain in your PR
When is looking up by id better than going through the whole list?
