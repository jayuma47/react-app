import React, { useState, useEffect } from "react";
import "./TopRated.css";
import MovieCard from "./MovieCard";

const TopRated = () => {
  //state variable
  // do this after fetching the data
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    // this is a custome function that will get the movies from TMDB

    fetchMovies();
  });

  const fetchMovies = async () => {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/top_rated?api_key=38b2509a317d66ec419a6125ca030bda"
    );

    const data = await response.json();

    console.log(data);

    setMovies(data.results);
  };

  return (
    <div className="topRated_header">
    <div className="topRated_grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
    </div>
  );
};

export default TopRated;