import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [movieName, setMovieName] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [inputMovie, setInputMovie] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!movieName.trim()) {
      setError("Please enter a movie name.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/recommend", {
        movie_name: movieName,
      });
      if (response.data.error) {
        setError(response.data.error);
        setRecommendations([]);
      } else {
        setInputMovie(response.data.input_movie);
        setRecommendations(response.data.recommendations);
      }
    } catch (err) {
      setError("⚠️ Failed to fetch recommendations. Check backend connection.");
    }
    setLoading(false);
  };

  return (
    <div className="app-container">
      <h1 className="title">🎬 Movie Recommendation System</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter a movie name..."
          value={movieName}
          onChange={(e) => setMovieName(e.target.value)}
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? "🔎 Searching..." : "Get Recommendations"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {inputMovie && !error && (
        <div className="results">
          <h2>
            Recommended for <span>{inputMovie}</span>
          </h2>
          <div className="recommendation-grid">
            {recommendations.map((rec, index) => (
              <div key={index} className="recommendation-card">
                <div className="similarity-circle">
                  <svg>
                    <circle cx="40" cy="40" r="36"></circle>
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      style={{ "--percent": rec.similarity }}
                    ></circle>
                  </svg>
                  <div className="percentage">{rec.similarity}%</div>
                </div>
                <div className="rec-title">{rec.title}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
