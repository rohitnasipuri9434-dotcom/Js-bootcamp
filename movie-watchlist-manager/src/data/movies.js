// Raw data exactly as the old CineTrack server stores it. Do not edit.
const rawMovies = [
  {
    movie_id: "MV-001",
    info: {
      name: "Inception",
      released: {
        year: 2010,
        month: "July",
      },
    },
    runtime: {
      value: 148,
      unit: "min",
    },
    tags: {
      language: "English",
      genres: ["Sci-Fi", "Thriller"],
    },
    people: {
      director: "Christopher Nolan",
      cast: ["Leonardo DiCaprio", "Elliot Page"],
    },
    scores: [
      {
        source: "audience",
        value: "8.8",
      },
      {
        source: "critics",
        value: 87,
      },
    ],
  },
  {
    movie_id: "MV-002",
    info: {
      name: "  3 Idiots ",
      released: {
        year: 2009,
        month: "December",
      },
    },
    runtime: {
      hours: 2,
      minutes: 50,
    },
    tags: {
      language: "Hindi",
      genres: ["Comedy", "Drama"],
    },
    people: {
      director: "Rajkumar Hirani",
      cast: ["Aamir Khan", "R. Madhavan"],
    },
    scores: [
      {
        source: "critics",
        value: 79,
      },
      {
        source: "audience",
        value: "8.4",
      },
    ],
  },
  {
    movie_id: "MV-003",
    info: {
      name: "Interstellar",
      released: {
        year: 2014,
        month: "November",
      },
    },
    runtime: {
      value: 169,
      unit: "min",
    },
    tags: {
      language: "English",
      genres: ["Sci-Fi", "Drama"],
    },
    people: {
      director: "Christopher Nolan",
      cast: ["Matthew McConaughey", "Anne Hathaway"],
    },
    scores: [
      {
        source: "audience",
        value: "8.7",
      },
    ],
  },
  {
    movie_id: "MV-004",
    info: {
      name: "The Dark Knight",
      released: {
        year: 2008,
        month: "July",
      },
    },
    runtime: {
      hours: 2,
      minutes: 32,
    },
    tags: {
      language: "English",
      genres: ["Action", "Thriller"],
    },
    people: {
      director: "Christopher Nolan",
      cast: ["Christian Bale", "Heath Ledger"],
    },
    scores: [
      {
        source: "audience",
        value: "9.0",
      },
      {
        source: "critics",
        value: 94,
      },
    ],
  },
  {
    movie_id: "MV-005",
    info: {
      name: "Dangal",
      released: {
        year: 2016,
        month: "December",
      },
    },
    runtime: {
      value: 161,
      unit: "min",
    },
    tags: {
      language: "Hindi",
      genres: ["Drama", "Sport"],
    },
    people: {
      director: "Nitesh Tiwari",
      cast: ["Aamir Khan", "Fatima Sana Shaikh"],
    },
    scores: [
      {
        source: "audience",
        value: "8.3",
      },
    ],
  },
  {
    movie_id: "MV-006",
    info: {
      name: "Coco",
      released: {
        year: 2017,
        month: "October",
      },
    },
    runtime: {
      value: 105,
      unit: "min",
    },
    tags: {
      language: "English",
      genres: ["Animation", "Family"],
    },
    people: {
      director: "Lee Unkrich",
      cast: ["Anthony Gonzalez", "Gael Garcia Bernal"],
    },
    scores: [
      {
        source: "audience",
        value: "8.4",
      },
    ],
  },
  {
    movie_id: "MV-007",
    info: {
      name: "Parasite ",
      released: {
        year: 2019,
        month: "May",
      },
    },
    runtime: {
      hours: 2,
      minutes: 12,
    },
    tags: {
      language: "Korean",
      genres: ["Thriller", "Drama"],
    },
    people: {
      director: "Bong Joon-ho",
      cast: ["Song Kang-ho", "Choi Woo-shik"],
    },
    scores: [
      {
        source: "audience",
        value: "8.5",
      },
      {
        source: "critics",
        value: 99,
      },
    ],
  },
  {
    movie_id: "MV-008",
    info: {
      name: "Andhadhun",
      released: {
        year: 2018,
        month: "October",
      },
    },
    runtime: {
      value: 139,
      unit: "min",
    },
    tags: {
      language: "Hindi",
      genres: ["Thriller", "Comedy"],
    },
    people: {
      director: "Sriram Raghavan",
      cast: ["Ayushmann Khurrana", "Tabu"],
    },
    scores: [
      {
        source: "audience",
        value: "8.2",
      },
    ],
  },
  {
    movie_id: "MV-009",
    info: {
      name: "Toy Story",
      released: {
        year: 1995,
        month: "November",
      },
    },
    runtime: {
      hours: 1,
      minutes: 21,
    },
    tags: {
      language: "English",
      genres: ["Animation", "Comedy"],
    },
    people: {
      director: "John Lasseter",
      cast: ["Tom Hanks", "Tim Allen"],
    },
    scores: [
      {
        source: "audience",
        value: "8.3",
      },
    ],
  },
  {
    movie_id: "MV-010",
    info: {
      name: "Lagaan",
      released: {
        year: 2001,
        month: "June",
      },
    },
    runtime: {
      value: 224,
      unit: "min",
    },
    tags: {
      language: "Hindi",
      genres: ["Drama", "Sport"],
    },
    people: {
      director: "Ashutosh Gowariker",
      cast: ["Aamir Khan", "Gracy Singh"],
    },
    scores: [
      {
        source: "audience",
        value: "8.1",
      },
    ],
  },
  {
    movie_id: "MV-011",
    info: {
      name: "Untitled Project",
      released: {
        year: 2024,
      },
    },
    runtime: {
      value: 95,
      unit: "min",
    },
    tags: {
      language: "English",
    },
    people: {
      cast: [],
    },
    scores: [],
  },
  {
    movie_id: "MV-012",
    info: {
      name: "La Jetee",
      released: {
        year: 1962,
        month: "February",
      },
    },
    runtime: {
      value: 28,
      unit: "min",
    },
    tags: {
      language: "French",
      genres: ["Sci-Fi"],
    },
    people: {
      director: "Chris Marker",
      cast: ["Davos Hanich"],
    },
    scores: [
      {
        source: "audience",
        value: "8.2",
      },
    ],
  },
];
