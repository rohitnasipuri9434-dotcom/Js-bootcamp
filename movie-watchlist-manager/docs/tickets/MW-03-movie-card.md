# MW-03: Design the movie card

`■■■□□□□□□□□□` mission 3 of 12

## The story

The posters need readable text. Raw numbers like `148` mean little to a viewer;
`2h 28m` is much better.

## What changes on screen

**Now**

```text
+---------+
|         |
|    ?    |
|         |
| Incepti |
| 148 min |
+---------+
```

**After you finish**

```text
+----------------------------------+
|  Featured tonight                |
|  INTERSTELLAR        (artwork)   |
|  ★ 8.7  2014  2h 49m             |
+----------------------------------+
+---------+
| ★ 8.8   |
| (art)   |  <- hover to read your
| INCEPT. |     formatMovie line
| 2h 28m  |
+---------+
```

## Your file

`src/utils/formatters.js`

## `formatDuration(minutes)`

```text
148 minutes  =  60 + 60 + 28
                 └──┬──┘   └─ left over
                 2 hours      28 minutes     ->  "2h 28m"
```

| Input | Output | Notice |
|---|---|---|
| `148` | `"2h 28m"` | hours and minutes |
| `45` | `"45m"` | no hours, so no `h` part |
| `120` | `"2h"` | no minutes left, so no `m` part |
| `0` | `"0m"` | still shows something |

## `formatMovie(movie)`

```text
Inception (2010) | 2h 28m | Rating: 8.8
└─title─┘ └year┘   └length┘ └──rating──┘
```

| `movie.rating` | Line ends with |
|---|---|
| `8.8` | `Rating: 8.8` |
| `null` (unknown) | `Rating: N/A` |
| `0` (a real score) | `Rating: 0` |

Spaces, brackets and `|` must match exactly.

## Try it in the browser console

```js
formatDuration(45)
formatMovie({ title: "Inception", year: 2010, duration: 148, rating: 8.8 })
formatMovie({ title: "Test", year: 2000, duration: 120, rating: 0 })
```

## Done when

- [ ] All four durations match
- [ ] The movie line matches character for character
- [ ] Unknown rating and zero rating look different
- [ ] The bar at the bottom of the app moves to the next mission

## Explain in your PR

Why can a rating of 0 cause a bug?

---

[← MW-02](MW-02-data-detective.md) · [README](../../README.md) · [MW-04 →](MW-04-guard-the-gate.md)
