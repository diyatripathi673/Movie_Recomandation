import { useState } from "react";
import axios from "axios";

function App() {
  const [userInput, setUserInput] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getRecommendations = async () => {
    if (!userInput.trim()) {
      setError("Please enter your movie preferences");
      return;
    }

    setLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const res = await axios.post("http://localhost:5000/api/recommend", {
        userInput: userInput.trim(),
      });

      if (res.data.success) {
        setRecommendations(res.data.recommendations);
      } else {
        setError("Failed to get recommendations");
      }
    } catch (err) {
      console.error("Error:", err);
      setError(
        err.response?.data?.message || "Failed to get recommendations. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      getRecommendations();
    }
  };

  return (
    <div className="container">
      <h1>🎬 AI Movie Recommendation App</h1>
      <p className="subtitle">Powered by Google Gemini AI</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="e.g., I love sci-fi movies with time travel..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
        />
        <button onClick={getRecommendations} disabled={loading || !userInput.trim()}>
          {loading ? "Getting Recommendations..." : "Get Recommendations"}
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {recommendations.length > 0 && (
        <div className="recommendations">
          <h2>🍿 Recommended Movies for You:</h2>
          <div className="movies">
            {recommendations.map((movie, index) => (
              <div key={index} className="card">
                <div className="card-number">{index + 1}</div>
                <h3>{movie.title}</h3>
                <div className="movie-info">
                  <p><strong>Year:</strong> {movie.year}</p>
                  <p><strong>Director:</strong> {movie.director}</p>
                  <p><strong>Genre:</strong> {movie.genre}</p>
                </div>
                <p className="reason">
                  <strong>Why this movie?</strong><br />
                  {movie.reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>AI is finding perfect movies for you...</p>
        </div>
      )}
    </div>
  );
}

export default App;
