import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

const movies = [
  { id: 1, title: "Space Voyager", language: "English", genre: "Sci-Fi", ticketPrice: 250, seatsAvailable: 40 },
  { id: 2, title: "Dil Ka Safar", language: "Hindi", genre: "Romance", ticketPrice: 200, seatsAvailable: 0 },
  { id: 3, title: "Laugh Riot", language: "Hindi", genre: "Comedy", ticketPrice: 180, seatsAvailable: 25 },
];

const findMovie = (id) => movies.find((movie) => movie.id === Number(id));
const isPositiveNumber = (value) => typeof value === "number" && value > 0;
const notFound = (res) => res.status(404).json({ message: "Movie not found" });

// Q1: HTML responses
app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to Star Cinema</h1><p>Book your favourite shows.</p>");
});

app.get("/contact", (req, res) => {
  res.status(200).send(`
    <h1>Star Cinema</h1>
    <p>Address: 12 MG Road, Ghaziabad</p>
    <p>Show timings: 10:00 AM, 1:00 PM, 4:00 PM, 7:00 PM</p>
  `);
});

// Q2: JSON responses
app.get("/movies", (req, res) => {
  res.status(200).json(movies);
});

// Must stay above /movies/:id
app.get("/movies/available", (req, res) => {
  res.status(200).json(movies.filter((movie) => movie.seatsAvailable > 0));
});

app.get("/movies/:id", (req, res) => {
  const movie = findMovie(req.params.id);
  if (!movie) return notFound(res);
  res.status(200).json(movie);
});

// Q3: add, update and delete
app.post("/movies", (req, res) => {
  const { id, title, language, genre, ticketPrice, seatsAvailable } = req.body ?? {};
  const fields = [id, title, language, genre, ticketPrice, seatsAvailable];

  if (fields.some((field) => field === undefined || field === null || field === "")) {
    return res.status(400).json({ message: "All fields are required" });
  }
  if (!isPositiveNumber(ticketPrice)) {
    return res.status(400).json({ message: "ticketPrice must be a positive number" });
  }
  if (findMovie(id)) {
    return res.status(409).json({ message: "Movie id already exists" });
  }

  const movie = { id: Number(id), title, language, genre, ticketPrice, seatsAvailable };
  movies.push(movie);
  res.status(201).json({ message: "Movie added successfully", movie });
});

app.put("/movies/:id", (req, res) => {
  const movie = findMovie(req.params.id);
  if (!movie) return notFound(res);

  const { id, ...updates } = req.body ?? {}; // id is never changed
  if (updates.ticketPrice !== undefined && !isPositiveNumber(updates.ticketPrice)) {
    return res.status(400).json({ message: "ticketPrice must be a positive number" });
  }

  Object.assign(movie, updates);
  res.status(200).json({ message: "Movie updated successfully", movie });
});

app.delete("/movies/:id", (req, res) => {
  const index = movies.findIndex((movie) => movie.id === Number(req.params.id));
  if (index === -1) return notFound(res);

  const [movie] = movies.splice(index, 1);
  res.status(200).json({ message: "Movie deleted successfully", movie });
});

// Q4: error handling
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
