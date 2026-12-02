// Simulated server. Do not edit.
// The last argument of every function is YOUR function. The server calls it later
// as yourFunction(error, data). `error` is null when everything went well.
//
//   fetchAllMovies(yourFunction)
//   fetchDetails(id, yourFunction)
//   fetchReviews(id, yourFunction)
//   fetchCast(id, yourFunction)
//   fetchUnstableData(yourFunction)   // fails twice, then works
(function () {
  function respond(delay, getData, yourFunction) {
    setTimeout(() => {
      let data;
      try {
        data = getData();
      } catch (error) {
        yourFunction(error);
        return;
      }
      yourFunction(null, data);
    }, delay);
  }

  function find(id) {
    const code = "MV-" + String(id).padStart(3, "0");
    const movie = rawMovies.find((item) => item.movie_id === code);
    if (!movie) throw new Error(`Server: movie ${id} not found`);
    return movie;
  }

  let unstableCalls = 0;

  window.fetchAllMovies = (yourFunction) => respond(900, () => structuredClone(rawMovies), yourFunction);
  window.fetchDetails = (id, yourFunction) => respond(300, () => structuredClone(find(id)), yourFunction);
  window.fetchReviews = (id, yourFunction) =>
    respond(400, () => [`Loved ${find(id).info.name.trim()}`, "Worth watching twice"], yourFunction);
  window.fetchCast = (id, yourFunction) => respond(200, () => [...find(id).people.cast], yourFunction);
  window.fetchUnstableData = (yourFunction) =>
    respond(
      300,
      () => {
        unstableCalls += 1;
        if (unstableCalls % 3 !== 0) throw new Error("Server: temporary failure");
        return "Tonight's pick: Interstellar";
      },
      yourFunction
    );
})();
