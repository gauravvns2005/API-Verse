import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Movie.css";

const Movie = () => {

  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);


  const fetchMovies = () => {
  const apiKey = "553303de";
  const currentYear = new Date().getFullYear();

  let url;


  if (!search) {
    url = `https://www.omdbapi.com/?apikey=${apiKey}&s=movie&y=${currentYear}`;
  } 
  else {
    url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${search}`;
  }

  fetch(url)
    .then(res => res.json())
    .then(data => setMovies(data.Search || []));
};

  useEffect(() => {
    fetchMovies();
  },[]);

  return (
    <div className="movie-page">

      <h2 className="movie-title">Explore Movies</h2>

      <div className="movie-search">

        <input
          placeholder="Search movies..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={fetchMovies}>Search</button>

      </div>

      <div className="movie-grid">

        {movies.map(m => (
          <div className="movie-card" key={m.imdbID}>

            <img src={m.Poster} alt="" />

            <h3>{m.Title}</h3>
            <p>{m.Year}</p>

            <Link to={`/movie/${m.imdbID}`} className="movie-btn">
              View Details
            </Link>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Movie;