// Mission control: decides when the next part of the UI is revealed. Interns do NOT edit this.
(function () {
  const raw = (i) => structuredClone(rawMovies[i]);
  const same = (a, b) => JSON.stringify(sortKeys(a)) === JSON.stringify(sortKeys(b));
  const sortKeys = (v) =>
    Array.isArray(v) ? v.map(sortKeys)
    : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])]))
    : v;
  function expect(condition, message) {
    if (!condition) throw new Error(message);
  }
  function throwsMessage(action, text) {
    try { action(); } catch (error) { return error.message === text; }
    return false;
  }
  const within = (value, ms, message) => {
    expect(value && typeof value.then === "function", message);
    return Promise.race([value, new Promise((_, no) => setTimeout(() => no(new Error(`${message} (no answer in time)`)), ms))]);
  };
  const pause = (ms) => new Promise((ok) => setTimeout(ok, ms));

  // Small fixed list used to check the list-based missions.
  const sample = () => [
    {
      id: 1,
      title: "Beta",
      year: 2010,
      language: "English",
      director: "Ann",
      genres: ["Drama"],
      duration: 100,
      rating: 7,
      watched: true,
    },
    {
      id: 2,
      title: "Alpha",
      year: 2000,
      language: "Hindi",
      director: "Bob",
      genres: ["Drama", "Comedy"],
      duration: 50,
      rating: 9,
      watched: false,
    },
    {
      id: 3,
      title: "Gamma",
      year: 2020,
      language: "English",
      director: "Ann",
      genres: [],
      duration: 30,
      rating: null,
      watched: true,
    },
  ];
  const titles = (list) => list.map((m) => m.title).join();

  function details(id) {
    return new Promise((resolve, reject) => {
      let calls = 0, answer;
      const timer = setTimeout(() => reject(new Error("Your function was never called back")), 3000);
      loadMovieDetails(id, (error, data) => {
        calls += 1;
        answer = { error, data };
        if (calls === 1) setTimeout(() => { clearTimeout(timer); resolve({ ...answer, calls }); }, 150);
      });
    });
  }

  window.MISSIONS = [
    {
      id: "MW-01", title: "Clean the raw reels", reward: "The poster wall appears",
      async check() {
        const m = normalizeMovie(raw(1));
        expect(m, "normalizeMovie gives nothing back yet");
        expect(m.id === 2, "normalizeMovie: id should be the number 2 for MV-002");
        expect(m.title === "3 Idiots", "normalizeMovie: title still looks untidy");
        expect(same(m, { id: 2, title: "3 Idiots", year: 2009, language: "Hindi", genres: ["Comedy", "Drama"], duration: 170, rating: 8.4, director: "Rajkumar Hirani", cast: ["Aamir Khan", "R. Madhavan"], watched: false }), "normalizeMovie: the result does not match the target shape");
        const empty = normalizeMovie(raw(10));
        expect(empty.rating === null && empty.director === "Unknown" && Array.isArray(empty.genres) && !empty.genres.length, "normalizeMovie: check the movie with missing information");
        const input = raw(0), copy = raw(0);
        normalizeMovie(input).genres.push("x");
        expect(same(input, copy), "normalizeMovie: the raw record was changed");
        const all = normalizeCatalogue(structuredClone(rawMovies));
        expect(Array.isArray(all) && all.length === rawMovies.length && all[11].duration === 28, "normalizeCatalogue: every movie should be cleaned");
      },
    },
    {
      id: "MW-02", title: "Data detective", reward: "Director collections open",
      async check() {
        const list = sample();
        const byId = indexById(list);
        expect(byId && byId[2] && byId[2].title === "Alpha" && Object.keys(byId).length === 3, "indexById: each id should lead to its movie");
        expect(same(titlesByDirector(list), { Ann: ["Beta", "Gamma"], Bob: ["Alpha"] }), "titlesByDirector: result does not match");
        expect(same(countByLanguage(list), { English: 2, Hindi: 1 }), "countByLanguage: result does not match");
        expect(same(countByLanguage([]), {}), "countByLanguage: an empty list should give an empty object");
      },
    },
    {
      id: "MW-03", title: "Design the movie card", reward: "Artwork and the big banner light up",
      async check() {
        for (const [input, output] of [[148, "2h 28m"], [45, "45m"], [120, "2h"], [0, "0m"]])
          expect(formatDuration(input) === output, `formatDuration(${input}) should be "${output}"`);
        const movie = { title: "Inception", year: 2010, duration: 148, rating: 8.8 };
        expect(formatMovie(movie) === "Inception (2010) | 2h 28m | Rating: 8.8", "formatMovie: text does not match");
        expect(formatMovie({ ...movie, rating: null }).endsWith("Rating: N/A"), "formatMovie: check a movie without rating");
        expect(formatMovie({ ...movie, rating: 0 }).endsWith("Rating: 0"), "formatMovie: a rating of 0 is still a rating");
      },
    },
    {
      id: "MW-04", title: "Guard the gate", reward: "You can add your own movies",
      async check() {
        const good = { title: "Up", year: 2009, duration: 96, genres: ["Family"] };
        const ok = validateMovie(good);
        expect(ok && ok.isValid === true && ok.errors.length === 0, "validateMovie: a correct movie was rejected");
        const bad = validateMovie({ title: "  ", year: 1700, duration: 0, rating: 11, genres: "x" });
        expect(bad.isValid === false && bad.errors.length >= 5, "validateMovie: report every problem together");
        expect(validateMovie({ ...good, year: 2009.5 }).isValid === false, "validateMovie: check unusual years");
        expect(validateMovie({ ...good, genres: [1] }).isValid === false, "validateMovie: check what is inside genres");
        expect(validateMovie(null).isValid === false, "validateMovie: null should be reported, not crash");
      },
    },
    {
      id: "MW-05", title: "Build My List", reward: "The My List screen opens",
      async check() {
        const list = sample(), copy = sample(), extra = { id: 9, title: "New" };
        const added = addMovie(list, extra);
        expect(added && added.length === 4 && added !== list, "addMovie: should give back a new, longer list");
        expect(throwsMessage(() => addMovie(list, list[0]), "Movie already in watchlist"), "addMovie: check adding the same movie twice");
        expect(removeMovie(list, 1).length === 2, "removeMovie: movie was not removed");
        expect(throwsMessage(() => removeMovie(list, 99), "Movie not found"), "removeMovie: check an unknown id");
        const seen = markAsWatched(list, 2);
        expect(seen[1].watched === true && seen[1].watchedAt, "markAsWatched: movie is not marked properly");
        expect(throwsMessage(() => markAsWatched(list, 99), "Movie not found"), "markAsWatched: check an unknown id");
        expect(same(list, copy), "The list you received was changed");
      },
    },
    {
      id: "MW-06", title: "Find it fast", reward: "Search, genre buttons and sorting arrive",
      async check() {
        const list = sample(), copy = sample();
        expect(titles(searchByTitle(list, "AM")) === "Gamma", "searchByTitle: result does not match");
        expect(titles(filterByGenre(list, "comedy")) === "Alpha", "filterByGenre: result does not match");
        expect(titles(sortMovies(list, "rating", "desc")) === "Alpha,Beta,Gamma", "sortMovies: check rating, high to low");
        expect(titles(sortMovies(list, "rating", "asc")) === "Beta,Alpha,Gamma", "sortMovies: check rating, low to high");
        expect(titles(sortMovies(list, "title", "asc")) === "Alpha,Beta,Gamma", "sortMovies: check titles");
        expect(titles(sortMovies(list, "year", "desc")) === "Gamma,Beta,Alpha", "sortMovies: check years");
        expect(same(list, copy), "The list you received was changed");
      },
    },
    {
      id: "MW-07", title: "Crunch the numbers", reward: "Statistics and the Top 10 row appear",
      async check() {
        const list = sample(), copy = sample();
        expect(getTotalWatchTime(list) === 130, "getTotalWatchTime: result does not match");
        expect(getAverageRating(list) === 8 && getAverageRating([]) === 0, "getAverageRating: result does not match");
        expect(getAverageRating([{ rating: 7 }, { rating: 8 }, { rating: 8 }]) === 7.7, "getAverageRating: check the rounding");
        expect(same(countByGenre(list), { Drama: 2, Comedy: 1 }), "countByGenre: result does not match");
        expect(titles(getTopRated(list, 1)) === "Alpha" && getTopRated([...list, ...list]).length === 3, "getTopRated: result does not match");
        expect(same(list, copy), "The list you received was changed");
      },
    },
    {
      id: "MW-08", title: "Keep a diary", reward: "Activity screen and the Now Showing strip appear",
      async check() {
        const visited = [];
        visitEachMovie(sample(), (movie, position) => visited.push(position + movie.title));
        expect(visited.join() === "0Beta,1Alpha,2Gamma", "visitEachMovie: every movie should be visited in order, with its position");
        const one = createLogger(), two = createLogger();
        one.log("hello");
        const history = one.getHistory();
        expect(history.length === 1 && history[0].action === "hello" && typeof history[0].timestamp === "number", "createLogger: the stored entry does not match");
        history.push("hack");
        expect(one.getHistory().length === 1, "createLogger: outside code could change the history");
        expect(two.getHistory().length === 0, "createLogger: two diaries are sharing entries");
        one.clear();
        expect(one.getHistory().length === 0, "createLogger: clear did not empty the diary");
      },
    },
    {
      id: "MW-09", title: "Call the server", reward: "Movie details pop-up unlocks",
      async check() {
        const good = await details(1);
        expect(!good.error && good.data?.details?.movie_id === "MV-001" && good.data.reviews?.length && good.data.cast?.length, "loadMovieDetails: success answer does not match");
        const bad = await details(999);
        expect(bad.error && bad.calls === 1, "loadMovieDetails: check what happens for an unknown movie");
      },
    },
    {
      id: "MW-10", title: "Make it faster", reward: "Two new loading buttons, including turbo",
      async check() {
        const fake = (a, b, done) => setTimeout(() => done(null, a + b), 10);
        expect((await within(modernize(fake)(2, 3), 2000, "modernize: result is not usable")) === 5, "modernize: wrong value");
        const timed = async (fn, name) => {
          const start = performance.now();
          const data = await within(fn(1), 3000, `${name}: result is not usable`);
          expect(data?.details && data.reviews && data.cast, `${name}: answer is incomplete`);
          return performance.now() - start;
        };
        expect((await timed(loadStepByStep, "loadStepByStep")) > 800, "loadStepByStep: each request should wait for the one before");
        expect((await timed(loadAllAtOnce, "loadAllAtOnce")) < 700, "loadAllAtOnce: still too slow");
        let failed = false;
        await within(loadAllAtOnce(999), 3000, "loadAllAtOnce: result is not usable").catch(() => (failed = true));
        expect(failed, "loadAllAtOnce: an unknown movie should fail");
      },
    },
    {
      id: "MW-11", title: "Go live", reward: "The server connects and My List gets organised",
      async check() {
        const result = await within(loadCatalogue(), 3000, "loadCatalogue: result is not usable");
        expect(result.error === null && result.movies.length === rawMovies.length && result.movies[0].title === "Inception", "loadCatalogue: movies are missing or not cleaned");
        const real = window.fetchAllMovies;
        window.fetchAllMovies = (done) => setTimeout(() => done(new Error("down")), 10);
        try {
          const broken = await within(loadCatalogue(), 3000, "loadCatalogue: should still answer when the server is down");
          expect(broken.error === "down" && broken.movies.length === 0, "loadCatalogue: check the answer when the server is down");
        } finally {
          window.fetchAllMovies = real;
        }
        const groups = groupByStatus(sample());
        expect(titles(groups.watched) === "Beta,Gamma" && titles(groups.unwatched) === "Alpha", "groupByStatus: result does not match");
      },
    },
    {
      id: "MW-12", title: "Grand finale", reward: "Premiere night: every feature is yours",
      async check() {
        const many = await within(loadManyMovies([1, 999, 2]), 3000, "loadManyMovies: result is not usable");
        expect(many.loaded.length === 2 && many.failed.length === 1, "loadManyMovies: counts do not match");
        let calls = 0;
        const flaky = () => (++calls < 3 ? Promise.reject(new Error("no")) : Promise.resolve("yes"));
        expect((await within(keepTrying(flaky, 3), 2000, "keepTrying: result is not usable")) === "yes", "keepTrying: should succeed on the third try");
        let message = "";
        await within(keepTrying(() => Promise.reject(new Error("last")), 2), 2000, "keepTrying: result is not usable").catch((e) => (message = e.message));
        expect(message === "last", "keepTrying: should give up with the final error");
        const seen = [];
        const calm = waitForPause((value) => seen.push(value), 40);
        calm("a"); calm("b");
        expect(seen.length === 0, "waitForPause: it ran too early");
        await pause(120);
        expect(seen.join() === "b", "waitForPause: only the last call should run");
      },
    },
  ];
})();
