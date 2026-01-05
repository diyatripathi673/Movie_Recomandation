import { useState } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [details, setDetails] = useState(null);

  const searchMovies = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/movies?query=${query}`
    );
    setMovies(res.data.Search || []);
    setDetails(null);
  };

  const getDetails = async (id) => {
    const res = await axios.get(`http://localhost:5000/api/movie/${id}`);
    setDetails(res.data);
  };

  return (
    <div className="container">
      <h1>🎬 Movie Recommendation App</h1>

      <input
        type="text"
        placeholder="Search movies like Batman, Avengers..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={searchMovies}>Search</button>

      <div className="movies">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            className="card"
            onClick={() => getDetails(movie.imdbID)}
          >
            <img src={movie.Poster} />
            <h4>{movie.Title}</h4>
            <p>{movie.Year}</p>
          </div>
        ))}
      </div>

      {details && (
        <div className="details">
          <h2>{details.Title}</h2>
          <img src={details.Poster} />
          <p>
            <b>Genre:</b> {details.Genre}
          </p>
          <p>
            <b>Rating:</b> {details.imdbRating}
          </p>
          <p>
            <b>Plot:</b> {details.Plot}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
