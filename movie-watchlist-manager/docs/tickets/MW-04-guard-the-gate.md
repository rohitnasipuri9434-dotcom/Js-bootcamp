# MW-04: Guard the gate

`■■■■□□□□□□□□` mission 4 of 12

## The story

Users want to add their own movies, and some will type nonsense. Nothing bad may
get through, and the user must learn everything that is wrong in one go.

## What changes on screen

**Now**

```text
+--------------------------------+
| CINETRACK   Home      (no Add) |
+--------------------------------+
```

**After you finish**

```text
+--------------------------------+
| CINETRACK   Home   [Add movie] |
+--------------------------------+
      +-- Add a movie ---------+
      | Title    [          ]  |
      | Year     [ 1700     ]  |
      | - your first message   |
      | - your second message  |
      |          [Save movie]  |
      +------------------------+
```

## Your file

`src/utils/validators.js`

## How it flows

```text
 form data ──> validateMovie(data) ──> { isValid, errors }
                                            │
                      isValid: true  ───────┼──> movie is saved
                      isValid: false ───────┘──> errors shown in red
```

## The rules for each field

| Field | Accepted | Rejected |
|---|---|---|
| `title` | `"Up"` | `""`, `"   "`, missing |
| `year` | whole number, 1888 to this year | `1700`, `2009.5`, next century, missing |
| `duration` | more than 0 | `0`, `-5`, missing |
| `rating` | missing, or 0 to 10 | `11`, `-1` |
| `genres` | list of text, such as `["Family"]` | `"Family"`, `[1]` |

## Examples

```js
validateMovie({ title: "Up", year: 2009, duration: 96, genres: ["Family"] })
// { isValid: true, errors: [] }

validateMovie({ title: "  ", year: 1700, duration: 0, rating: 11, genres: "x" })
// { isValid: false, errors: [ five messages, one per problem ] }

validateMovie(null)
// { isValid: false, errors: [ at least one message ] }   and no crash
```

You choose the wording of the messages.

## Done when

- [ ] A correct movie is accepted
- [ ] Five wrong fields give at least five messages
- [ ] `null` is handled without a crash
- [ ] You added a movie through the app
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

Which input was hardest to check reliably, and why?

---

[← MW-03](MW-03-movie-card.md) · [README](../../README.md) · [MW-05 →](MW-05-my-list.md)
